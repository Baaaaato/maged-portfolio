// Browser-native video compression for large uploads.
// Uses MediaRecorder + the browser's decoder/encoder; no third-party service or API key.
export async function compressLargeVideo(file, onProgress = () => {}) {
  const LIMIT = 50 * 1024 * 1024;
  if (!file || !String(file.type || "").startsWith("video/") || file.size <= LIMIT) return file;

  if (!window.MediaRecorder || !HTMLMediaElement.prototype.captureStream) {
    throw new Error("This browser cannot compress this video. Use the latest Chrome or Edge, or choose a smaller file.");
  }

  const candidates = [
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm"
  ];
  const mimeType = candidates.find(type => MediaRecorder.isTypeSupported(type));
  if (!mimeType) {
    throw new Error("WebM video encoding is not available in this browser. Try the latest Chrome or Edge.");
  }

  const objectUrl = URL.createObjectURL(file);
  let video;
  let recorder;
  let sourceStream;
  let timer;

  try {
    video = document.createElement("video");
    video.preload = "auto";
    video.playsInline = true;
    video.muted = true;
    video.volume = 0;
    video.src = objectUrl;

    await new Promise((resolve, reject) => {
      video.addEventListener("loadedmetadata", resolve, { once: true });
      video.addEventListener("error", () => reject(new Error("The selected video could not be decoded by this browser.")), { once: true });
      video.load();
    });

    const duration = Number(video.duration);
    if (!Number.isFinite(duration) || duration <= 0) {
      throw new Error("The video duration could not be read, so it cannot be compressed safely.");
    }

    sourceStream = video.captureStream();
    if (!sourceStream.getVideoTracks().length) {
      throw new Error("The browser could not read the video's video track.");
    }

    // Prefer a quality-oriented bitrate. R2 will handle outputs that remain above 50 MB.
    const pixels = (video.videoWidth || 1280) * (video.videoHeight || 720);
    const videoBitsPerSecond = pixels >= 1920 * 1080 ? 2400000 : pixels >= 1280 * 720 ? 1500000 : 850000;
    const audioBitsPerSecond = sourceStream.getAudioTracks().length ? 128000 : 0;
    const chunks = [];

    const blob = await new Promise((resolve, reject) => {
      try {
        recorder = new MediaRecorder(sourceStream, {
          mimeType,
          videoBitsPerSecond,
          ...(audioBitsPerSecond ? { audioBitsPerSecond } : {})
        });
      } catch (error) {
        reject(new Error("The browser could not start WebM compression: " + error.message));
        return;
      }

      recorder.addEventListener("dataavailable", event => {
        if (event.data && event.data.size) chunks.push(event.data);
      });
      recorder.addEventListener("error", () => reject(new Error("Video compression stopped unexpectedly.")), { once: true });
      recorder.addEventListener("stop", () => {
        resolve(new Blob(chunks, { type: recorder.mimeType || mimeType }));
      }, { once: true });
      video.addEventListener("ended", () => {
        if (recorder && recorder.state !== "inactive") recorder.stop();
      }, { once: true });

      recorder.start(1000);
      timer = window.setInterval(() => {
        const percent = Math.min(99, Math.round((video.currentTime / duration) * 100));
        onProgress(percent, video.currentTime, duration);
      }, 1000);

      video.play().catch(error => {
        if (recorder && recorder.state !== "inactive") recorder.stop();
        reject(new Error("The browser could not play this video for compression: " + error.message));
      });
    });

    if (!blob.size) throw new Error("Compression produced an empty video.");
    if (blob.size >= file.size) {
      throw new Error("WebM compression did not reduce this file. The original was kept; a larger-file storage option is still needed.");
    }

    const baseName = file.name.replace(/\.[^.]+$/, "") || "video";
    const compressed = new File([blob], baseName + ".webm", {
      type: blob.type || "video/webm",
      lastModified: Date.now()
    });

    if (compressed.size > LIMIT) {
      throw new Error("The compressed video is still over 50 MB. The original was kept; Cloudflare R2 storage must be connected before this file can be uploaded.");
    }

    onProgress(100, duration, duration, compressed);
    return compressed;
  } finally {
    if (timer) window.clearInterval(timer);
    if (recorder && recorder.state !== "inactive") {
      try { recorder.stop(); } catch {}
    }
    if (sourceStream) sourceStream.getTracks().forEach(track => { try { track.stop(); } catch {} });
    if (video) {
      try { video.pause(); video.removeAttribute("src"); video.load(); } catch {}
    }
    URL.revokeObjectURL(objectUrl);
  }
}
