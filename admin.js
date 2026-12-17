
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const $ = id => document.getElementById(id);
const MEDIA_BUCKET = "maged-media";

const TEXT_FIELDS = [
  ["navWork","Navigation: Work"],["navDocuments","Navigation: Documents"],["navAbout","Navigation: About"],["navContact","Navigation: Contact"],
  ["eyebrow","Hero eyebrow"],["frameTop","Hero frame top"],["frameBottom","Hero frame bottom"],["heroCount","Hero footer counter"],["exploreWork","Hero button"],
  ["heroSide","Hero side note"],["heroFooter","Hero footer"],["selectedWork","Projects eyebrow"],
  ["all","Filter: All"],["video","Filter: Video"],["motion","Filter: Motion"],["design","Filter: Design"],["photo","Filter: Photography"],
  ["loading","Projects loading message"],["aboutEyebrow","About eyebrow"],["contactEyebrow","Contact eyebrow"],
  ["getInTouch","Contact button"],["whatsappLabel","WhatsApp link label"],["rights","Footer copyright text"],["backTop","Back to top"],
  ["noProjects","Empty projects message"],["openProject","Project details button"],
  ["videoLabel","Video category label"],["motionLabel","Motion category label"],["designLabel","Design category label"],["photoLabel","Photography category label"],
  ["documentsEyebrow","PDF section eyebrow"],["documentsTitle","PDF section title"],["documentsNote","PDF section description"],
  ["documentsLoading","PDF loading message"],["documentsEmpty","PDF empty message"],["documentsView","View PDF button"],["documentsDownload","Download PDF button"]
];
const TEXT_DEFAULTS = {
  en: {
    navWork:"Work",navDocuments:"Documents",navAbout:"About",navContact:"Contact",eyebrow:"CREATIVE VISUAL ARTIST",
    frameTop:"M / 01",frameBottom:"IDEAS IN MOTION",heroCount:"01 — 04",exploreWork:"Explore my work",heroSide:"SELECTED CREATIVE WORK",
    heroFooter:"INDEPENDENT CREATIVE PORTFOLIO",selectedWork:"SELECTED WORK",all:"All",video:"Video",motion:"Motion",
    design:"Graphic Design",photo:"Photography",loading:"Loading projects…",aboutEyebrow:"A LITTLE ABOUT ME",
    contactEyebrow:"HAVE A PROJECT IN MIND?",getInTouch:"Get in touch",whatsappLabel:"WhatsApp ↗",rights:"All rights reserved.",
    backTop:"Back to top ↑",noProjects:"Projects will appear here soon.",openProject:"View project",
    videoLabel:"VIDEO",motionLabel:"MOTION",designLabel:"DESIGN",photoLabel:"PHOTOGRAPHY",
    documentsEyebrow:"DOCUMENTS & DOWNLOADS",documentsTitle:"Profiles, CVs <em>& documents.</em>",
    documentsNote:"Useful documents available to view or download.",documentsLoading:"Loading documents…",
    documentsEmpty:"No documents available yet.",documentsView:"View PDF",documentsDownload:"Download PDF"
  },
  ar: {
    navWork:"الأعمال",navDocuments:"الملفات",navAbout:"من أنا",navContact:"تواصل",eyebrow:"مبدع بصري",
    frameTop:"م / 01",frameBottom:"أفكار تتحرك",heroCount:"٠١ — ٠٤",exploreWork:"استكشف أعمالي",heroSide:"أعمال إبداعية مختارة",
    heroFooter:"معرض أعمال إبداعي مستقل",selectedWork:"أعمال مختارة",all:"الكل",video:"الفيديو",motion:"موشن جرافيك",
    design:"تصميم جرافيك",photo:"التصوير",loading:"جاري تحميل الأعمال…",aboutEyebrow:"نبذة عني",
    contactEyebrow:"لديك مشروع؟",getInTouch:"تواصل معي",whatsappLabel:"واتساب ↗",rights:"جميع الحقوق محفوظة.",
    backTop:"العودة للأعلى ↑",noProjects:"ستظهر الأعمال هنا قريباً.",openProject:"عرض المشروع",
    videoLabel:"فيديو",motionLabel:"موشن",designLabel:"تصميم",photoLabel:"تصوير",
    documentsEyebrow:"ملفات ومستندات",documentsTitle:"السيرة الذاتية <em>والملفات.</em>",
    documentsNote:"ملفات يمكنك معاينتها أو تحميلها.",documentsLoading:"جاري تحميل الملفات…",
    documentsEmpty:"لا توجد ملفات متاحة حالياً.",documentsView:"عرض PDF",documentsDownload:"تحميل PDF"
  }
};

const loginPanel = $("loginPanel");
const dashboard = $("dashboard");

let supabase = null;

function status(id, message, isError = false) {
  $(id).textContent = message;
  $(id).style.color = isError ? "#e08d7c" : "#c9a96e";
}

function configured() {
  return SUPABASE_URL.startsWith("https://") &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_ANON_KEY.includes("YOUR_");
}

function showDashboard(show) {
  loginPanel.classList.toggle("hidden", show);
  dashboard.classList.toggle("hidden", !show);
}

async function checkSession() {
  if (!configured()) {
    status("loginStatus", "Supabase is not configured. Check config.js.", true);
    return;
  }

  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const { data: { session } } = await supabase.auth.getSession();

  if (session) {
    const { data: admin, error } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (admin && !error) {
      showDashboard(true);
      await loadAdminProjects();
      await loadAdminDocuments();
      await loadWebsiteSettings();
    } else {
      await supabase.auth.signOut();
      status("loginStatus", "This account is not authorized as an administrator.", true);
    }
  }
}

// Login
$("loginButton").addEventListener("click", async () => {
  if (!configured()) {
    return status("loginStatus", "Supabase is not configured.", true);
  }

  if (!supabase) {
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }

  status("loginStatus", "Signing in…");

  const { data, error } = await supabase.auth.signInWithPassword({
    email: $("loginEmail").value.trim(),
    password: $("loginPassword").value
  });

  if (error) {
    return status("loginStatus", error.message, true);
  }

  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (!admin || adminError) {
    await supabase.auth.signOut();
    return status("loginStatus", "This account is not authorized as an administrator.", true);
  }

  showDashboard(true);
  await loadAdminProjects();
  await loadAdminDocuments();
  await loadWebsiteSettings();
});

// Logout
$("logoutButton").addEventListener("click", async () => {
  await supabase.auth.signOut();
  showDashboard(false);
  status("loginStatus", "You have signed out.");
});

// Preview files
function previewFile(inputId, previewId) {
  $(inputId).addEventListener("change", () => {
    const file = $(inputId).files[0];
    const preview = $(previewId);

    preview.innerHTML = "";

    if (!file) return;

    const url = URL.createObjectURL(file);

    if (file.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = url;
      img.className = "upload-preview";
      img.alt = "File preview";
      preview.appendChild(img);
    } else if (file.type.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = url;
      video.controls = true;
      video.className = "upload-preview";
      preview.appendChild(video);
    }
  });
}

previewFile("mediaFile", "mediaPreview");
previewFile("coverFile", "coverPreview");

// Logo preview
function showLogoPreview(url) {
  const preview = $("logoPreview");
  preview.innerHTML = "";

  if (!url) return;

  const img = document.createElement("img");
  img.src = url;
  img.alt = "Website logo preview";
  img.className = "settings-logo-preview";

  preview.appendChild(img);
}

$("logoFile").addEventListener("change", () => {
  const file = $("logoFile").files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    status("logoUploadStatus", "Please choose an image file.", true);
    $("logoFile").value = "";
    return;
  }

  const url = URL.createObjectURL(file);
  showLogoPreview(url);
  status("logoUploadStatus", "Logo selected. Save settings to upload it.");
});

$("logoUrl").addEventListener("input", () => {
  if (!$("logoFile").files[0]) {
    showLogoPreview($("logoUrl").value.trim());
  }
});

// Upload directly to Supabase Storage with progress tracking
async function uploadFile(file, progressId, statusId) {
  if (!file) return null;

  const MAX_SIZE = 50 * 1024 * 1024;

  if (file.size > MAX_SIZE) {
    throw new Error("File exceeds the 50 MB upload limit.");
  }

  const { data: { session }, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError || !session) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  const safeName = file.name
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-");

  const filePath = `${session.user.id}/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
  const bucket = MEDIA_BUCKET;

  const encodedPath = filePath
    .split("/")
    .map(encodeURIComponent)
    .join("/");

  const endpoint =
    `${SUPABASE_URL}/storage/v1/object/${bucket}/${encodedPath}`;

  const progress = $(progressId);
  progress.classList.remove("hidden");
  progress.value = 0;

  status(statusId, "Uploading…");

  const publicUrl = await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.open("POST", endpoint);
    xhr.setRequestHeader("apikey", SUPABASE_ANON_KEY);
    xhr.setRequestHeader("Authorization", `Bearer ${session.access_token}`);
    xhr.setRequestHeader("Content-Type", file.type || "application/octet-stream");
    xhr.setRequestHeader("x-upsert", "false");

    xhr.upload.addEventListener("progress", event => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        progress.value = percent;
        status(statusId, `Uploading… ${percent}%`);
      }
    });

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const { data } = supabase.storage
          .from(bucket)
          .getPublicUrl(filePath);

        progress.value = 100;
        status(statusId, "Upload completed successfully.");
        resolve(data.publicUrl);
      } else {
        let message = `Upload failed (${xhr.status}).`;

        try {
          const response = JSON.parse(xhr.responseText);
          message = response.message || response.error || message;
        } catch {}

        reject(new Error(message));
      }
    };

    xhr.onerror = () => reject(new Error("Network error during upload."));
    xhr.onabort = () => reject(new Error("Upload cancelled."));

    xhr.send(file);
  });

  return publicUrl;
}

// ========================================
// WEBSITE SETTINGS
// ========================================


function buildFlexibleTextFields() {
  const host = $("flexibleTextFields");
  if (!host || host.dataset.ready) return;
  host.innerHTML = TEXT_FIELDS.map(([key,label]) => `
    <div class="flexible-text-item">
      <strong>${safe(label)}</strong>
      <label>English
        <textarea data-flex-key="${key}" data-flex-lang="en" rows="2"></textarea>
      </label>
      <label>العربية
        <textarea data-flex-key="${key}" data-flex-lang="ar" rows="2" dir="rtl"></textarea>
      </label>
    </div>`).join("");
  host.dataset.ready = "1";
}

function fillFlexibleTextFields(data = {}) {
  buildFlexibleTextFields();
  TEXT_FIELDS.forEach(([key]) => {
    const en = document.querySelector(`[data-flex-key="${key}"][data-flex-lang="en"]`);
    const ar = document.querySelector(`[data-flex-key="${key}"][data-flex-lang="ar"]`);
    if (en) en.value = data.text_content_en?.[key] ?? TEXT_DEFAULTS.en[key] ?? "";
    if (ar) ar.value = data.text_content_ar?.[key] ?? TEXT_DEFAULTS.ar[key] ?? "";
  });
}

function readFlexibleTextFields(lang) {
  const result = {};
  TEXT_FIELDS.forEach(([key]) => {
    const field = document.querySelector(`[data-flex-key="${key}"][data-flex-lang="${lang}"]`);
    result[key] = field?.value ?? TEXT_DEFAULTS[lang][key] ?? "";
  });
  return result;
}

async function loadWebsiteSettings() {
  buildFlexibleTextFields();
  fillFlexibleTextFields({});
  status("settingsStatus", "Loading website settings…");

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    status("settingsStatus", error.message, true);
    return;
  }

  if (!data) {
    status("settingsStatus", "No saved settings yet. You can add them below.");
    return;
  }

  $("heroTitleEn").value = data.hero_title_en || "";
  $("heroTitleAr").value = data.hero_title_ar || "";

  $("heroDescriptionEn").value = data.hero_description_en || "";
  $("heroDescriptionAr").value = data.hero_description_ar || "";

  $("aboutTitleEn").value = data.about_title_en || "";
  $("aboutTitleAr").value = data.about_title_ar || "";

  $("aboutTextEn").value = data.about_text_en || "";
  $("aboutTextAr").value = data.about_text_ar || "";

  $("workTitleEn").value = data.work_title_en || "";
  $("workTitleAr").value = data.work_title_ar || "";

  $("workNoteEn").value = data.work_note_en || "";
  $("workNoteAr").value = data.work_note_ar || "";

  $("contactTitleEn").value = data.contact_title_en || "";
  $("contactTitleAr").value = data.contact_title_ar || "";

  $("contactNoteEn").value = data.contact_note_en || "";
  $("contactNoteAr").value = data.contact_note_ar || "";

  $("logoUrl").value = data.logo_url || "";
  showLogoPreview(data.logo_url || "");
  $("brandNameEn").value = data.brand_name_en || "MAGED";
  $("brandNameAr").value = data.brand_name_ar || "ماجد";
  $("siteContactEmail").value = data.contact_email || "";
  $("siteContactPhone").value = data.contact_phone || "";
  $("siteWhatsAppPhone").value = data.whatsapp_phone || "";
  $("skillsEn").value = Array.isArray(data.skills_en) ? data.skills_en.join("\n") : "Premiere Pro\nAfter Effects\nPhotoshop\nIllustrator\nPhotography";
  $("skillsAr").value = Array.isArray(data.skills_ar) ? data.skills_ar.join("\n") : "Premiere Pro\nAfter Effects\nPhotoshop\nIllustrator\nالتصوير";
  fillFlexibleTextFields(data);

  status("settingsStatus", "Website settings loaded.");
}

// Save website settings
$("settingsForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!supabase) return;

  const saveButton = $("saveSettingsButton");
  saveButton.disabled = true;

  try {
    let logoUrl = $("logoUrl").value.trim();
    const logoFile = $("logoFile").files[0];

    // Upload new logo if selected
    if (logoFile) {
      if (!logoFile.type.startsWith("image/")) {
        throw new Error("Logo must be an image file.");
      }

      logoUrl = await uploadFile(
        logoFile,
        "logoProgress",
        "logoUploadStatus"
      );

      $("logoUrl").value = logoUrl;
    }

    const payload = {
      id: 1,

      hero_title_en: $("heroTitleEn").value.trim(),
      hero_title_ar: $("heroTitleAr").value.trim(),

      hero_description_en: $("heroDescriptionEn").value.trim(),
      hero_description_ar: $("heroDescriptionAr").value.trim(),

      about_title_en: $("aboutTitleEn").value.trim(),
      about_title_ar: $("aboutTitleAr").value.trim(),

      about_text_en: $("aboutTextEn").value.trim(),
      about_text_ar: $("aboutTextAr").value.trim(),

      work_title_en: $("workTitleEn").value.trim(),
      work_title_ar: $("workTitleAr").value.trim(),

      work_note_en: $("workNoteEn").value.trim(),
      work_note_ar: $("workNoteAr").value.trim(),

      contact_title_en: $("contactTitleEn").value.trim(),
      contact_title_ar: $("contactTitleAr").value.trim(),

      contact_note_en: $("contactNoteEn").value.trim(),
      contact_note_ar: $("contactNoteAr").value.trim(),

      logo_url: logoUrl,
      brand_name_en: $("brandNameEn").value.trim() || "MAGED",
      brand_name_ar: $("brandNameAr").value.trim() || "ماجد",
      contact_email: $("siteContactEmail").value.trim(),
      contact_phone: $("siteContactPhone").value.trim(),
      whatsapp_phone: $("siteWhatsAppPhone").value.trim(),
      skills_en: $("skillsEn").value.split(/\r?\n/).map(x => x.trim()).filter(Boolean),
      skills_ar: $("skillsAr").value.split("\\n").map(x => x.trim()).filter(Boolean),
      text_content_en: readFlexibleTextFields("en"),
      text_content_ar: readFlexibleTextFields("ar")
    };

    status("settingsStatus", "Saving website settings…");

    const { error } = await supabase
      .from("site_settings")
      .upsert(payload, { onConflict: "id" });

    if (error) throw error;

    $("logoFile").value = "";
    showLogoPreview(logoUrl);

    status("settingsStatus", "Website settings saved successfully.");

  } catch (error) {
    status("settingsStatus", error.message || "Could not save settings.", true);
  } finally {
    saveButton.disabled = false;
  }
});

// ========================================
// PROJECT MANAGEMENT
// ========================================

// Clear form
function resetForm() {
  $("projectForm").reset();

  $("projectId").value = "";
  $("sortOrder").value = "0";
  $("published").checked = true;
  $("saveButton").textContent = "Save project";

  $("mediaPreview").innerHTML = "";
  $("coverPreview").innerHTML = "";

  $("mediaProgress").classList.add("hidden");
  $("coverProgress").classList.add("hidden");

  status("mediaUploadStatus", "");
  status("coverUploadStatus", "");
}

$("resetButton").addEventListener("click", resetForm);

// Save project and upload selected files
$("projectForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!supabase) return;

  const saveButton = $("saveButton");
  saveButton.disabled = true;

  try {
    let mediaUrl = $("mediaUrl").value.trim();
    let coverUrl = $("coverUrl").value.trim();

    const mediaFile = $("mediaFile").files[0];
    const coverFile = $("coverFile").files[0];

    // Upload main media
    if (mediaFile) {
      if (!mediaFile.type.startsWith("image/") &&
          !mediaFile.type.startsWith("video/")) {
        throw new Error("Choose a valid image or video file.");
      }

      mediaUrl = await uploadFile(
        mediaFile,
        "mediaProgress",
        "mediaUploadStatus"
      );

      $("mediaUrl").value = mediaUrl;

      $("mediaType").value = mediaFile.type.startsWith("image/")
        ? "image"
        : "video";
    }

    // Upload cover image
    if (coverFile) {
      if (!coverFile.type.startsWith("image/")) {
        throw new Error("Cover file must be an image.");
      }

      coverUrl = await uploadFile(
        coverFile,
        "coverProgress",
        "coverUploadStatus"
      );

      $("coverUrl").value = coverUrl;
    }

    const id = $("projectId").value;

    const payload = {
      title: $("title").value.trim(),
      title_ar: $("titleAr").value.trim(),
      category: $("category").value,
      media_type: $("mediaType").value,
      media_url: mediaUrl,
      cover_url: coverUrl,
      description: $("description").value.trim(),
      description_ar: $("descriptionAr").value.trim(),
      sort_order: Number($("sortOrder").value) || 0,
      published: $("published").checked
    };

    if (!payload.title) {
      throw new Error("Project title is required.");
    }

    if (!payload.media_url) {
      throw new Error("Upload a file or enter a media URL.");
    }

    status("formStatus", "Saving project…");

    const result = id
      ? await supabase.from("projects").update(payload).eq("id", id)
      : await supabase.from("projects").insert(payload);

    if (result.error) throw result.error;

    status("formStatus", "Project saved successfully.");

    resetForm();
    await loadAdminProjects();

  } catch (error) {
    status("formStatus", error.message || "Something went wrong.", true);
  } finally {
    saveButton.disabled = false;
  }
});


/* ========================================
   PDF DOCUMENT MANAGEMENT
======================================== */

function resetDocumentForm() {
  $("documentForm").reset();
  $("documentId").value = "";
  $("documentSortOrder").value = "0";
  $("documentPublished").checked = true;
  $("saveDocumentButton").textContent = "Save PDF document";
  $("documentProgress").classList.add("hidden");
  status("documentUploadStatus", "");
}

$("resetDocumentButton").addEventListener("click", resetDocumentForm);

$("documentForm").addEventListener("submit", async event => {
  event.preventDefault();
  const button = $("saveDocumentButton");
  button.disabled = true;
  try {
    let fileUrl = $("documentUrl").value.trim();
    const file = $("documentFile").files[0];
    if (file) {
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        throw new Error("Please choose a PDF file only.");
      }
      fileUrl = await uploadFile(file, "documentProgress", "documentUploadStatus");
      $("documentUrl").value = fileUrl;
    }
    let parsedFileUrl;
    try { parsedFileUrl = new URL(fileUrl); } catch {}
    if (!parsedFileUrl || parsedFileUrl.protocol !== "https:") {
      throw new Error("Upload a PDF or enter a secure HTTPS PDF link.");
    }
    const payload = {
      title_en: $("documentTitleEn").value.trim(),
      title_ar: $("documentTitleAr").value.trim(),
      description_en: $("documentDescriptionEn").value.trim(),
      description_ar: $("documentDescriptionAr").value.trim(),
      file_url: fileUrl,
      file_name: file?.name || fileUrl.split("/").pop().split("?")[0],
      sort_order: Number($("documentSortOrder").value) || 0,
      published: $("documentPublished").checked
    };
    if (!payload.title_en) throw new Error("English document title is required.");
    const id = $("documentId").value;
    const result = id
      ? await supabase.from("portfolio_documents").update(payload).eq("id", id)
      : await supabase.from("portfolio_documents").insert(payload);
    if (result.error) throw result.error;
    status("documentFormStatus", "PDF document saved successfully.");
    resetDocumentForm();
    await loadAdminDocuments();
  } catch (error) {
    status("documentFormStatus", error.message || "Could not save PDF document.", true);
  } finally {
    button.disabled = false;
  }
});

async function loadAdminDocuments() {
  const host = $("adminDocumentList");
  if (!host || !supabase) return;
  const { data, error } = await supabase.from("portfolio_documents")
    .select("*").order("sort_order").order("created_at", { ascending: false });
  if (error) { host.textContent = error.message; return; }
  if (!data?.length) { host.textContent = "No PDF documents uploaded yet."; return; }
  host.innerHTML = data.map(doc => `
    <div class="admin-row">
      <div><strong>${safe(doc.title_en || doc.file_name || "PDF")}</strong>
      <small>${doc.published ? "Published" : "Draft"} · PDF</small></div>
      <div class="admin-actions">
        <button class="admin-button secondary" data-document-edit="${safe(doc.id)}">Edit</button>
        <button class="admin-button danger" data-document-delete="${safe(doc.id)}">Delete</button>
      </div>
    </div>`).join("");
  host.querySelectorAll("[data-document-edit]").forEach(button => {
    button.addEventListener("click", () => {
      const doc = data.find(item => String(item.id) === button.dataset.documentEdit);
      if (!doc) return;
      $("documentId").value = doc.id;
      $("documentTitleEn").value = doc.title_en || "";
      $("documentTitleAr").value = doc.title_ar || "";
      $("documentDescriptionEn").value = doc.description_en || "";
      $("documentDescriptionAr").value = doc.description_ar || "";
      $("documentUrl").value = doc.file_url || "";
      $("documentSortOrder").value = doc.sort_order || 0;
      $("documentPublished").checked = !!doc.published;
      $("saveDocumentButton").textContent = "Update PDF document";
      window.scrollTo({ top: $("documentForm").offsetTop, behavior: "smooth" });
    });
  });
  host.querySelectorAll("[data-document-delete]").forEach(button => {
    button.addEventListener("click", async () => {
      if (!confirm("Delete this PDF record? The stored file itself will remain in storage.")) return;
      const { error } = await supabase.from("portfolio_documents").delete().eq("id", button.dataset.documentDelete);
      if (error) status("documentFormStatus", error.message, true);
      else status("documentFormStatus", "PDF record deleted.");
      await loadAdminDocuments();
    });
  });
}

// Load projects
async function loadAdminProjects() {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order")
    .order("created_at", { ascending: false });

  if (error) {
    $("adminProjectList").textContent = error.message;
    return;
  }

  if (!data.length) {
    $("adminProjectList").textContent = "No projects yet. Add your first project above.";
    return;
  }

  $("adminProjectList").innerHTML = data.map(project => `
    <div class="admin-row">
      <div>
        <strong>${safe(project.title)}</strong>
        <small>${safe(project.category)} · ${project.published ? "Published" : "Draft"}</small>
      </div>
      <div class="admin-actions">
        <button class="admin-button secondary" data-edit="${safe(project.id)}">Edit</button>
        <button class="admin-button danger" data-delete="${safe(project.id)}">Delete</button>
      </div>
    </div>
  `).join("");

  $("adminProjectList").querySelectorAll("[data-edit]").forEach(button => {
    button.addEventListener("click", () => {
      editProject(data.find(project => String(project.id) === button.dataset.edit));
    });
  });

  $("adminProjectList").querySelectorAll("[data-delete]").forEach(button => {
    button.addEventListener("click", () => deleteProject(button.dataset.delete));
  });
}

function safe(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

// Edit project
function editProject(project) {
  $("projectId").value = project.id;
  $("title").value = project.title || "";
  $("titleAr").value = project.title_ar || "";
  $("category").value = project.category;
  $("mediaType").value = project.media_type;
  $("mediaUrl").value = project.media_url || "";
  $("coverUrl").value = project.cover_url || "";
  $("description").value = project.description || "";
  $("descriptionAr").value = project.description_ar || "";
  $("sortOrder").value = project.sort_order || 0;
  $("published").checked = !!project.published;

  $("saveButton").textContent = "Update project";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete project
async function deleteProject(id) {
  if (!confirm("Delete this project permanently?")) return;

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id);

  if (error) {
    status("formStatus", error.message, true);
  } else {
    status("formStatus", "Project deleted.");
  }

  await loadAdminProjects();
}

checkSession();
