
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";
import { compressLargeVideo } from "./video-compression.js";

const $ = id => document.getElementById(id);
const MEDIA_BUCKET = "maged-media";
const DEFAULT_BRAND_COLORS = { darkText:"#151515", buttonText:"#15120d", link:"#c6a46a", border:"#806b48", accent:"#c6a46a", accentLight:"#dfc18a", background:"#0b0c0d", text:"#f2f0eb", heading:"#f8f5ee", muted:"#aaa69d", colorMode:"solid", gradientStart:"#c6a46a", gradientEnd:"#f0d7a6", gradientAngle:120 };
function validHexColor(value, fallback) { return /^#[0-9a-f]{6}$/i.test(String(value || "")) ? value : fallback; }
function setBrandFormValues(colors = DEFAULT_BRAND_COLORS) {
  ["darkText","buttonText","link","border","accent","accentLight","background","text","heading","muted","gradientStart","gradientEnd"].forEach(key => {
    const input = $("brand" + key[0].toUpperCase() + key.slice(1));
    if (!input) return;
    input.value = validHexColor(colors[key], DEFAULT_BRAND_COLORS[key]);
    const hex = $("brand" + key[0].toUpperCase() + key.slice(1) + "Hex");
    if (hex) hex.textContent = input.value;
  });
  if ($("brandColorMode")) $("brandColorMode").value = colors.colorMode === "gradient" ? "gradient" : "solid";
  if ($("brandGradientAngle")) $("brandGradientAngle").value = Math.min(360,Math.max(0,Number(colors.gradientAngle ?? 120)));
  if ($("brandGradientAngleValue")) $("brandGradientAngleValue").textContent = $("brandGradientAngle").value + "°";
  previewBrandColors();
}
function readThemeSettings() {
  const selected = document.querySelector('input[name="siteTheme"]:checked')?.value || "luxury";
  return {
    theme: ["luxury","neon-glass","neon-next","texture","glass"].includes(selected) ? selected : "luxury",
    typography: {
      heading: Math.min(150,Math.max(80,Number($("typeHeading")?.value)||110)),
      body: Math.min(150,Math.max(80,Number($("typeBody")?.value)||110)),
      small: Math.min(150,Math.max(80,Number($("typeSmall")?.value)||105)),
      weight: ["normal","bold","light"].includes($("typeWeight")?.value) ? $("typeWeight").value : "normal",
      headingFont: ["Playfair Display","Cormorant Garamond","DM Sans","Inter","Space Grotesk","Orbitron","Cairo","IBM Plex Mono"].includes($("typeHeadingFont")?.value) ? $("typeHeadingFont").value : "Playfair Display",
      bodyFont: ["DM Sans","Inter","Cairo","Space Grotesk","Playfair Display","Cormorant Garamond","Orbitron","IBM Plex Mono"].includes($("typeBodyFont")?.value) ? $("typeBodyFont").value : "DM Sans"
    }
  };
}
function updateThemePreview() {
  const theme = readThemeSettings();
  const preview = $("themeLivePreview");
  if (preview) { const colors=readBrandColors(); preview.dataset.theme = theme.theme; preview.dataset.typeWeight=theme.typography.weight; preview.style.setProperty("--preview-heading-scale",theme.typography.heading/100); preview.style.setProperty("--preview-body-scale",theme.typography.body/100); preview.style.setProperty("--preview-small-scale",theme.typography.small/100); preview.style.setProperty("--preview-heading-font", "'" + theme.typography.headingFont + "'"); preview.style.setProperty("--preview-body-font", "'" + theme.typography.bodyFont + "'"); preview.style.setProperty("--preview-heading-weight",theme.typography.weight==="bold"?"700":theme.typography.weight==="light"?"400":"600"); preview.style.setProperty("--preview-accent", colors.accent); preview.style.setProperty("--preview-accent-light",colors.accentLight); preview.style.setProperty("--preview-text", colors.text); preview.style.setProperty("--preview-muted",colors.muted); preview.style.setProperty("--preview-heading-color", colors.heading); preview.style.setProperty("--preview-button-text",colors.buttonText); preview.style.setProperty("--preview-dark-text",colors.darkText); preview.style.setProperty("--preview-link",colors.link); preview.style.setProperty("--preview-border",colors.border); }
  ["heading","body","small"].forEach(key => {
    const input = $("type"+key[0].toUpperCase()+key.slice(1));
    const output = $( "type"+key[0].toUpperCase()+key.slice(1)+"Value");
    if (input && output) output.textContent = input.value + "%";
  });
}
function readBrandColors() {
  return {
    darkText: validHexColor($("brandDarkText")?.value, DEFAULT_BRAND_COLORS.darkText),
    buttonText: validHexColor($("brandButtonText")?.value, DEFAULT_BRAND_COLORS.buttonText),
    link: validHexColor($("brandLink")?.value, DEFAULT_BRAND_COLORS.link),
    border: validHexColor($("brandBorder")?.value, DEFAULT_BRAND_COLORS.border),
    accent: validHexColor($("brandAccent")?.value, DEFAULT_BRAND_COLORS.accent),
    accentLight: validHexColor($("brandAccentLight")?.value, DEFAULT_BRAND_COLORS.accentLight),
    background: validHexColor($("brandBackground")?.value, DEFAULT_BRAND_COLORS.background),
    text: validHexColor($("brandText")?.value, DEFAULT_BRAND_COLORS.text),
    heading: validHexColor($("brandHeading")?.value, DEFAULT_BRAND_COLORS.heading),
    muted: validHexColor($("brandMuted")?.value, DEFAULT_BRAND_COLORS.muted),
    colorMode: $("brandColorMode")?.value === "gradient" ? "gradient" : "solid",
    gradientStart: validHexColor($("brandGradientStart")?.value, DEFAULT_BRAND_COLORS.gradientStart),
    gradientEnd: validHexColor($("brandGradientEnd")?.value, DEFAULT_BRAND_COLORS.gradientEnd),
    gradientAngle: Math.min(360,Math.max(0,Number.isFinite(Number($("brandGradientAngle")?.value)) ? Number($("brandGradientAngle").value) : 120))
  };
}
function previewBrandColors() {
  const colors = readBrandColors();
  Object.entries(colors).forEach(([key,value]) => {
    const hex = $("brand" + key[0].toUpperCase() + key.slice(1) + "Hex");
    if (hex) hex.textContent = value;
  });
  const preview = $("brandLivePreview");
  if (preview) {
    preview.style.setProperty("--preview-dark-text", colors.darkText);
    preview.style.setProperty("--preview-button-text", colors.buttonText);
    preview.style.setProperty("--preview-link", colors.link);
    preview.style.setProperty("--preview-border", colors.border);
    preview.style.setProperty("--preview-accent", colors.accent);
    preview.style.setProperty("--preview-accent-light", colors.accentLight);
    preview.style.setProperty("--preview-bg", colors.background);
    preview.style.setProperty("--preview-text", colors.text);
    preview.style.setProperty("--preview-muted", colors.muted);
    preview.style.setProperty("--preview-gradient", "linear-gradient(" + colors.gradientAngle + "deg," + colors.gradientStart + "," + colors.gradientEnd + ")");
    preview.style.setProperty("--preview-heading", colors.heading);
    preview.classList.toggle("is-gradient",colors.colorMode === "gradient");
  }
  updateThemePreview();
}
const DEFAULT_COPY = {
 heroTitleEn:"Visual stories.<br><em>Lasting impact.</em>", heroTitleAr:"حكايات بصرية.<br><em>تأثير يدوم.</em>",
 heroDescriptionEn:"I turn ideas into visual experiences through video, motion, design and photography.",
 heroDescriptionAr:"أحوّل الأفكار إلى تجارب بصرية من خلال الفيديو والموشن جرافيك والتصميم والتصوير.",
 aboutTitleEn:"Creative thinking.<br><em>Visual execution.</em>", aboutTitleAr:"تفكير إبداعي.<br><em>تنفيذ بصري.</em>",
 aboutTextEn:"I’m a creative visual artist working across video editing, motion graphics, graphic design and photography. I enjoy shaping ideas into clear, engaging visual stories that connect with people.",
 aboutTextAr:"أنا مبدع بصري أعمل في مونتاج الفيديو والموشن جرافيك والتصميم الجرافيكي والتصوير الفوتوغرافي. أستمتع بتحويل الأفكار إلى قصص بصرية واضحة وجذابة تصل إلى الناس.",
 workTitleEn:"A selection of <em>what I create.</em>", workTitleAr:"نماذج من <em>إبداعي.</em>",
 workNoteEn:"A growing collection of visual projects, crafted with purpose.", workNoteAr:"مجموعة متجددة من المشاريع البصرية المنفذة بهدف ورسالة.",
 contactTitleEn:"Let’s create something <em>meaningful.</em>", contactTitleAr:"لنصنع شيئاً <em>مميزاً.</em>",
 contactNoteEn:"For collaborations, freelance projects or creative opportunities.", contactNoteAr:"للتعاون أو مشاريع العمل الحر أو الفرص الإبداعية."
};
const CUSTOM_TEXT_DEFAULTS = {"navWork":["Work","الأعمال"],"navAbout":["About","من أنا"],"navContact":["Contact","تواصل"],"eyebrow":["CREATIVE VISUAL ARTIST","مبدع بصري"],"exploreWork":["Explore my work","استكشف أعمالي"],"heroSide":["SELECTED CREATIVE WORK","أعمال إبداعية مختارة"],"heroFooter":["INDEPENDENT CREATIVE PORTFOLIO","معرض أعمال إبداعي مستقل"],"selectedWork":["SELECTED WORK","أعمال مختارة"],"all":["All","الكل"],"video":["Video","الفيديو"],"motion":["Motion","موشن جرافيك"],"design":["Graphic Design","تصميم جرافيك"],"photo":["Photography","التصوير"],"loading":["Loading projects…","جاري تحميل الأعمال…"],"aboutEyebrow":["A LITTLE ABOUT ME","نبذة عني"],"contactEyebrow":["HAVE A PROJECT IN MIND?","لديك مشروع؟"],"getInTouch":["Get in touch","تواصل معي"],"rights":["All rights reserved.","جميع الحقوق محفوظة."],"backTop":["Back to top ↑","العودة للأعلى ↑"],"noProjects":["Projects will appear here soon.","ستظهر الأعمال هنا قريباً."],"openProject":["View project","عرض المشروع"],"videoLabel":["VIDEO","فيديو"],"motionLabel":["MOTION","موشن"],"designLabel":["DESIGN","تصميم"],"photoLabel":["PHOTOGRAPHY","تصوير"]};

const CUSTOM_TEXT_FIELDS = [
  ["navWork", "Navigation: Work / الأعمال"],
  ["navAbout", "Navigation: About / من أنا"],
  ["navContact", "Navigation: Contact / تواصل"],
  ["eyebrow", "Hero small heading / العنوان الصغير"],
  ["exploreWork", "Explore work button / زر استكشف أعمالي"],
  ["heroSide", "Hero side label / النص الجانبي"],
  ["heroFooter", "Hero footer label / النص السفلي"],
  ["selectedWork", "Work section eyebrow / عنوان قسم الأعمال"],
  ["all", "All filter / فلتر الكل"],
  ["video", "Video filter / فلتر الفيديو"],
  ["motion", "Motion filter / فلتر الموشن"],
  ["design", "Design filter / فلتر التصميم"],
  ["photo", "Photography filter / فلتر التصوير"],
  ["loading", "Loading message / رسالة التحميل"],
  ["aboutEyebrow", "About small heading / عنوان من أنا الصغير"],
  ["contactEyebrow", "Contact small heading / عنوان التواصل الصغير"],
  ["getInTouch", "Contact button / زر التواصل"],
  ["rights", "Copyright text / حقوق النشر"],
  ["backTop", "Back to top / العودة للأعلى"],
  ["noProjects", "Empty projects message / رسالة عدم وجود أعمال"],
  ["openProject", "View project / عرض المشروع"],
  ["videoLabel", "Video category label / تصنيف الفيديو"],
  ["motionLabel", "Motion category label / تصنيف الموشن"],
  ["designLabel", "Design category label / تصنيف التصميم"],
  ["photoLabel", "Photography category label / تصنيف التصوير"]
];

function renderCustomTextFields(saved = {}) {
  const host = $("customTextFields");
  if (!host) return;
  host.innerHTML = CUSTOM_TEXT_FIELDS.map(([key, label]) => {
    const en = saved.en?.[key] || CUSTOM_TEXT_DEFAULTS[key]?.[0] || "";
    const ar = saved.ar?.[key] || CUSTOM_TEXT_DEFAULTS[key]?.[1] || "";
    return `
      <label>${label} — English
        <textarea data-custom-lang="en" data-custom-key="${key}" rows="2">${safe(en)}</textarea>
      </label>
      <label>${label} — عربي
        <textarea data-custom-lang="ar" data-custom-key="${key}" rows="2" dir="rtl">${safe(ar)}</textarea>
      </label>
    `;
  }).join("");
}

function renderCompanyIdentityFields(company={}) {
 const fields={visionEn:"vision_en",visionAr:"vision_ar",missionEn:"mission_en",missionAr:"mission_ar",valuesEn:"values_en",valuesAr:"values_ar",domainPrimary:"domain_primary",domainAlternate:"domain_alternate"};
 Object.entries(fields).forEach(([id,key])=>{const el=$(id);if(el)el.value=company[key]||"";});
}
function readCompanyIdentityFields() {
 return {vision_en:$("visionEn")?.value.trim()||"",vision_ar:$("visionAr")?.value.trim()||"",mission_en:$("missionEn")?.value.trim()||"",mission_ar:$("missionAr")?.value.trim()||"",values_en:$("valuesEn")?.value.trim()||"",values_ar:$("valuesAr")?.value.trim()||"",domain_primary:$("domainPrimary")?.value.trim()||"",domain_alternate:$("domainAlternate")?.value.trim()||""};
}
function renderIdentitySettings(content={}) {
 const mode=["company","personal","dual"].includes(content.identity_mode)?content.identity_mode:"dual";
 const modeField=$("identityMode");if(modeField)modeField.value=mode;
 const p=content.personal||{};
 const fields={personalNameEn:"name_en",personalNameAr:"name_ar",personalTitleEn:"title_en",personalTitleAr:"title_ar",personalBioEn:"bio_en",personalBioAr:"bio_ar"};
 Object.entries(fields).forEach(([id,key])=>{const el=$(id);if(el)el.value=p[key]||"";});
}
function readPersonalIdentityFields() {
 return {name_en:$("personalNameEn")?.value.trim()||"",name_ar:$("personalNameAr")?.value.trim()||"",title_en:$("personalTitleEn")?.value.trim()||"",title_ar:$("personalTitleAr")?.value.trim()||"",bio_en:$("personalBioEn")?.value.trim()||"",bio_ar:$("personalBioAr")?.value.trim()||""};
}
function readCustomTextFields() {
  const result = { en: {}, ar: {} };
  document.querySelectorAll("[data-custom-lang][data-custom-key]").forEach(field => {
    const lang = field.dataset.customLang;
    const key = field.dataset.customKey;
    result[lang][key] = field.value.trim();
  });
  return result;
}

function isProjectMediaEntry(value) {
  return typeof value === "string" && /^media:(image|video)\|https:\/\//i.test(value);
}
function decodeProjectMediaEntry(value) {
  if (!isProjectMediaEntry(value)) return null;
  const splitAt = value.indexOf("|");
  return { type: value.slice(6, splitAt).toLowerCase(), url: value.slice(splitAt + 1) };
}
function encodeProjectMediaEntry(type, url) {
  return "media:" + type + "|" + url;
}
function renderPdfList(urls = []) {
  const host = $("pdfList");
  if (!host) return;
  const safeUrls = Array.isArray(urls) ? urls.filter(url =>
    typeof url === "string" && (isProjectMediaEntry(url) || /^https:\/\//i.test(url))
  ) : [];
  $("pdfUrls").value = JSON.stringify(safeUrls);
  host.innerHTML = safeUrls.length
    ? safeUrls.map((entry, index) => {
        const media = decodeProjectMediaEntry(entry);
        const label = media ? (media.type === "video" ? "Video" : "Image") : "PDF";
        const url = media ? media.url : entry;
        const fileName = decodeURIComponent((url.split("/").pop() || "").split("?")[0]);
        return `<div class="admin-row"><span>${label} ${safe(fileName || (label + " " + (index + 1)))}</span><button class="admin-button danger" type="button" data-remove-pdf="${index}">Remove</button></div>`;
      }).join("")
    : '<p class="hint">No saved project attachments yet.</p>';
  host.querySelectorAll("[data-remove-pdf]").forEach(button => {
    button.addEventListener("click", () => {
      const current = JSON.parse($("pdfUrls").value || "[]");
      current.splice(Number(button.dataset.removePdf), 1);
      renderPdfList(current);
    });
  });
}

$("pdfFiles")?.addEventListener("change", () => {
  const files = Array.from($("pdfFiles").files || []);
  const invalid = files.find(file => file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf"));
  if (invalid) {
    status("pdfUploadStatus", "Please select PDF files only.", true);
    $("pdfFiles").value = "";
    return;
  }
  status("pdfUploadStatus", files.length ? `${files.length} PDF file(s) selected. Save the project to upload.` : "");
}
);
const loginPanel = $("loginPanel");
const dashboard = $("dashboard");

let supabase = null;
let settingsData = null;
let partners = [];
let backgroundDraftUrl = "";
let currentAdminEmail = "";

function status(id, message, isError = false) {
  $(id).textContent = message;
  $(id).style.color = isError ? "#e08d7c" : "#c9a96e";
}


async function sendRoyaAdminEmailNotification(eventName, requestId) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error("Administrator session expired.");
  const response = await fetch("https://roya.baaaaato.workers.dev/api/email", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: "Bearer " + session.access_token
    },
    body: JSON.stringify({ event: eventName, requestId })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.success) throw new Error(result.error || "Email notification failed.");
  return result;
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

/* Password visibility and secure email-based recovery */
document.querySelectorAll("[data-password-toggle]").forEach(button=>{
  button.addEventListener("click",()=>{
    const input=$(button.dataset.passwordToggle);if(!input)return;
    const visible=input.type==="password";input.type=visible?"text":"password";
    button.setAttribute("aria-pressed",String(visible));
    button.setAttribute("aria-label",visible?"Hide password":"Show password");
  });
});
$("forgotPasswordButton")?.addEventListener("click",async()=>{
  if(!configured())return status("loginStatus","Supabase is not configured.",true);
  const email=$("loginEmail").value.trim();
  if(!email)return status("loginStatus","Enter your admin email first.",true);
  if(!supabase)supabase=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
  status("loginStatus","Sending password reset email…");
  const redirectTo=window.location.origin+window.location.pathname+"?reset=1";
  const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo});
  if(error)return status("loginStatus",error.message,true);
  status("loginStatus","If this email belongs to an account, a password reset link has been sent. Check your inbox and spam folder.");
});
let recoveryListenerAttached=false;
function watchPasswordRecovery(){
  if(!supabase||recoveryListenerAttached)return;
  recoveryListenerAttached=true;
  supabase.auth.onAuthStateChange((event,session)=>{
    if(event==="PASSWORD_RECOVERY"&&session){
      $("passwordRecoveryPanel")?.classList.remove("hidden");
      $("loginButton")?.classList.add("hidden");
      $("forgotPasswordButton")?.classList.add("hidden");
      status("loginStatus","Choose a new password for your account.");
    }
  });
}
$("saveNewPasswordButton")?.addEventListener("click",async()=>{
  const password=$("newPassword").value,confirm=$("confirmNewPassword").value;
  if(password.length<8)return status("loginStatus","Use at least 8 characters for your new password.",true);
  if(password!==confirm)return status("loginStatus","The passwords do not match.",true);
  if(!supabase)supabase=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
  const button=$("saveNewPasswordButton");button.disabled=true;
  const {error}=await supabase.auth.updateUser({password});
  button.disabled=false;
  if(error)return status("loginStatus",error.message,true);
  $("passwordRecoveryPanel").classList.add("hidden");
  $("loginButton").classList.remove("hidden");
  $("forgotPasswordButton").classList.remove("hidden");
  $("loginPassword").value=password;
  status("loginStatus","Password updated successfully. Sign in with your new password.");
  await supabase.auth.signOut();
});


async function checkSession() {
  if (!configured()) {
    status("loginStatus", "Supabase is not configured. Check config.js.", true);
    return;
  }

  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  watchPasswordRecovery();

  const { data: { session } } = await supabase.auth.getSession();

  if (session) {
    const { data: admin, error } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (admin && !error) {
      currentAdminEmail = session.user.email || "";
      if ($("accountEmail")) $("accountEmail").textContent = currentAdminEmail || "Administrator account";
      showDashboard(true);
      await loadAdminProjects();
      await loadWebsiteSettings();
      await loadMediaLibrary();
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
  watchPasswordRecovery();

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

  currentAdminEmail = data.user.email || "";
  if ($("accountEmail")) $("accountEmail").textContent = currentAdminEmail || "Administrator account";
  showDashboard(true);
  await loadAdminProjects();
  await loadWebsiteSettings();
  await loadMediaLibrary();
});

// Logout
$("logoutButton").addEventListener("click", async () => {
  await supabase.auth.signOut();
  showDashboard(false);
  status("loginStatus", "You have signed out.");
});

// Administrator account management: verify the current password, then update it.
$("accountPasswordForm")?.addEventListener("submit",async event=>{
  event.preventDefault();
  const current=$("accountCurrentPassword").value;
  const next=$("accountNewPassword").value;
  const confirm=$("accountConfirmPassword").value;
  if(next.length<8)return status("accountPasswordStatus","Use at least 8 characters for the new password.",true);
  if(next!==confirm)return status("accountPasswordStatus","The new passwords do not match.",true);
  if(next===current)return status("accountPasswordStatus","Choose a password different from your current one.",true);
  const button=$("accountSavePassword");button.disabled=true;
  status("accountPasswordStatus","Verifying your current password…");
  try{
    const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError||!user?.email)throw userError||new Error("Could not identify the signed-in account.");
    const {error:verifyError}=await supabase.auth.signInWithPassword({email:user.email,password:current});
    if(verifyError)throw new Error("Your current password is incorrect.");
    const {error:updateError}=await supabase.auth.updateUser({password:next});
    if(updateError)throw updateError;
    $("accountPasswordForm").reset();
    status("accountPasswordStatus","Password updated successfully.");
  }catch(error){status("accountPasswordStatus",error.message||"Could not update the password.",true);}
  finally{button.disabled=false;}
});
$("accountSendReset")?.addEventListener("click",async()=>{
  const button=$("accountSendReset");button.disabled=true;
  try{
    const {data:{user},error:userError}=await supabase.auth.getUser();
    if(userError||!user?.email)throw userError||new Error("Could not identify the signed-in account.");
    const redirectTo=window.location.origin+window.location.pathname+"?reset=1";
    const {error}=await supabase.auth.resetPasswordForEmail(user.email,{redirectTo});
    if(error)throw error;
    status("accountResetStatus","Password reset link sent. Check your inbox and spam folder.");
  }catch(error){status("accountResetStatus",error.message||"Could not send the reset link.",true);}
  finally{button.disabled=false;}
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

function renderProjectMediaSelection() {
  const input = $("mediaFile");
  const host = $("mediaPreview");
  if (!input || !host) return;
  host.querySelectorAll("[data-object-url]").forEach(node => URL.revokeObjectURL(node.dataset.objectUrl));
  host.innerHTML = "";
  const files = Array.from(input.files || []);
  const saved = (() => { try { return JSON.parse($("pdfUrls").value || "[]"); } catch { return []; } })();
  const existingUrls = new Set(saved.map(decodeProjectMediaEntry).filter(Boolean).map(item => item.url));
  const primaryUrl = $("mediaUrl")?.value.trim();
  if (primaryUrl) existingUrls.add(primaryUrl);
  if (existingUrls.size + files.length > 10) {
    status("mediaUploadStatus", "A project can contain up to 10 images and videos in total. Remove an existing item or select fewer files.", true);
    input.value = "";
    return;
  }
  files.forEach((file, index) => {
    const card = document.createElement("div");
    card.className = "project-media-preview-item";
    const url = URL.createObjectURL(file);
    const preview = file.type.startsWith("video/") ? document.createElement("video") : document.createElement("img");
    preview.src = url;
    preview.dataset.objectUrl = url;
    if (preview.tagName === "VIDEO") { preview.controls = true; preview.muted = true; }
    preview.className = "upload-preview";
    const name = document.createElement("span");
    name.textContent = file.name + " · " + (file.type.startsWith("video/") ? "Video" : "Image");
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "admin-button danger";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      const transfer = new DataTransfer();
      Array.from(input.files || []).forEach((item, itemIndex) => { if (itemIndex !== index) transfer.items.add(item); });
      input.files = transfer.files;
      renderProjectMediaSelection();
    });
    card.append(preview, name, remove);
    host.appendChild(card);
  });
  if (files.length) status("mediaUploadStatus", files.length + " new media file(s) selected. Save the project to upload.");
}
$("mediaFile")?.addEventListener("change", renderProjectMediaSelection);
previewFile("coverFile", "coverPreview");

// Logo preview
function updateLogoScalePreview() {
  const image=$("logoPreview")?.querySelector("img");
  if(!image)return;
  const scale=Math.min(220,Math.max(80,Number($("logoScale")?.value)||150))/150;
  image.style.transform="scale("+scale+")";
  image.style.transformOrigin="left center";
}
function showLogoPreview(url) {
  const preview = $("logoPreview");
  preview.innerHTML = "";

  if (!url) return;

  const img = document.createElement("img");
  img.src = url;
  img.alt = "Website logo preview";
  img.className = "settings-logo-preview";

  preview.appendChild(img);
  updateLogoScalePreview();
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

  if (file.type.startsWith("video/") && file.size > MAX_SIZE) {
    status(statusId, "Compressing video to WebM before upload…");
    file = await compressLargeVideo(file, percent => {
      status(statusId, `Compressing video… ${percent}%`);
    });
    status(statusId, `Compression complete (${(file.size / 1024 / 1024).toFixed(1)} MB). Uploading…`);
  }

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


/* Editable public social profiles stored in site_content.socials */
let socialLinks=[];
const SOCIAL_ICON_OPTIONS=["instagram","facebook","linkedin","youtube","tiktok","x","whatsapp","telegram","snapchat","pinterest","threads","twitch","vimeo","behance","website"];
function renderSocialEditor(items=socialLinks){
 socialLinks=Array.isArray(items)?items:[];
 const host=$("socialLinksEditor");if(!host)return;
 host.innerHTML=socialLinks.map((item,i)=>'<div class="social-admin-row" data-social-row="'+i+'"><label>Platform / account<input data-social-field="platform" value="'+safe(item.platform||"")+'" placeholder="Facebook"></label><label>Profile URL<input data-social-field="url" type="url" value="'+safe(item.url||"")+'" placeholder="https://..."></label><label>Account type<select data-social-field="account_type"><option value="personal" '+((item.account_type||"personal")==="personal"?"selected":"")+'>Personal</option><option value="company" '+(item.account_type==="company"?"selected":"")+'>Company / Brand</option><option value="institution" '+(item.account_type==="institution"?"selected":"")+'>Institution</option></select></label><label>Platform icon<select data-social-field="icon">'+SOCIAL_ICON_OPTIONS.map(k=>'<option value="'+k+'" '+(item.icon===k?"selected":"")+'>'+k+'</option>').join("")+'</select></label><label>Custom icon URL (optional)<input data-social-field="icon_url" type="url" value="'+safe(item.icon_url||"")+'" placeholder="https://.../icon.svg"></label><label class="social-visible"><input type="checkbox" data-social-field="visible" '+(item.visible===false?"":"checked")+'> Visible</label><button class="admin-button danger" type="button" data-social-remove="'+i+'">Remove</button></div>').join("");
 host.querySelectorAll("[data-social-remove]").forEach(btn=>btn.addEventListener("click",()=>{socialLinks.splice(Number(btn.dataset.socialRemove),1);renderSocialEditor();}));
}
function readSocialEditor(){
 return [...$("socialLinksEditor").querySelectorAll(".social-admin-row")].map(row=>({
  platform:row.querySelector('[data-social-field="platform"]').value.trim(),
  label:row.querySelector('[data-social-field="platform"]').value.trim(),
  url:row.querySelector('[data-social-field="url"]').value.trim(),
  icon:row.querySelector('[data-social-field="icon"]').value,
  account_type:row.querySelector('[data-social-field="account_type"]').value,
  icon_url:row.querySelector('[data-social-field="icon_url"]').value.trim(),
  visible:row.querySelector('[data-social-field="visible"]').checked
 })).filter(x=>x.platform&&x.url&&/^https:\/\//i.test(x.url));
}
$("addSocialLink")?.addEventListener("click",()=>{socialLinks.push({platform:"",url:"",account_type:"personal",icon:"facebook",visible:true});renderSocialEditor();});

// ========================================
// WEBSITE SETTINGS
// ========================================

async function loadWebsiteSettings() {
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

  settingsData = data;
  $("siteName").value = !data.site_name || data.site_name.toUpperCase() === "MAGED" ? "RO’YA" : data.site_name;
  const content = data.site_content || {};
  $("backgroundType").value = content.background?.type || "none";
  $("backgroundLayout").value = content.background?.layout === "framed" ? "framed" : "fullscreen";
  $("backgroundUrl").value = content.background?.url || "";
  $("backgroundOverlay").value = content.background?.overlay ?? 55;
  $("backgroundBlur").value = content.background?.blur ?? 0;
  $("backgroundOverlayValue").textContent = $("backgroundOverlay").value + "%";
  $("backgroundBlurValue").textContent = $("backgroundBlur").value + "px";
  previewBackground(content.background || {});
  renderPartners(content.partners || []);
  renderSocialEditor(content.socials || []);
  renderTeamMembers(content.team || []);
  renderClientReviews(content.reviews || []);
  renderCatalogManager(content.marketing_catalog || {});
  const projectDisplay = content.project_display || {};
  if ($("projectViewMode")) $("projectViewMode").value = ["coverflow","slider","filmstrip","grid"].includes(projectDisplay.view) ? projectDisplay.view : "coverflow";
  if ($("projectMotionStyle")) $("projectMotionStyle").value = ["cinematic","soft","flat"].includes(projectDisplay.effect) ? projectDisplay.effect : "cinematic";
  if ($("projectCenterScale")) $("projectCenterScale").value = Math.min(120,Math.max(100,Number(projectDisplay.centerScale)||107));
  if ($("projectSideOpacity")) $("projectSideOpacity").value = Math.min(100,Math.max(15,Number(projectDisplay.sideOpacity)||66));
  updateProjectDisplayPreview();
  renderCustomTextFields(data.site_content || {});
  renderCompanyIdentityFields(content.company || {});
  renderIdentitySettings(content);
  const offer=content.client_offer||{};
  $("clientOfferEnabled").checked=offer.enabled!==false;
  $("clientOfferBadgeEn").value=offer.badge_en||"SPECIAL OFFER";
  $("clientOfferBadgeAr").value=offer.badge_ar||"عرض خاص";
  $("clientOfferTitleEn").value=offer.title_en||"Your first project is on us";
  $("clientOfferTitleAr").value=offer.title_ar||"أول عمل مجاناً";
  $("clientOfferDescriptionEn").value=offer.description_en||"Start your next creative project with a welcome offer for new clients.";
  $("clientOfferDescriptionAr").value=offer.description_ar||"ابدأ مشروعك معنا واستفد من عرضنا الترحيبي للعملاء الجدد.";
  $("clientOfferTermsEn").value=offer.terms_en||"Terms apply. Contact us for eligibility and details.";
  $("clientOfferTermsAr").value=offer.terms_ar||"تطبق الشروط والأحكام — تواصل معنا لمعرفة التفاصيل.";
  $("clientOfferButtonEn").value=offer.button_en||"Claim your offer";
  $("clientOfferButtonAr").value=offer.button_ar||"اطلب عرضك الآن";
  $("clientOfferUrl").value=offer.url||"https://wa.me/971567123941";

  $("heroTitleEn").value = data.hero_title_en || DEFAULT_COPY.heroTitleEn;
  $("heroTitleAr").value = data.hero_title_ar || DEFAULT_COPY.heroTitleAr;

  $("heroDescriptionEn").value = data.hero_description_en || DEFAULT_COPY.heroDescriptionEn;
  $("heroDescriptionAr").value = data.hero_description_ar || DEFAULT_COPY.heroDescriptionAr;

  $("aboutTitleEn").value = data.about_title_en || DEFAULT_COPY.aboutTitleEn;
  $("aboutTitleAr").value = data.about_title_ar || DEFAULT_COPY.aboutTitleAr;

  $("aboutTextEn").value = data.about_text_en || DEFAULT_COPY.aboutTextEn;
  $("aboutTextAr").value = data.about_text_ar || DEFAULT_COPY.aboutTextAr;

  $("workTitleEn").value = data.work_title_en || DEFAULT_COPY.workTitleEn;
  $("workTitleAr").value = data.work_title_ar || DEFAULT_COPY.workTitleAr;

  $("workNoteEn").value = data.work_note_en || DEFAULT_COPY.workNoteEn;
  $("workNoteAr").value = data.work_note_ar || DEFAULT_COPY.workNoteAr;

  $("contactTitleEn").value = data.contact_title_en || DEFAULT_COPY.contactTitleEn;
  $("contactTitleAr").value = data.contact_title_ar || DEFAULT_COPY.contactTitleAr;

  $("contactNoteEn").value = data.contact_note_en || DEFAULT_COPY.contactNoteEn;
  $("contactNoteAr").value = data.contact_note_ar || DEFAULT_COPY.contactNoteAr;

  $("logoUrl").value = data.logo_url || "";
  showLogoPreview(data.logo_url || "");
  const brand = content.brand || {};
  $("logoScale").value = Number(brand.logoScale) || 150;
  $("logoScaleValue").textContent = $("logoScale").value + "%";
  updateLogoScalePreview();
  setBrandFormValues(brand.colors || DEFAULT_BRAND_COLORS);
  const typography = brand.typography || {};
  const theme = ["luxury","neon-glass","neon-next","texture","glass"].includes(brand.theme) ? brand.theme : "luxury";
  document.querySelectorAll('input[name="siteTheme"]').forEach(input => { input.checked = input.value === theme; });
  $("typeHeading").value = typography.heading ?? 110;
  $("typeBody").value = typography.body ?? 110;
  $("typeSmall").value = typography.small ?? 105;
  $("typeWeight").value = typography.weight || "normal";
  $("typeHeadingFont").value = ["Playfair Display","Cormorant Garamond","DM Sans","Inter","Space Grotesk","Orbitron","Cairo","IBM Plex Mono"].includes(typography.headingFont) ? typography.headingFont : "Playfair Display";
  $("typeBodyFont").value = ["DM Sans","Inter","Cairo","Space Grotesk","Playfair Display","Cormorant Garamond","Orbitron","IBM Plex Mono"].includes(typography.bodyFont) ? typography.bodyFont : "DM Sans";
  updateThemePreview();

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
      site_name: $("siteName").value.trim() || "RO’YA",
      site_content: { ...(settingsData?.site_content || {}), ...readCustomTextFields(), company: readCompanyIdentityFields(), identity_mode: $("identityMode")?.value || "dual", personal: readPersonalIdentityFields(), client_offer: { enabled: $("clientOfferEnabled").checked, badge_en: $("clientOfferBadgeEn").value.trim(), badge_ar: $("clientOfferBadgeAr").value.trim(), title_en: $("clientOfferTitleEn").value.trim(), title_ar: $("clientOfferTitleAr").value.trim(), description_en: $("clientOfferDescriptionEn").value.trim(), description_ar: $("clientOfferDescriptionAr").value.trim(), terms_en: $("clientOfferTermsEn").value.trim(), terms_ar: $("clientOfferTermsAr").value.trim(), button_en: $("clientOfferButtonEn").value.trim(), button_ar: $("clientOfferButtonAr").value.trim(), url: $("clientOfferUrl").value.trim() }, background: readBackgroundSettings(), partners: readPartnersFromForm(), socials: readSocialEditor(), brand: { ...(settingsData?.site_content?.brand || {}), ...readThemeSettings(), logoScale: Number($("logoScale").value) || 150, colors: readBrandColors() } },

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

      logo_url: logoUrl
    };

    status("settingsStatus", "Saving website settings…");

    const { error } = await supabase
      .from("site_settings")
      .upsert(payload, { onConflict: "id" });

    if (error) throw error;

    $("logoFile").value = "";
    showLogoPreview(logoUrl);
    $("logoScaleValue").textContent = $("logoScale").value + "%";

    settingsData = { ...(settingsData || {}), ...payload };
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
  $("mediaFile").value = "";
  $("coverPreview").innerHTML = "";
  $("pdfFiles").value = "";
  renderPdfList([]);
  $("mediaProgress").classList.add("hidden");
  $("coverProgress").classList.add("hidden");
  $("pdfProgress").classList.add("hidden");

  status("mediaUploadStatus", "");
  status("coverUploadStatus", "");
  status("pdfUploadStatus", "");
}

$("resetButton").addEventListener("click", resetForm);
$("clearPrimaryMedia")?.addEventListener("click", () => {
  $("mediaUrl").value = "";
  status("mediaUploadStatus", "Primary media URL cleared. Save the project to apply the change.");
});

// Save project and upload selected files
$("projectForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!supabase) return;

  const saveButton = $("saveButton");
  saveButton.disabled = true;

  try {
    let mediaUrl = $("mediaUrl").value.trim();
    let coverUrl = $("coverUrl").value.trim();

    const mediaFiles = Array.from($("mediaFile").files || []);
    const coverFile = $("coverFile").files[0];
    const pdfFiles = Array.from($("pdfFiles").files || []);
    let pdfUrls = [];
    try { pdfUrls = JSON.parse($("pdfUrls").value || "[]"); } catch { pdfUrls = []; }

    const existingMedia = new Set(pdfUrls.map(decodeProjectMediaEntry).filter(Boolean).map(item => item.url));
    if (mediaUrl) existingMedia.add(mediaUrl);
    if (existingMedia.size + mediaFiles.length > 10) {
      throw new Error("A project can contain up to 10 images and videos in total.");
    }
    for (const mediaFile of mediaFiles) {
      if (!mediaFile.type.startsWith("image/") && !mediaFile.type.startsWith("video/")) {
        throw new Error("Choose image or video files only.");
      }
    }

    // Upload a mixed image/video gallery. The first item remains the legacy primary media URL.
    for (let index = 0; index < mediaFiles.length; index++) {
      const mediaFile = mediaFiles[index];
      status("mediaUploadStatus", `Uploading media ${index + 1} of ${mediaFiles.length}…`);
      const uploadedUrl = await uploadFile(mediaFile, "mediaProgress", "mediaUploadStatus");
      if (!mediaUrl) {
        mediaUrl = uploadedUrl;
        $("mediaType").value = mediaFile.type.startsWith("image/") ? "image" : "video";
        $("mediaUrl").value = mediaUrl;
      }
      if (mediaUrl !== uploadedUrl) {
        const entry = encodeProjectMediaEntry(mediaFile.type.startsWith("image/") ? "image" : "video", uploadedUrl);
        if (!pdfUrls.includes(entry)) pdfUrls.push(entry);
      }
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

    for (const pdfFile of pdfFiles) {
      if (pdfFile.type !== "application/pdf" && !pdfFile.name.toLowerCase().endsWith(".pdf")) {
        throw new Error("Only PDF attachments are allowed.");
      }
      const uploadedPdf = await uploadFile(pdfFile, "pdfProgress", "pdfUploadStatus");
      if (uploadedPdf) pdfUrls.push(uploadedPdf);
    }

    const id = $("projectId").value;

    const payload = {
      title: $("title").value.trim(),
      title_ar: $("titleAr").value.trim(),
      category: $("category").value,
      media_type: $("mediaType").value,
      media_url: mediaUrl,
      cover_url: coverUrl,
      pdf_urls: pdfUrls,
      description: $("description").value.trim(),
      description_ar: $("descriptionAr").value.trim(),
      sort_order: Number($("sortOrder").value) || 0,
      published: $("published").checked
    };

    if (!payload.title) {
      throw new Error("Project title is required.");
    }

    if (!payload.media_url && !pdfUrls.some(isProjectMediaEntry)) {
      throw new Error("Upload at least one image or video, or enter a media URL.");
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
  $("mediaFile").value = "";
  $("mediaPreview").innerHTML = "";
  $("coverUrl").value = project.cover_url || "";
  renderPdfList(project.pdf_urls || []);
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


// Workspace navigation
document.querySelectorAll("[data-page-target]").forEach(button => button.addEventListener("click", () => {
  const target = button.dataset.pageTarget;
  document.querySelectorAll(".admin-nav[data-page-target]").forEach(item => item.classList.toggle("active", item.dataset.pageTarget === target));
  document.querySelectorAll("[data-admin-page]").forEach(page => page.classList.toggle("active", page.dataset.adminPage === target));
  if (target === "clients") { loadClientRequests(); loadCrmLeads(); loadClientDirectory(); }
  if (target === "reviews") { loadProjectCommentsAdmin(); }
}));
$("sidebarLogout")?.addEventListener("click", () => $("logoutButton")?.click());

// Preserve existing website copy in editable fields when no override has been saved yet.


function readBackgroundSettings(){return {type:$("backgroundType").value,layout:$("backgroundLayout").value==="framed"?"framed":"fullscreen",url:backgroundDraftUrl || $("backgroundUrl").value.trim(),overlay:Number($("backgroundOverlay").value)||0,blur:Number($("backgroundBlur").value)||0};}
function previewBackground(bg={}){const host=$("backgroundPreview");if(!host)return;host.innerHTML="<span>Background preview</span>";host.dataset.layout=bg.layout==="framed"?"framed":"fullscreen";const url=bg.url||"";const darkness=Math.min(90,Math.max(0,Number(bg.overlay??$("backgroundOverlay")?.value??55)))/100;const blur=Math.min(24,Math.max(0,Number(bg.blur??$("backgroundBlur")?.value??0)));if(!url)return;const media=bg.type==="video"?document.createElement("video"):document.createElement("img");media.src=url;if(bg.type==="video"){media.autoplay=true;media.muted=true;media.loop=true;media.playsInline=true;}media.style.filter="blur("+blur+"px)";host.prepend(media);const overlay=document.createElement("div");overlay.className="background-preview-overlay";overlay.style.background="rgba(0,0,0,"+darkness+")";host.appendChild(overlay);}
const refreshHeroBackgroundPreview=()=>previewBackground({type:$("backgroundType").value,layout:$("backgroundLayout").value,url:$("backgroundUrl").value,overlay:$("backgroundOverlay").value,blur:$("backgroundBlur").value});
function updateProjectDisplayPreview(){
  const view=$("projectViewMode")?.value||"coverflow",effect=$("projectMotionStyle")?.value||"cinematic";
  const preview=$("projectDisplayPreview");
  if(preview){preview.dataset.view=view;preview.dataset.effect=effect;preview.style.setProperty("--preview-center-scale",(Number($("projectCenterScale")?.value||107)/100));preview.style.setProperty("--preview-side-opacity",String(Number($("projectSideOpacity")?.value||66)/100));}
  if($("projectCenterScaleValue"))$("projectCenterScaleValue").textContent=($("projectCenterScale")?.value||107)+"%";
  if($("projectSideOpacityValue"))$("projectSideOpacityValue").textContent=($("projectSideOpacity")?.value||66)+"%";
}
["projectViewMode","projectMotionStyle","projectCenterScale","projectSideOpacity"].forEach(id=>{ $(id)?.addEventListener("input",updateProjectDisplayPreview); $(id)?.addEventListener("change",updateProjectDisplayPreview); });
$("saveProjectDisplayButton")?.addEventListener("click",async()=>{
  const button=$("saveProjectDisplayButton");button.disabled=true;
  try{
    const {data,error}=await supabase.from("site_settings").select("site_content").eq("id",1).maybeSingle();if(error)throw error;
    const current=data?.site_content||{};
    const project_display={
      view:["coverflow","slider","filmstrip","grid"].includes($("projectViewMode").value)?$("projectViewMode").value:"coverflow",
      effect:["cinematic","soft","flat"].includes($("projectMotionStyle").value)?$("projectMotionStyle").value:"cinematic",
      centerScale:Math.min(120,Math.max(100,Number($("projectCenterScale").value)||107)),
      sideOpacity:Math.min(100,Math.max(15,Number($("projectSideOpacity").value)||66))
    };
    const next={...current,project_display};
    const {error:saveError}=await supabase.from("site_settings").upsert({id:1,site_content:next},{onConflict:"id"});if(saveError)throw saveError;
    settingsData={...(settingsData||{}),site_content:next};
    status("projectDisplayStatus","Gallery display settings saved. Refresh the public website to see the change.");
  }catch(error){status("projectDisplayStatus",error.message||"Could not save gallery display settings.",true);}
  finally{button.disabled=false;}
});
$("backgroundUrl")?.addEventListener("input",refreshHeroBackgroundPreview);
$("backgroundType")?.addEventListener("change",refreshHeroBackgroundPreview);
$("backgroundLayout")?.addEventListener("change",refreshHeroBackgroundPreview);
$("backgroundOverlay")?.addEventListener("input",()=>{$("backgroundOverlayValue").textContent=$("backgroundOverlay").value+"%";refreshHeroBackgroundPreview();});
$("backgroundBlur")?.addEventListener("input",()=>{$("backgroundBlurValue").textContent=$("backgroundBlur").value+"px";refreshHeroBackgroundPreview();});
$("backgroundFile")?.addEventListener("change",()=>{const f=$("backgroundFile").files[0];if(!f)return;const u=URL.createObjectURL(f);$("backgroundType").value=f.type.startsWith("video/")?"video":"image";refreshHeroBackgroundPreview();previewBackground({type:$("backgroundType").value,layout:$("backgroundLayout").value,url:u,overlay:$("backgroundOverlay").value,blur:$("backgroundBlur").value});});
["brandDarkText","brandButtonText","brandLink","brandBorder","brandAccent","brandAccentLight","brandBackground","brandText","brandHeading","brandMuted","brandGradientStart","brandGradientEnd"].forEach(id => $(id)?.addEventListener("input", previewBrandColors));
document.querySelectorAll('input[name="siteTheme"]').forEach(input => input.addEventListener("change",updateThemePreview));
["typeHeading","typeBody","typeSmall","typeWeight","typeHeadingFont","typeBodyFont"].forEach(id => $(id)?.addEventListener("input",updateThemePreview));
$("brandColorMode")?.addEventListener("change",previewBrandColors);
$("brandGradientAngle")?.addEventListener("input",()=>{ $("brandGradientAngleValue").textContent=$("brandGradientAngle").value+"°"; previewBrandColors(); });
$("logoScale")?.addEventListener("input", () => { $("logoScaleValue").textContent = $("logoScale").value + "%"; });
$("resetBrandButton")?.addEventListener("click", () => setBrandFormValues(DEFAULT_BRAND_COLORS));
$("saveBrandButton")?.addEventListener("click", async () => {
  const button = $("saveBrandButton"); button.disabled = true;
  try {
    const next = { ...(settingsData?.site_content || {}), brand: { ...(settingsData?.site_content?.brand || {}), ...readThemeSettings(), colors: readBrandColors(), logoScale: Number($("logoScale")?.value) || 150 } };
    const { error } = await supabase.from("site_settings").upsert({id:1,site_content:next},{onConflict:"id"});
    if (error) throw error;
    settingsData = {...(settingsData || {}),site_content:next};
    status("brandStatus","Brand colors saved successfully.");
  } catch (error) { status("brandStatus",error.message || "Could not save brand colors.",true); }
  finally { button.disabled = false; }
});
$("backgroundForm")?.addEventListener("submit",async e=>{e.preventDefault();try{let url=$("backgroundUrl").value.trim();const f=$("backgroundFile").files[0];if(f){url=await uploadFile(f,"backgroundProgress","backgroundStatus");$("backgroundUrl").value=url;}const bg={type:$("backgroundType").value,layout:$("backgroundLayout").value==="framed"?"framed":"fullscreen",url,overlay:Number($("backgroundOverlay").value)||0,blur:Number($("backgroundBlur").value)||0};const next={...(settingsData?.site_content||{}),...readCustomTextFields(),background:bg,partners,brand:{...(settingsData?.site_content?.brand||{}),...readThemeSettings(),colors:readBrandColors(),logoScale:Number($("logoScale")?.value)||150}};const {error}=await supabase.from("site_settings").upsert({id:1,site_content:next},{onConflict:"id"});if(error)throw error;settingsData={...(settingsData||{}),site_content:next};backgroundDraftUrl=url;status("backgroundStatus","Background settings saved.");}catch(err){status("backgroundStatus",err.message,true);}});
$("backgroundReset")?.addEventListener("click",async()=>{ $("backgroundType").value="none";$("backgroundUrl").value="";$("backgroundFile").value="";backgroundDraftUrl="";previewBackground({});$("backgroundForm").requestSubmit();});
function readPartnersFromForm(){return partners;}
function renderPartners(items=[]){partners=Array.isArray(items)?items:[];const host=$("partnerList");if(!host)return;host.innerHTML=partners.length?partners.map((p,i)=>'<div class="partner-card">'+(p.logo?'<img src="'+safe(p.logo)+'" alt="">':'<div class="partner-card img">◇</div>')+'<div class="partner-copy"><strong>'+safe(p.name)+'</strong><small>'+(p.visible?"Visible":"Hidden")+' · Order '+Number(p.order||0)+'</small></div><div class="admin-actions"><button class="admin-button secondary" type="button" data-partner-edit="'+i+'">Edit</button><button class="admin-button danger" type="button" data-partner-delete="'+i+'">Delete</button></div></div>').join(""):'<p class="hint">No companies added yet.</p>';host.querySelectorAll("[data-partner-edit]").forEach(b=>b.onclick=()=>{const p=partners[Number(b.dataset.partnerEdit)];$("partnerId").value=b.dataset.partnerEdit;$("partnerName").value=p.name;$("partnerOrder").value=p.order||0;$("partnerLogoUrl").value=p.logo||"";$("partnerVisible").checked=p.visible!==false;});host.querySelectorAll("[data-partner-delete]").forEach(b=>b.onclick=()=>{partners.splice(Number(b.dataset.partnerDelete),1);savePartners();});}
async function savePartners(){const next={...(settingsData?.site_content||{}),...readCustomTextFields(),background:settingsData?.site_content?.background||{},partners};const {error}=await supabase.from("site_settings").upsert({id:1,site_content:next},{onConflict:"id"});if(error){status("partnerStatus",error.message,true);return;}settingsData={...(settingsData||{}),site_content:next};renderPartners(partners);status("partnerStatus","Company list saved.");}
$("partnerLogoFile")?.addEventListener("change",()=>{const f=$("partnerLogoFile").files[0];if(!f)return;const u=URL.createObjectURL(f);$("partnerLogoPreview").innerHTML='<img class="settings-logo-preview" src="'+u+'" alt="Logo preview">';});
$("partnerForm")?.addEventListener("submit",async e=>{e.preventDefault();try{let logo=$("partnerLogoUrl").value.trim();const f=$("partnerLogoFile").files[0];if(f)logo=await uploadFile(f,"partnerLogoProgress","partnerLogoStatus");const item={name:$("partnerName").value.trim(),logo,order:Number($("partnerOrder").value)||0,visible:$("partnerVisible").checked};const idx=$("partnerId").value;if(idx==="")partners.push(item);else partners[Number(idx)]=item;partners.sort((a,b)=>(a.order||0)-(b.order||0));await savePartners();$("partnerForm").reset();$("partnerId").value="";$("partnerOrder").value="0";}catch(err){status("partnerStatus",err.message,true);}});
$("partnerReset")?.addEventListener("click",()=>{$("partnerForm").reset();$("partnerId").value="";$("partnerOrder").value="0";$("partnerLogoPreview").innerHTML="";});


/* Team members and client reviews are stored in the existing site_content JSONB. */
let teamMembers = [];
let clientReviews = [];

function renderTeamMembers(items = []) {
  teamMembers = Array.isArray(items) ? items : [];
  const host = $("teamList");
  if (!host) return;
  host.innerHTML = teamMembers.length ? teamMembers.map((p,i) =>
    '<div class="admin-row"><div class="team-admin-person">'+
    (p.photo ? '<img src="'+safe(p.photo)+'" alt="">' : '')+
    '<div><strong>'+safe(p.name_en || p.name_ar || "Team member")+'</strong><small>'+safe(p.role_en || p.role_ar || "")+' · '+(p.visible===false?"Hidden":"Visible")+'</small></div></div>'+
    '<div class="admin-actions"><button class="admin-button secondary" type="button" data-team-edit="'+i+'">Edit</button><button class="admin-button danger" type="button" data-team-delete="'+i+'">Delete</button></div></div>'
  ).join("") : '<p class="hint">No team members added yet.</p>';
  host.querySelectorAll("[data-team-edit]").forEach(button => button.onclick = () => {
    const p = teamMembers[Number(button.dataset.teamEdit)];
    $("teamId").value = button.dataset.teamEdit;
    $("teamNameEn").value = p.name_en || "";
    $("teamNameAr").value = p.name_ar || "";
    $("teamRoleEn").value = p.role_en || "";
    $("teamRoleAr").value = p.role_ar || "";
    $("teamBioEn").value = p.bio_en || "";
    $("teamBioAr").value = p.bio_ar || "";
    $("teamOrder").value = p.order || 0;
    $("teamVisible").checked = p.visible !== false;
    $("teamPhotoUrl").value = p.photo || "";
    $("teamPhotoPreview").innerHTML = p.photo ? '<img class="settings-logo-preview" src="'+safe(p.photo)+'" alt="Photo preview">' : "";
  });
  host.querySelectorAll("[data-team-delete]").forEach(button => button.onclick = async () => {
    if (!confirm("Delete this team member?")) return;
    teamMembers.splice(Number(button.dataset.teamDelete),1);
    await saveTeamMembers();
  });
}

async function saveTeamMembers() {
  const next = {...(settingsData?.site_content || {}), ...readCustomTextFields(), background:settingsData?.site_content?.background || {}, partners:settingsData?.site_content?.partners || [], team:teamMembers};
  const {error} = await supabase.from("site_settings").upsert({id:1,site_content:next},{onConflict:"id"});
  if (error) { status("teamStatus",error.message,true); return false; }
  settingsData = {...(settingsData || {}),site_content:next};
  renderTeamMembers(teamMembers);
  status("teamStatus","Team members saved.");
  return true;
}

$("teamPhotoFile")?.addEventListener("change", () => {
  const file = $("teamPhotoFile").files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) { status("teamPhotoStatus","Please select an image file.",true); $("teamPhotoFile").value=""; return; }
  $("teamPhotoPreview").innerHTML = '<img class="settings-logo-preview" src="'+URL.createObjectURL(file)+'" alt="Photo preview">';
});

$("teamForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  try {
    let photo = $("teamPhotoUrl").value.trim();
    const file = $("teamPhotoFile").files[0];
    if (file) photo = await uploadFile(file,"teamPhotoProgress","teamPhotoStatus");
    const item = {
      name_en:$("teamNameEn").value.trim(), name_ar:$("teamNameAr").value.trim(),
      role_en:$("teamRoleEn").value.trim(), role_ar:$("teamRoleAr").value.trim(),
      bio_en:$("teamBioEn").value.trim(), bio_ar:$("teamBioAr").value.trim(),
      photo, order:Number($("teamOrder").value)||0, visible:$("teamVisible").checked
    };
    const index = $("teamId").value;
    if (index === "") teamMembers.push(item); else teamMembers[Number(index)] = item;
    teamMembers.sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));
    if (await saveTeamMembers()) $("teamReset").click();
  } catch (error) { status("teamStatus",error.message,true); }
});

$("teamReset")?.addEventListener("click", () => {
  $("teamForm").reset(); $("teamId").value=""; $("teamOrder").value="0"; $("teamPhotoUrl").value="";
  $("teamPhotoPreview").innerHTML=""; $("teamPhotoFile").value="";
});

function renderClientReviews(items = []) {
  clientReviews = Array.isArray(items) ? items : [];
  const host = $("reviewList");
  if (!host) return;
  host.innerHTML = clientReviews.length ? clientReviews.map((p,i) =>
    '<div class="admin-row"><div><strong>'+safe(p.name || "Client")+'</strong><small>'+Number(p.rating||5)+'/5 stars · '+(p.visible===false?"Hidden":"Visible")+' · '+safe(p.company||"")+'</small><p class="hint">'+safe(p.text_en || p.text_ar || "")+'</p></div><div class="admin-actions"><button class="admin-button secondary" type="button" data-review-edit="'+i+'">Edit</button><button class="admin-button danger" type="button" data-review-delete="'+i+'">Delete</button></div></div>'
  ).join("") : '<p class="hint">No client reviews added yet.</p>';
  host.querySelectorAll("[data-review-edit]").forEach(button => button.onclick = () => {
    const p = clientReviews[Number(button.dataset.reviewEdit)];
    $("reviewId").value = button.dataset.reviewEdit; $("reviewName").value = p.name || "";
    $("reviewCompany").value = p.company || ""; $("reviewRating").value = String(p.rating || 5);
    $("reviewOrder").value = p.order || 0; $("reviewTextEn").value = p.text_en || "";
    $("reviewTextAr").value = p.text_ar || ""; $("reviewVisible").checked = p.visible !== false;
  });
  host.querySelectorAll("[data-review-delete]").forEach(button => button.onclick = async () => {
    if (!confirm("Delete this client review?")) return;
    clientReviews.splice(Number(button.dataset.reviewDelete),1);
    await saveClientReviews();
  });
}

async function saveClientReviews() {
  const next = {...(settingsData?.site_content || {}), ...readCustomTextFields(), background:settingsData?.site_content?.background || {}, partners:settingsData?.site_content?.partners || [], team:settingsData?.site_content?.team || teamMembers, reviews:clientReviews};
  const {error} = await supabase.from("site_settings").upsert({id:1,site_content:next},{onConflict:"id"});
  if (error) { status("reviewStatus",error.message,true); return false; }
  settingsData = {...(settingsData || {}),site_content:next};
  renderClientReviews(clientReviews);
  status("reviewStatus","Client reviews saved.");
  return true;
}

$("reviewForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  const item = {
    name:$("reviewName").value.trim(), company:$("reviewCompany").value.trim(),
    rating:Math.min(5,Math.max(1,Number($("reviewRating").value)||5)),
    order:Number($("reviewOrder").value)||0, text_en:$("reviewTextEn").value.trim(),
    text_ar:$("reviewTextAr").value.trim(), visible:$("reviewVisible").checked
  };
  const index = $("reviewId").value;
  if (index === "") clientReviews.push(item); else clientReviews[Number(index)] = item;
  clientReviews.sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));
  if (await saveClientReviews()) $("reviewReset").click();
});

$("reviewReset")?.addEventListener("click", () => {
  $("reviewForm").reset(); $("reviewId").value=""; $("reviewOrder").value="0"; $("reviewRating").value="5";
});


/* Public project comments moderation. Guest identity is assigned server-side as "زائر". */
async function loadProjectCommentsAdmin(){
 const host=$("projectCommentsAdminList");if(!host||!supabase)return;
 host.textContent="Loading project comments…";
 try{
  const {data,error}=await supabase.from("project_comments").select("id,project_id,author_name,body,status,created_at").order("created_at",{ascending:false}).limit(250);
  if(error)throw error;
  const rows=data||[];
  host.innerHTML=rows.length?rows.map(c=>'<article class="admin-row"><div><strong>'+safe(c.author_name||"زائر")+'</strong><small>Project: '+safe(c.project_id)+' · '+safe(c.status)+' · '+new Date(c.created_at).toLocaleString()+'</small><p class="hint">'+safe(c.body)+'</p></div><div class="admin-actions">'+(c.status!=="approved"?'<button class="admin-button secondary" type="button" data-comment-approve="'+c.id+'">Approve</button>':'<span class="hint">Published</span>')+'<button class="admin-button danger" type="button" data-comment-delete="'+c.id+'">Delete</button></div></article>').join(""):'<p class="hint">No project comments yet.</p>';
  host.querySelectorAll("[data-comment-approve]").forEach(button=>button.addEventListener("click",async()=>{
   button.disabled=true;
   const {error}=await supabase.from("project_comments").update({status:"approved"}).eq("id",button.dataset.commentApprove);
   if(error){status("projectCommentsStatus",error.message,true);button.disabled=false;return;}
   await loadProjectCommentsAdmin();status("projectCommentsStatus","Comment published.");
  }));
  host.querySelectorAll("[data-comment-delete]").forEach(button=>button.addEventListener("click",async()=>{
   if(!confirm("Delete this project comment permanently?"))return;
   button.disabled=true;
   const {error}=await supabase.from("project_comments").delete().eq("id",button.dataset.commentDelete);
   if(error){status("projectCommentsStatus",error.message,true);button.disabled=false;return;}
   await loadProjectCommentsAdmin();status("projectCommentsStatus","Comment deleted.");
  }));
  status("projectCommentsStatus",rows.length+" comments · pending comments can be approved before publication.");
 }catch(error){
  host.textContent=error.message||"Could not load comments. Run project-comments-migration.sql in Supabase first.";
  status("projectCommentsStatus",error.message||"Comments are unavailable.",true);
 }
}
$("refreshProjectComments")?.addEventListener("click",loadProjectCommentsAdmin);

async function loadMediaLibrary(){
 const host=$("mediaLibraryList");if(!host||!supabase)return;
 host.textContent="Loading media…";
 try{
  const {data:{session}}=await supabase.auth.getSession();
  if(!session){host.textContent="Sign in to view media.";return;}
  const {data:files,error}=await supabase.storage.from(MEDIA_BUCKET).list(session.user.id,{limit:100,sortBy:{column:"created_at",order:"desc"}});
  if(error)throw error;
  const items=(files||[]).filter(f=>f.name&&f.id);
  if(!items.length){host.innerHTML='<p class="hint">No uploaded files found yet. Upload media from a project or the design page.</p>';return;}
  host.innerHTML=items.map((file,index)=>{
   const path=session.user.id+"/"+file.name;
   const url=supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
   const kind=(file.metadata?.mimetype||"").split("/")[0]||"file";
   return '<div class="admin-row"><div><strong>'+safe(file.name)+'</strong><small>'+safe(kind.toUpperCase())+' · '+(file.metadata?.size?Math.round(file.metadata.size/1024/1024*10)/10+" MB":"Stored media")+'</small></div><div class="admin-actions"><a class="admin-button secondary" href="'+safe(url)+'" target="_blank" rel="noopener">Open file</a><button class="admin-button danger" type="button" data-media-delete="'+index+'">Delete</button></div></div>';
  }).join("");
  host.querySelectorAll("[data-media-delete]").forEach(button=>{
   button.addEventListener("click",async()=>{
    const file=items[Number(button.dataset.mediaDelete)];
    if(!file)return;
    if(!confirm('Delete "'+file.name+'" permanently? This cannot be undone.'))return;
    button.disabled=true;
    button.textContent="Deleting…";
    try{
     const {error:deleteError}=await supabase.storage.from(MEDIA_BUCKET).remove([session.user.id+"/"+file.name]);
     if(deleteError)throw deleteError;
     status("mediaLibraryStatus","File deleted successfully.");
     await loadMediaLibrary();
    }catch(deleteError){
     button.disabled=false;
     button.textContent="Delete";
     status("mediaLibraryStatus",deleteError.message||"Could not delete this file.",true);
    }
   });
  });
 }catch(error){host.textContent=error.message||"Could not load media.";}
}
$("refreshMediaLibrary")?.addEventListener("click",loadMediaLibrary);

/* Private CRM pipeline. All records are protected by the crm_leads admin-only RLS policies. */
let crmLeads=[];
const CRM_STAGES={new:"New enquiry",contacted:"Contacted",qualified:"Qualified",proposal:"Proposal sent",won:"Won",lost:"Lost"};
function resetCrmForm(){ $("crmLeadForm")?.reset(); $("crmLeadId").value=""; $("crmFormHeading").textContent="Add a new enquiry"; $("crmSaveButton").textContent="Save client enquiry"; }
function renderCrmMetrics(){
 const open=crmLeads.filter(x=>!["won","lost"].includes(x.stage)).length;
 const won=crmLeads.filter(x=>x.stage==="won").reduce((n,x)=>n+Number(x.deal_value||0),0);
 $("crmMetrics").innerHTML='<div class="admin-stat"><strong>'+crmLeads.length+'</strong><span>All leads</span></div><div class="admin-stat"><strong>'+open+'</strong><span>Open opportunities</span></div><div class="admin-stat"><strong>'+won.toLocaleString(undefined,{maximumFractionDigits:2})+'</strong><span>Won value (AED)</span></div>';
}
function renderCrmLeads(){
 const host=$("crmLeadsList");if(!host)return;
 const q=($("crmSearch")?.value||"").trim().toLowerCase();
 const rows=crmLeads.filter(c=>[c.full_name,c.email,c.phone,c.company,c.service,c.source].some(v=>String(v||"").toLowerCase().includes(q)));
 host.innerHTML=rows.length?rows.map(c=>'<article class="crm-lead"><div class="crm-lead-head"><div><strong>'+safe(c.full_name)+'</strong><div class="crm-lead-meta"><span>'+safe(c.company||"Individual")+'</span><span>'+safe(c.email||"No email")+'</span><span>'+safe(c.phone||"No phone")+'</span></div></div><span class="crm-stage">'+safe(CRM_STAGES[c.stage]||c.stage)+'</span></div><div class="crm-lead-meta"><span>Service: '+safe(c.service||"Not specified")+'</span><span>Source: '+safe(c.source||"Other")+'</span><span>Deal: AED '+Number(c.deal_value||0).toLocaleString()+'</span><span>Follow-up: '+safe(c.next_follow_up||"Not set")+'</span></div>'+(c.notes?'<div class="crm-lead-notes">'+safe(c.notes)+'</div>':'')+'<div class="crm-lead-meta"><span>'+(c.marketing_consent?'✓ Marketing consent recorded':'No marketing consent')+'</span><span>Added '+new Date(c.created_at).toLocaleDateString()+'</span></div><div class="crm-lead-actions"><button class="admin-button secondary" type="button" data-crm-edit="'+c.id+'">Edit</button><button class="admin-button danger" type="button" data-crm-delete="'+c.id+'">Delete</button>'+(c.phone?'<a class="admin-button secondary" href="https://wa.me/'+encodeURIComponent(c.phone.replace(/[^0-9]/g,""))+'" target="_blank" rel="noopener">WhatsApp</a>':'')+'</div></article>').join(""):'<p class="hint">No matching enquiries yet. Add the first lead using the form above.</p>';
 host.querySelectorAll("[data-crm-edit]").forEach(b=>b.addEventListener("click",()=>{const c=crmLeads.find(x=>x.id===b.dataset.crmEdit);if(!c)return;$("crmLeadId").value=c.id;$("crmName").value=c.full_name||"";$("crmEmail").value=c.email||"";$("crmPhone").value=c.phone||"";$("crmCompany").value=c.company||"";$("crmService").value=c.service||"";$("crmSource").value=c.source||"Other";$("crmStage").value=c.stage||"new";$("crmValue").value=c.deal_value??"";$("crmFollowUp").value=c.next_follow_up||"";$("crmNotes").value=c.notes||"";$("crmConsent").checked=c.marketing_consent===true;$("crmFormHeading").textContent="Edit client enquiry";$("crmSaveButton").textContent="Update enquiry";$("crmLeadForm").scrollIntoView({behavior:"smooth",block:"start"});}));
 host.querySelectorAll("[data-crm-delete]").forEach(b=>b.addEventListener("click",async()=>{if(!confirm("Delete this CRM record permanently?"))return;const {error}=await supabase.from("crm_leads").delete().eq("id",b.dataset.crmDelete);if(error){status("crmStatus",error.message,true);return;}await loadCrmLeads();status("crmStatus","CRM record deleted.");}));
}
async function loadCrmLeads(){
 const host=$("crmLeadsList");if(!host||!supabase)return;host.textContent="Loading CRM…";
 try{const {data,error}=await supabase.from("crm_leads").select("*").order("created_at",{ascending:false});if(error)throw error;crmLeads=data||[];renderCrmMetrics();renderCrmLeads();status("crmStatus",crmLeads.length+" enquiries in your private pipeline.");}
 catch(error){host.textContent=error.message||"Could not load CRM. Run crm-migration.sql in Supabase first.";status("crmStatus",error.message||"CRM unavailable.",true);}
}
$("crmLeadForm")?.addEventListener("submit",async e=>{e.preventDefault();const button=$("crmSaveButton");button.disabled=true;const payload={full_name:$("crmName").value.trim(),email:$("crmEmail").value.trim()||null,phone:$("crmPhone").value.trim()||null,company:$("crmCompany").value.trim()||null,service:$("crmService").value||null,source:$("crmSource").value,stage:$("crmStage").value,deal_value:Number($("crmValue").value)||0,next_follow_up:$("crmFollowUp").value||null,notes:$("crmNotes").value.trim()||null,marketing_consent:$("crmConsent").checked};try{const id=$("crmLeadId").value;const result=id?await supabase.from("crm_leads").update(payload).eq("id",id):await supabase.from("crm_leads").insert(payload);if(result.error)throw result.error;resetCrmForm();await loadCrmLeads();status("crmStatus",id?"Enquiry updated successfully.":"New enquiry saved successfully.");}catch(error){status("crmStatus",error.message||"Could not save enquiry.",true);}finally{button.disabled=false;}});
$("crmResetButton")?.addEventListener("click",resetCrmForm);
$("crmSearch")?.addEventListener("input",renderCrmLeads);

/* Private client directory. RLS restricts this data to the account owner/admin. */
const clientRequestStatusLabels = {
 en:{new:"New",reviewing:"Under review",in_progress:"In progress",completed:"Completed",cancelled:"Cancelled"},
 ar:{new:"جديد",reviewing:"قيد المراجعة",in_progress:"قيد التنفيذ",completed:"مكتمل",cancelled:"ملغي"}
};
function clientRequestStatusLabel(value){return clientRequestStatusLabels[adminLanguage]?.[value]||clientRequestStatusLabels.en[value]||value||"—";}
function renderAdminClientRequests(requests,profiles=[]){
 const host=$("clientRequestsList");if(!host)return;const pm=new Map(profiles.map(v=>[v.user_id,v]));
 if(!requests.length){host.innerHTML='<p class="hint">No project requests yet.</p>';return;}
 host.innerHTML=requests.map(item=>{const profile=pm.get(item.user_id)||{},st=item.status||"new",opts=["new","reviewing","in_progress","completed","cancelled"].map(v=>'<option value="'+v+'" '+(st===v?"selected":"")+'>'+clientRequestStatusLabel(v)+'</option>').join(""),files=Array.isArray(item.delivery_files)?item.delivery_files:[],links=Array.isArray(item.delivery_links)?item.delivery_links:[];
 return '<article class="client-request-admin-card" data-request-id="'+safe(item.id)+'"><strong>'+safe(item.title)+'</strong><p>'+safe(profile.full_name||"Client")+' · '+safe(profile.phone||"")+'</p><p>'+safe(item.details||"")+'</p><label>Note to client<textarea data-request-note rows="2">'+safe(item.admin_note||"")+'</textarea></label><button class="admin-button secondary" data-request-note-save="'+safe(item.id)+'" type="button">Save note</button><span data-request-note-state></span><section class="client-request-delivery"><h3>Project delivery</h3><label>Message<textarea data-delivery-message rows="2">'+safe(item.delivery_message||"")+'</textarea></label><label>Attach any file type<input type="file" data-delivery-files multiple></label><label>External links, one https URL per line<textarea data-delivery-links rows="2">'+safe(links.join("\n"))+'</textarea></label><p class="hint">'+files.map(v=>safe(v.name)).join(" · ")+'</p><button class="admin-button" type="button" data-request-deliver="'+safe(item.id)+'">Save & deliver project</button><span data-delivery-state></span></section><label>Status <select data-request-status="'+safe(item.id)+'">'+opts+'</select></label></article>';
 }).join("");
}
async function loadClientRequests(){
 const host=$("clientRequestsList");if(!host||!supabase)return;
 host.textContent=adminLanguage==="ar"?"جارٍ تحميل طلبات العملاء…":"Loading client requests…";
 status("clientRequestsStatus","");
 try{
  const {data:requests,error}=await supabase.from("client_requests").select("id,user_id,title,service,details,budget,status,admin_note,delivery_message,delivery_files,delivery_links,created_at,updated_at").order("created_at",{ascending:false});
  if(error)throw error;
  const userIds=[...new Set((requests||[]).map(item=>item.user_id).filter(Boolean))];
  let profiles=[];
  if(userIds.length){
   const {data,error:profileError}=await supabase.from("client_profiles").select("user_id,full_name,phone,company").in("user_id",userIds);
   if(profileError)throw profileError;profiles=data||[];
  }
  renderAdminClientRequests(requests||[],profiles);
  status("clientRequestsStatus",(requests||[]).length+(adminLanguage==="ar"?" طلب محفوظ":" saved requests."));
 }catch(error){
  host.innerHTML='<p class="hint">'+safe(error.message||"Could not load client requests.")+'</p>';
  status("clientRequestsStatus",error.message||"Could not load client requests.",true);
 }
}
$("clientRequestsList")?.addEventListener("click",async e=>{
 const d=e.target.closest("[data-request-deliver]");
 if(d){const id=d.dataset.requestDeliver,c=d.closest("[data-request-id]"),state=c.querySelector("[data-delivery-state]"),files=Array.from(c.querySelector("[data-delivery-files]").files||[]),message=c.querySelector("[data-delivery-message]").value.trim(),links=c.querySelector("[data-delivery-links]").value.split(/\r?\n/).map(v=>v.trim()).filter(Boolean);
 if(links.some(v=>{try{return new URL(v).protocol!=="https:"}catch{return true}})){state.textContent="Links must be valid https URLs.";return}
 if(files.some(v=>v.size>52428800)){state.textContent="Maximum 50 MB per file.";return}
 d.disabled=true;state.textContent="Uploading…";
 try{const {data:old,error:re}=await supabase.from("client_requests").select("delivery_files,status").eq("id",id).single();if(re)throw re;const stored=Array.isArray(old.delivery_files)?old.delivery_files:[],added=[];
 for(const file of files){const path=id+"/"+crypto.randomUUID()+"-"+file.name.replace(/[\\/]/g,"_").slice(0,180),{error}=await supabase.storage.from("client-deliveries").upload(path,file,{upsert:false,contentType:file.type||"application/octet-stream"});if(error)throw error;added.push({path,name:file.name,mime:file.type||"application/octet-stream",size:file.size});}
 const {error}=await supabase.from("client_requests").update({delivery_message:message,delivery_files:[...stored,...added],delivery_links:links,status:"completed",updated_at:new Date().toISOString()}).eq("id",id);if(error)throw error;state.textContent="Delivered — status completed. Sending client emails…";try{if(old.status!=="completed")await sendRoyaAdminEmailNotification("completed",id);await sendRoyaAdminEmailNotification("delivered",id);state.textContent="Delivered — delivery email sent.";}catch(emailError){state.textContent="Project delivered, but email notification failed: "+emailError.message;}await loadClientRequests();
 }catch(err){state.textContent=err.message}finally{d.disabled=false}return;}
 const b=e.target.closest("[data-request-note-save]");if(!b)return;const c=b.closest("[data-request-id]"),field=c.querySelector("[data-request-note]"),state=c.querySelector("[data-request-note-state]");b.disabled=true;
 try{const {error}=await supabase.from("client_requests").update({admin_note:field.value.trim(),updated_at:new Date().toISOString()}).eq("id",b.dataset.requestNoteSave);if(error)throw error;state.textContent="Saved."}catch(err){state.textContent=err.message}finally{b.disabled=false}
});
$("clientRequestsList")?.addEventListener("change",async event=>{
 const select=event.target.closest("[data-request-status]");if(!select)return;
 const id=select.dataset.requestStatus,nextStatus=select.value,card=select.closest("[data-request-id]"),state=card?.querySelector("[data-request-save-state]");
 select.disabled=true;if(state)state.textContent=adminLanguage==="ar"?"جارٍ الحفظ…":"Saving…";
 try{
  const {error}=await supabase.from("client_requests").update({status:nextStatus,updated_at:new Date().toISOString()}).eq("id",id);
  if(error)throw error;
  if(nextStatus==="in_progress" || nextStatus==="completed") { try { await sendRoyaAdminEmailNotification(nextStatus==="in_progress"?"processing":"completed",id); } catch(emailError) { console.warn("RO'YA status email:",emailError.message); if(state)state.textContent="Status updated, but email failed: "+emailError.message; } }
  if(state && !state.textContent.includes("email failed"))state.textContent=adminLanguage==="ar"?"تم تحديث الحالة":"Status updated";
  await loadClientRequests();
 }catch(error){if(state)state.textContent=error.message||"Could not update status.";select.disabled=false;}
});
$("refreshClientRequests")?.addEventListener("click",loadClientRequests);
async function loadClientDirectory(){
 const host=$("clientsList");if(!host||!supabase)return;
 host.textContent="Loading client accounts…";status("clientsStatus","");
 try{
  const {data:{session}}=await supabase.auth.getSession();if(!session){host.textContent="Please sign in.";return;}
  const {data,error}=await supabase.from("client_profiles").select("user_id,full_name,phone,company,created_at").order("created_at",{ascending:false});
  if(error)throw error;
  window.magedClientDirectory=data||[];
  host.innerHTML=window.magedClientDirectory.length?window.magedClientDirectory.map(c=>'<article class="admin-row"><div><strong>'+safe(c.full_name||"Client")+'</strong><small>'+safe(c.phone||"No phone")+' · '+safe(c.company||"")+'</small><small>'+(c.marketing_consent?'✓ Marketing consent granted':'No marketing consent')+' · '+new Date(c.created_at).toLocaleDateString()+'</small></div>'+(c.location_lat!=null&&c.location_lng!=null?'<a class="admin-button secondary" target="_blank" rel="noopener" href="https://www.google.com/maps?q='+encodeURIComponent(c.location_lat+","+c.location_lng)+'">View shared location</a>':'')+'</article>').join(""):'<p class="hint">No client accounts yet.</p>';
  const allowed=window.magedClientDirectory.filter(c=>c.marketing_consent);
  status("clientsStatus",window.magedClientDirectory.length+" accounts · "+allowed.length+" opted in to marketing.");
 }catch(error){host.textContent=error.message||"Could not load clients.";status("clientsStatus",error.message||"Could not load clients.",true);}
}
$("refreshClients")?.addEventListener("click",()=>{loadClientRequests();loadCrmLeads();loadClientDirectory();});
$("exportClients")?.addEventListener("click",()=>{
 const rows=(window.magedClientDirectory||[]).filter(c=>c.marketing_consent);
 if(!rows.length){status("clientsStatus","No contacts have opted in to marketing.",true);return;}
 const quote=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
 const csv=["Name,Email,Phone,Marketing consent,Created at",...rows.map(c=>[c.full_name,c.email,c.phone,"yes",c.created_at].map(quote).join(","))].join("\r\n");
 const url=URL.createObjectURL(new Blob(["\\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download="maged-consented-contacts.csv";a.click();URL.revokeObjectURL(url);
});


// Dashboard language and privacy-first marketing guidance.
let adminLanguage = localStorage.getItem("maged-admin-language") === "ar" ? "ar" : "en";
const adminI18n = {
  en: {
    marketingEyebrow:"GROWTH & STRATEGY",marketingTitle:"Marketing insights",marketingIntro:"Practical ideas based on the content and client information currently available in MAGED.",refresh:"Refresh",
    privacyNote:"Important: visitor-level analytics and ad retargeting are not active yet. These recommendations do not represent measured visitor behaviour. Add analytics only with the required consent.",
    publishedProjects:"Published projects",clientAccounts:"Client accounts",marketingOptIns:"Marketing opt-ins",recommendedActions:"Recommended marketing actions",campaignIdeas:"Campaign ideas",
    campaignVideoTitle:"Showreel campaign",campaignVideoText:"Create a short vertical reel from your strongest video and motion projects, then link directly to the relevant work.",
    campaignSocialTitle:"Behind the scenes",campaignSocialText:"Publish a before/after edit, lighting setup or motion breakdown to demonstrate your process.",
    campaignLeadTitle:"Lead magnet",campaignLeadText:"Offer a short creative consultation or project brief template in exchange for a voluntary contact request.",
    campaignFollowTitle:"Follow-up",campaignFollowText:"Contact only people who explicitly requested a reply or agreed to marketing. Keep an easy unsubscribe option.",
    recPortfolioTitle:"Strengthen the portfolio",recPortfolioText:"Publish more real examples and concise case studies. Show the brief, your role and the result; never use placeholder work.",
    recCategoryTitle:"Build category-specific showcases",recCategoryText:"Create one focused showcase for each service you want to sell, then use a matching call-to-action on each showcase.",
    recConsentTitle:"Grow an opted-in audience",recConsentText:"Add a useful optional newsletter or project-updates signup. Keep marketing consent separate, clear and unchecked by default.",
    recCampaignTitle:"Nurture interested contacts",recCampaignText:"Send a helpful portfolio update or offer only to contacts who have explicitly opted in, and include an unsubscribe route.",
    recSocialTitle:"Turn social posts into portfolio visits",recSocialText:"Publish short reels and carousel breakdowns, each linking to one relevant project rather than only the homepage.",
    recSearchTitle:"Improve search visibility",recSearchText:"Give each project a descriptive title and summary, add useful image alt text, and share project pages with relevant keywords.",
    noProjects:"There are no published projects yet. Publish your strongest real work before spending on promotion.",
    noClientAccounts:"No client accounts have been created yet. Add a clear enquiry route and invite interested visitors to become clients.",
    recommendationsDisclaimer:"These are practical recommendations, not measured visitor insights. Visitor analytics will appear only after a consent-aware analytics feature is installed.",
    clientsTitle:"Clients",clientsIntro:"Only registered clients are shown here. Marketing consent is recorded separately and is never assumed.",exportContacts:"Export consented contacts CSV",navContent:"Website content",navProjects:"Projects",navPartners:"Collaborations",navTeam:"Team members",navReviews:"Client reviews",navDesign:"Background & design",navClients:"Clients",navMarketing:"Marketing insights",navMedia:"Media library",navLogout:"Sign out",
    loginTitle:"Admin sign in",loginNote:"This area is for the site owner only.",loginButton:"Sign in",viewSite:"← View website"
  },
  ar: {
    marketingEyebrow:"النمو والاستراتيجية",marketingTitle:"ذكاء التسويق",marketingIntro:"اقتراحات عملية مبنية على محتوى الموقع وبيانات العملاء المتاحة حالياً في MAGED.",refresh:"تحديث",
    privacyNote:"مهم: تحليلات سلوك الزوار وإعادة الاستهداف الإعلاني غير مفعّلة حالياً. الاقتراحات هنا ليست أرقاماً مقاسة لسلوك الزوار. سنضيف التحليلات بموافقة الزائر المطلوبة.",
    publishedProjects:"الأعمال المنشورة",clientAccounts:"حسابات العملاء",marketingOptIns:"الموافقون على التسويق",recommendedActions:"اقتراحات تسويقية ننصح بها",campaignIdeas:"أفكار للحملات",
    campaignVideoTitle:"حملة معرض الأعمال",campaignVideoText:"أنشئ مقطعاً رأسياً قصيراً من أقوى أعمال الفيديو والموشن، واربطه مباشرة بالمشروع المناسب في الموقع.",
    campaignSocialTitle:"ما وراء الكواليس",campaignSocialText:"انشر مقارنة قبل وبعد المونتاج، أو إعداد الإضاءة، أو شرحاً مختصراً لطريقة تنفيذ العمل.",
    campaignLeadTitle:"محتوى يجذب العملاء",campaignLeadText:"قدّم استشارة إبداعية قصيرة أو نموذجاً لكتابة موجز المشروع مقابل طلب تواصل اختياري من الزائر.",
    campaignFollowTitle:"المتابعة",campaignFollowText:"تواصل فقط مع من طلب الرد صراحةً أو وافق على التسويق، مع توفير طريقة سهلة لإلغاء الاشتراك.",
    recPortfolioTitle:"قوّي معرض الأعمال",recPortfolioText:"انشر أمثلة حقيقية ودراسات حالة مختصرة. وضّح المطلوب ودورك والنتيجة، وتجنب الأعمال الوهمية.",
    recCategoryTitle:"أنشئ معارض متخصصة لكل خدمة",recCategoryText:"جهّز معرضاً واضحاً لكل خدمة تريد بيعها، وضع دعوة مناسبة للتواصل داخل كل معرض.",
    recConsentTitle:"ابنِ جمهوراً وافق على التواصل",recConsentText:"أضف اشتراكاً اختيارياً مفيداً للأخبار أو تحديثات الأعمال، واجعل موافقة التسويق منفصلة وواضحة وغير محددة مسبقاً.",
    recCampaignTitle:"تابع المهتمين بطريقة صحيحة",recCampaignText:"أرسل تحديثات أو عروضاً مفيدة فقط لمن وافقوا صراحةً على التسويق، مع رابط لإلغاء الاشتراك.",
    recSocialTitle:"حوّل منشورات التواصل إلى زيارات للموقع",recSocialText:"انشر مقاطع قصيرة ومنشورات تشرح الأعمال، واربط كل منشور بمشروع محدد بدلاً من الصفحة الرئيسية فقط.",
    recSearchTitle:"حسّن ظهور الموقع في البحث",recSearchText:"اكتب عنواناً ووصفاً واضحين لكل مشروع، وأضف وصفاً مناسباً للصور، واستخدم كلمات يبحث عنها العملاء.",
    noProjects:"لا توجد أعمال منشورة حالياً. انشر أقوى أعمالك الحقيقية قبل إنفاق أي ميزانية على الترويج.",
    noClientAccounts:"لا توجد حسابات عملاء حتى الآن. وضّح طريقة طلب الخدمة وادعُ المهتمين لاستخدام «كن عميلاً».",
    recommendationsDisclaimer:"هذه اقتراحات عملية وليست تحليلات مقاسة لسلوك الزوار. لن تظهر إحصائيات الزوار إلا بعد تفعيل تحليلات تراعي الموافقة.",
    clientsTitle:"العملاء",clientsIntro:"تظهر هنا الحسابات المسجلة فقط. تتم إدارة موافقة التسويق بشكل منفصل ولا نفترض الموافقة أبداً.",exportContacts:"تصدير جهات الاتصال الموافقين على التسويق CSV",navContent:"محتوى الموقع",navProjects:"المشاريع",navPartners:"التعاونات",navTeam:"أعضاء الفريق",navReviews:"آراء العملاء",navDesign:"الخلفية والتصميم",navClients:"العملاء",navMarketing:"ذكاء التسويق",navMedia:"مكتبة الوسائط",navAccount:"إدارة الحساب",navLogout:"تسجيل الخروج",
    loginTitle:"دخول المسؤول",loginNote:"هذه المنطقة مخصصة لمالك الموقع فقط.",loginButton:"تسجيل الدخول",viewSite:"← عرض الموقع"
  }
};
function setAdminLanguage(lang) {
  adminLanguage = lang === "ar" ? "ar" : "en";
  localStorage.setItem("maged-admin-language", adminLanguage);
  document.documentElement.lang = adminLanguage;
  document.documentElement.dir = adminLanguage === "ar" ? "rtl" : "ltr";
  const wrap = document.querySelector(".admin-wrap");
  if (wrap) wrap.dir = adminLanguage === "ar" ? "rtl" : "ltr";
  const t = adminI18n[adminLanguage];
  const adminTextAr = {
    "Projects gallery & slideshow":"معرض المشاريع وعرض الشرائح",
    "Choose how projects appear to visitors. Switch layouts and slideshow motion without changing project content.":"اختَر كيف تظهر المشاريع للزوار، وغيّر شكل المعرض وحركة الشرائح دون تغيير محتوى المشاريع.",
    "Projects display layout":"طريقة عرض المشاريع",
    "Cinematic coverflow — center focus":"عرض سينمائي — تركيز على الوسط",
    "Large single-slide carousel":"سلايدر بشريحة كبيرة",
    "Horizontal filmstrip — equal cards":"شريط أفقي — بطاقات متساوية",
    "Responsive project grid":"شبكة مشاريع متجاوبة",
    "Slideshow visual effect":"تأثير حركة السلايدر",
    "Cinematic depth — fade, blur and perspective":"عمق سينمائي — شفافية وضبابية ومنظور",
    "Soft focus — gentle scale and fade":"تركيز ناعم — تكبير وشفافية خفيفة",
    "Clean — no depth or blur":"بسيط — دون عمق أو ضبابية",
    "Center project emphasis":"درجة إبراز المشروع الأوسط",
    "Side project visibility":"وضوح المشاريع الجانبية",
    "Preview changes here first. Save this setting to update the public gallery; the site will keep all current projects and media.":"شاهد المعاينة هنا أولاً. احفظ الإعداد لتحديث المعرض العام مع الحفاظ على كل المشاريع والوسائط الحالية.",
    "Save gallery display":"حفظ طريقة عرض المعرض",
    "Gallery display settings saved. Refresh the public website to see the change.":"تم حفظ إعدادات عرض المعرض. حدّث الموقع العام لمشاهدة التغيير.",
    "WORKSPACE":"مساحة العمل","ACCOUNT":"الحساب","Website content":"محتوى الموقع","Projects":"المشاريع","Collaborations":"التعاونات","Team members":"أعضاء الفريق","Client reviews":"آراء العملاء","Background & design":"الخلفية والتصميم","Clients":"إدارة العملاء","CRM — Client management":"إدارة العملاء والمبيعات","Website project requests":"طلبات المشاريع من الموقع","Requests submitted by clients from their MAGED profile. Update a status here and it will appear in the client's account.":"الطلبات التي يرسلها العملاء من ملفاتهم الشخصية. حدّث الحالة هنا وستظهر مباشرة في حساب العميل.","Refresh requests":"تحديث الطلبات","All requests":"كل الطلبات","Awaiting review":"بانتظار المراجعة","In progress":"قيد التنفيذ","Request status":"حالة الطلب","Loading project requests…":"جارٍ تحميل طلبات المشاريع…","No project requests have been submitted yet.":"لا توجد طلبات مشاريع حتى الآن.","Project request":"طلب مشروع","saved requests.":"طلبات محفوظة.","Saving…":"جارٍ الحفظ…","Status updated":"تم تحديث الحالة","SALES PIPELINE & RELATIONSHIPS":"مسار المبيعات وعلاقات العملاء","Track every enquiry from first contact to a signed deal. Private to authorized administrators.":"تابع كل استفسار من أول تواصل حتى إتمام التعاقد. البيانات خاصة بالإدارة فقط.","Refresh CRM":"تحديث نظام العملاء","Add a new enquiry":"إضافة استفسار جديد","Client name *":"اسم العميل *","Email":"البريد الإلكتروني","Phone / WhatsApp":"الهاتف / واتساب","Company":"الشركة","Service required":"الخدمة المطلوبة","Lead source":"مصدر العميل","Pipeline stage":"مرحلة العميل","Expected deal value (AED)":"قيمة الصفقة المتوقعة (درهم)","Next follow-up date":"موعد المتابعة القادم","Notes / conversation summary":"ملاحظات / ملخص المحادثة","Client explicitly agreed to receive marketing messages":"وافق العميل صراحةً على استلام رسائل تسويقية","Save client enquiry":"حفظ استفسار العميل","Clear form":"مسح الحقول","Sales pipeline":"مسار المبيعات","Search name, phone, email or company":"ابحث بالاسم أو الهاتف أو البريد أو الشركة","Registered website accounts":"حسابات الموقع المسجلة","These are visitor accounts, separate from enquiries entered into the sales pipeline.":"هذه حسابات الزوار المسجلة، وهي منفصلة عن الاستفسارات التي تضيفها في مسار المبيعات.","Marketing insights":"ذكاء التسويق","Media library":"مكتبة الوسائط","Account management":"إدارة الحساب","Security & profile":"الأمان والملف الشخصي","Manage the administrator account used to access the MAGED dashboard.":"إدارة حساب المسؤول المستخدم للدخول إلى لوحة MAGED.","SIGNED-IN ACCOUNT":"الحساب المسجل","Loading account…":"جارٍ تحميل الحساب…","Change password":"تغيير كلمة المرور","Choose a strong password with at least 8 characters. You will remain signed in after changing it.":"اختر كلمة مرور قوية من 8 أحرف على الأقل. ستظل مسجل الدخول بعد تغييرها.","Current password":"كلمة المرور الحالية","Enter your current password":"أدخل كلمة المرور الحالية","New password":"كلمة المرور الجديدة","Confirm new password":"تأكيد كلمة المرور الجديدة","Repeat new password":"أعد كتابة كلمة المرور الجديدة","Update password":"تحديث كلمة المرور","Password recovery by email":"استعادة كلمة المرور عبر البريد","Send a secure password reset link to the signed-in administrator email above.":"أرسل رابطاً آمناً لإعادة تعيين كلمة المرور إلى بريد المسؤول الموضح أعلاه.","Send password reset link":"إرسال رابط إعادة تعيين كلمة المرور","Sign out":"تسجيل الخروج",
    "WEBSITE CUSTOMIZATION":"تخصيص الموقع","Website Settings":"إعدادات الموقع","Edit your website text in Arabic and English, and update your logo.":"عدّل نصوص الموقع بالعربية والإنجليزية وحدّث الشعار.","Website Identity":"هوية الموقع","Website name":"اسم الموقع","Website Logo":"شعار الموقع","Upload logo":"رفع الشعار","Logo prominence — header and main display":"حجم الشعار في الترويسة والعرض الرئيسي","Other Website Texts — Editable in Both Languages":"نصوص الموقع الأخرى — قابلة للتعديل باللغتين","Change navigation, buttons, labels, categories and other interface text. Leave a field empty to use its default text.":"عدّل القوائم والأزرار والتسميات والتصنيفات. اترك الحقل فارغاً لاستخدام النص الافتراضي.",
    "Social media — منصات التواصل":"منصات التواصل الاجتماعي","Add, edit, reorder or hide social profiles. Use full https:// links and choose the icon for each platform.":"أضف حسابات التواصل أو عدّلها أو رتّبها أو أخفها. استخدم روابط كاملة واختر أيقونة كل منصة.","+ Add social link":"+ إضافة حساب تواصل","Hero Section — Main Header":"القسم الرئيسي","Main title (English)":"العنوان الرئيسي (إنجليزي)","العنوان الرئيسي (عربي)":"العنوان الرئيسي (عربي)","Main description (English)":"الوصف الرئيسي (إنجليزي)","الوصف الرئيسي (عربي)":"الوصف الرئيسي (عربي)","About Section — من أنا":"قسم من أنا","About title (English)":"عنوان من أنا (إنجليزي)","عنوان من أنا (عربي)":"عنوان من أنا (عربي)","About text (English)":"نبذة (إنجليزي)","نبذة عني (عربي)":"نبذة عني (عربي)","Work Section — أعمالي":"قسم الأعمال","Work title (English)":"عنوان الأعمال (إنجليزي)","عنوان أعمالي (عربي)":"عنوان الأعمال (عربي)","Work description (English)":"وصف الأعمال (إنجليزي)","وصف الأعمال (عربي)":"وصف الأعمال (عربي)","Contact Section — التواصل":"قسم التواصل","Contact title (English)":"عنوان التواصل (إنجليزي)","عنوان التواصل (عربي)":"عنوان التواصل (عربي)","Contact description (English)":"وصف التواصل (إنجليزي)","وصف التواصل (عربي)":"وصف التواصل (عربي)","Save Website Settings":"حفظ إعدادات الموقع",
    "Project title (English)":"عنوان المشروع (إنجليزي)","Category":"التصنيف","Video":"فيديو","Motion Graphics":"موشن جرافيك","Graphic Design":"تصميم جرافيك","Photography":"تصوير فوتوغرافي","Media type":"نوع الوسائط","YouTube video":"فيديو يوتيوب","Google Drive video":"فيديو من Google Drive","Direct video URL":"رابط فيديو مباشر","Image":"صورة","Other embed URL":"رابط تضمين آخر","Upload project media from your computer":"ارفع ملفات المشروع من جهازك","Maximum file size: 50 MB. You can also use an external link below.":"الحد الأقصى 50 ميجابايت. يمكنك أيضاً استخدام رابط خارجي أدناه.","Media URL":"رابط الوسائط","Upload cover image from your computer (optional)":"رفع صورة الغلاف من جهازك (اختياري)","Cover image URL (optional)":"رابط صورة الغلاف (اختياري)","Attach PDF files (optional, multiple files allowed)":"إرفاق ملفات PDF (اختياري، يمكن اختيار عدة ملفات)","PDF documents will appear with this project. Maximum 50 MB per file.":"ستظهر ملفات PDF مع المشروع. الحد الأقصى 50 ميجابايت لكل ملف.","Description (English)":"الوصف (إنجليزي)","Sort order":"ترتيب العرض","Published on public website":"منشور على الموقع العام","Clear form":"مسح الحقول","Existing projects":"المشاريع الحالية","YOUR NETWORK":"شبكتك المهنية","Company name":"اسم الشركة","Display order":"ترتيب العرض","Logo URL":"رابط الشعار","Upload company logo":"رفع شعار الشركة","Show on public website":"إظهار على الموقع العام","Save company":"حفظ الشركة","Companies":"الشركات","PEOPLE & EXPERTISE":"الأشخاص والخبرات","Name (English)":"الاسم (إنجليزي)","Job title (English)":"المسمى الوظيفي (إنجليزي)","Creative Director":"المدير الإبداعي","Short bio (English)":"نبذة قصيرة (إنجليزي)","Member photo":"صورة العضو","Or photo URL":"أو رابط الصورة","Save team member":"حفظ عضو الفريق","Team list":"قائمة الفريق","CLIENT EXPERIENCE":"تجربة العملاء","Client name":"اسم العميل","Company / project (optional)":"الشركة / المشروع (اختياري)","Rating":"التقييم","5 — Excellent":"5 — ممتاز","4 — Very good":"4 — جيد جداً","3 — Good":"3 — جيد","2 — Fair":"2 — مقبول","1 — Poor":"1 — ضعيف","Client review (English)":"رأي العميل (إنجليزي)","Save review":"حفظ التقييم","Published and saved reviews":"التقييمات المنشورة والمحفوظه","VISUAL IDENTITY":"الهوية البصرية","Brand colors":"ألوان الهوية","Complete visual themes":"الثيمات البصرية الكاملة","Choose a complete visual identity. Typography, effects, surfaces and motion change together.":"اختر هوية بصرية كاملة؛ تتغير الخطوط والتأثيرات والأسطح والحركة معاً.","Apple Liquid Glass":"زجاج أبل السائل","Black Luxury":"الفخامة السوداء","90s Retro":"تسعينيات ريترو","Neon Creative":"نيون إبداعي","Heading size":"حجم العناوين","Body text size":"حجم النصوص","Small text size":"حجم النصوص الصغيرة","Text weight":"سماكة الخط","Balanced":"متوسط","Bold":"عريض","Light":"خفيف","Primary accent":"اللون الأساسي","Light accent":"اللون الثانوي الفاتح","Website background":"خلفية الموقع","Main text":"النص الأساسي","Heading color":"لون العناوين","Muted text color":"لون النص الثانوي","Color style":"نمط اللون","Solid color":"لون ثابت","Gradient":"تدرج لوني","Gradient start":"بداية التدرج","Gradient end":"نهاية التدرج","Gradient direction":"اتجاه التدرج","LIVE BRAND PREVIEW":"معاينة الهوية مباشرة","Background preview":"معاينة الخلفية","Use compressed MP4/WebM video for a smoother experience. The default design remains available.":"استخدم فيديو MP4/WebM مضغوطاً للحصول على أداء أفضل. يظل التصميم الافتراضي متاحاً.",
    "CONTENT MANAGEMENT":"إدارة المحتوى","Add project":"إضافة مشروع","Save project":"حفظ المشروع","Save brand colors":"حفظ ألوان الهوية","Restore default colors":"استعادة الألوان الافتراضية","Background type":"نوع الخلفية","Default design":"التصميم الافتراضي","Image background":"خلفية صورة","Animated video background":"خلفية فيديو متحركة","Overlay darkness":"درجة تعتيم الخلفية","Background URL":"رابط الخلفية","Upload image or video (MP4 / WebM)":"رفع صورة أو فيديو (MP4 / WebM)","Save background":"حفظ الخلفية","Use default background":"استخدام الخلفية الافتراضية","Refresh":"تحديث","Export consented contacts CSV":"تصدير جهات الاتصال الموافقين على التسويق CSV","No projects yet":"لا توجد مشاريع بعد","No client accounts yet.":"لا توجد حسابات عملاء بعد."
  };
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let textNode;
  while((textNode=walker.nextNode())){
    const parent=textNode.parentElement;
    if(!parent||["SCRIPT","STYLE"].includes(parent.tagName))continue;
    if(textNode.__magedAdminOriginal===undefined)textNode.__magedAdminOriginal=textNode.nodeValue;
    const original=textNode.__magedAdminOriginal;
    const trimmed=original.trim();
    const translated=adminLanguage==="ar"?(adminTextAr[trimmed]||trimmed):trimmed;
    if(translated!==trimmed){const lead=original.match(/^\\s*/)?.[0]||"",tail=original.match(/\\s*$/)?.[0]||"";textNode.nodeValue=lead+translated+tail;}
    else if(adminLanguage==="en")textNode.nodeValue=original;
  }
  const placeholderAr={"Your admin email":"بريد المسؤول","Password":"كلمة المرور","Logo image URL":"رابط صورة الشعار","Logo URL":"رابط الشعار","Background preview":"معاينة الخلفية","Full name":"الاسم الكامل","name@example.com":"name@example.com","+971…":"+971…","Company name":"اسم الشركة","Requirements, budget, decisions and next steps…":"المتطلبات والميزانية والقرارات والخطوات القادمة…","Search name, phone, email or company":"ابحث بالاسم أو الهاتف أو البريد أو الشركة"};
  document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(el=>{if(!el.dataset.adminOriginalPlaceholder)el.dataset.adminOriginalPlaceholder=el.placeholder;el.placeholder=adminLanguage==="ar"?(placeholderAr[el.dataset.adminOriginalPlaceholder]||el.dataset.adminOriginalPlaceholder):el.dataset.adminOriginalPlaceholder;});

  document.querySelectorAll("[data-admin-i18n]").forEach(el => {
    const value = t[el.dataset.adminI18n];
    if (value) el.textContent = value;
  });
  const navKeys = {content:"navContent",projects:"navProjects",partners:"navPartners",team:"navTeam",reviews:"navReviews",design:"navDesign",clients:"navClients",marketing:"navMarketing",media:"navMedia"};
  document.querySelectorAll(".admin-nav[data-page-target]").forEach(button => {
    const key = navKeys[button.dataset.pageTarget];
    if (!key) return;
    const icon = button.querySelector(".nav-icon");
    button.replaceChildren();
    if (icon) button.append(icon);
    button.append(document.createTextNode(t[key]));
  });
  const logout = document.querySelector("#sidebarLogout");
  if (logout) { const icon=logout.querySelector(".nav-icon"); logout.replaceChildren(); if(icon)logout.append(icon); logout.append(document.createTextNode(t.navLogout)); }
  const loginTitle = document.querySelector("#loginPanel h1");
  if (loginTitle) loginTitle.textContent=t.loginTitle;
  const loginNote = document.querySelector("#loginPanel .hint");
  if (loginNote) loginNote.textContent=t.loginNote;
  const loginButton = document.querySelector("#loginButton");
  if (loginButton) loginButton.textContent=t.loginButton;
  const view = document.querySelector(".admin-top-actions a");
  if (view) view.textContent=t.viewSite;
  const toggle=$("adminLanguageToggle");
  if(toggle) toggle.textContent=adminLanguage==="ar"?"English":"العربية";
  if (document.querySelector('[data-admin-page="marketing"].active')) loadMarketingInsights();
}
function renderMarketingRecommendations(metrics) {
  const host=$("marketingRecommendations");
  if(!host)return;
  const t=adminI18n[adminLanguage];
  const recs=[];
  if(metrics.projects===0) recs.push(["✦",t.noProjects]);
  else {
    recs.push(["✧",t.recPortfolioTitle,t.recPortfolioText]);
    recs.push(["▦",t.recCategoryTitle,t.recCategoryText]);
  }
  if(metrics.clients===0) recs.push(["♙",t.noClientAccounts]);
  if(metrics.optIns===0) recs.push(["◎",t.recConsentTitle,t.recConsentText]);
  else recs.push(["✉",t.recCampaignTitle,t.recCampaignText]);
  recs.push(["↗",t.recSocialTitle,t.recSocialText],["⌕",t.recSearchTitle,t.recSearchText]);
  host.innerHTML=recs.map(([icon,title,description])=>'<article class="marketing-recommendation"><span class="rec-icon">'+icon+'</span><div><strong>'+title+'</strong>'+(description?'<p>'+description+'</p>':'')+'</div></article>').join("")+'<p class="hint">'+t.recommendationsDisclaimer+'</p>';
}
async function loadMarketingInsights() {
  const metricsHost=$("marketingMetrics");
  if(!metricsHost||!supabase)return;
  const t=adminI18n[adminLanguage];
  try{
    const [projectsResult,clientsResult]=await Promise.all([
      supabase.from("projects").select("id,category").eq("published",true),
      supabase.from("client_profiles").select("marketing_consent")
    ]);
    if(projectsResult.error)throw projectsResult.error;
    if(clientsResult.error)throw clientsResult.error;
    const projects=projectsResult.data||[], clients=clientsResult.data||[];
    const metrics={projects:projects.length,clients:clients.length,optIns:clients.filter(c=>c.marketing_consent===true).length};
    metricsHost.innerHTML='<div class="admin-stat"><strong>'+metrics.projects+'</strong><span>'+t.publishedProjects+'</span></div><div class="admin-stat"><strong>'+metrics.clients+'</strong><span>'+t.clientAccounts+'</span></div><div class="admin-stat"><strong>'+metrics.optIns+'</strong><span>'+t.marketingOptIns+'</span></div>';
    renderMarketingRecommendations(metrics);
  }catch(error){
    metricsHost.innerHTML='<p class="hint">'+(adminLanguage==="ar"?"تعذر تحميل المؤشرات: ":"Could not load marketing indicators: ")+safe(error.message||"")+'</p>';
    renderMarketingRecommendations({projects:0,clients:0,optIns:0});
  }
}
$("adminLanguageToggle")?.addEventListener("click",()=>setAdminLanguage(adminLanguage==="en"?"ar":"en"));
$("refreshMarketing")?.addEventListener("click",loadMarketingInsights);
setAdminLanguage(adminLanguage);
document.querySelectorAll(".admin-nav[data-page-target]").forEach(button => button.addEventListener("click", () => { if (button.dataset.pageTarget === "marketing") loadMarketingInsights(); }));



/* Services and products manager — persisted inside site_content without a schema change. */
let marketingCatalogState = {sections:{services:{enabled:true},products:{enabled:true}},services:[],products:[]};
function royaStarterServices() {
  return [
    {
      id:"roya-birthday-full-documentation",slug:"birthday-full-documentation",order:900,
      title_ar:"باقة عيد الميلاد — توثيق كامل",title_en:"Birthday — Complete Coverage",
      summary_ar:"توثيق متكامل للحفل من التفاصيل والتحضيرات إلى أجمل اللحظات.",summary_en:"Complete event coverage, from the details and setup to the most memorable moments.",
      description_ar:"باقة لتوثيق عيد الميلاد بصورة متكاملة تجمع بين التصوير الفوتوغرافي والفيديو السينمائي، مع إبراز الديكورات والكيكة وتفاصيل الحفل واللحظات العفوية.",
      description_en:"A complete birthday coverage package combining professional photography and a cinematic highlight film, capturing the décor, cake, event details and candid moments.",
      price_ar:"السعر حسب الطلب",price_en:"Price on request",
      features_ar:"تصوير فوتوغرافي للحفل\nفيديو سينمائي لأبرز اللحظات\nتصوير الديكورات والكيكة والتفاصيل\nاختيار ومعالجة الصور\nفيديو مختصر مناسب للمشاركة",
      features_en:"Professional event photography\nCinematic highlight video\nDécor, cake and detail shots\nSelected and professionally edited photos\nShort social-ready highlight edit",
      cta_ar:"احجز باقتك",cta_en:"Book this package",visible:true,published:true
    },
    {
      id:"roya-small-celebrations-sessions",slug:"small-celebrations-sessions",order:910,
      title_ar:"باقة الاحتفالات الصغيرة والجلسات",title_en:"Small Celebrations & Sessions",
      summary_ar:"توثيق لطيف للمناسبات العائلية الصغيرة وجلسات التصوير الخاصة.",summary_en:"Thoughtful coverage for intimate family celebrations and personal photo sessions.",
      description_ar:"باقة مرنة للمناسبات الصغيرة والجلسات الفردية أو العائلية، مع تركيز على الصور الطبيعية والتفاصيل واللحظات القريبة.",
      description_en:"A flexible package for intimate gatherings and individual or family sessions, focused on natural portraits, meaningful details and genuine moments.",
      price_ar:"السعر حسب الطلب",price_en:"Price on request",
      features_ar:"تصوير المناسبات العائلية الصغيرة\nجلسة فردية أو عائلية\nصور مختارة ومعالجة باحتراف\nلقطات قصيرة للسوشيال ميديا عند الطلب",
      features_en:"Small family celebration coverage\nIndividual or family photo session\nSelected, professionally edited photos\nShort social-media clips on request",
      cta_ar:"احجز جلستك",cta_en:"Book your session",visible:true,published:true
    },
    {
      id:"roya-newborn-photography",slug:"newborn-photography",order:920,
      title_ar:"باقة تصوير المواليد الجدد",title_en:"Newborn Photography",
      summary_ar:"جلسة هادئة توثق الأيام الأولى وتفاصيل المولود ودفء العائلة.",summary_en:"A gentle session preserving the first days, tiny details and family connection.",
      description_ar:"جلسة تصوير مخصصة لحديثي الولادة في أجواء هادئة ومريحة، مع صور للمولود وتفاصيله ولحظات تجمعه بوالديه. تُنفذ أوضاع التصوير بما يراعي سلامة وراحة الطفل.",
      description_en:"A dedicated newborn session in a calm, comfortable setting, capturing the baby, delicate details and moments with parents. Poses and handling must always prioritize the baby's safety and comfort.",
      price_ar:"السعر حسب الطلب",price_en:"Price on request",
      features_ar:"جلسة تصوير للمولود\nصور قريبة للتفاصيل الصغيرة\nصور مع الوالدين والعائلة\nاختيار ومعالجة الصور\nمعرض رقمي للصور المختارة",
      features_en:"Newborn portrait session\nClose-up detail photographs\nPortraits with parents and family\nSelected and professionally edited photos\nDigital gallery of selected images",
      cta_ar:"استفسر عن الباقة",cta_en:"Enquire about this package",visible:true,published:true
    }
  ];
}
function mergeRoyaStarterServices(services) {
  const list=Array.isArray(services)?services.slice():[];
  const keys=new Set(list.flatMap(item=>[String(item.id||""),String(item.slug||""),String(item.title_ar||"")]));
  royaStarterServices().forEach(item=>{
    if(!keys.has(item.id)&&!keys.has(item.slug)&&!keys.has(item.title_ar))list.push(item);
  });
  return list;
}
function normalizeMarketingCatalog(value={}) {
  const sections=value.sections||{};
  return {
    sections:{
      services:{enabled:sections.services?.enabled!==false,title_en:sections.services?.title_en||"Our services",title_ar:sections.services?.title_ar||"خدماتنا",intro_en:sections.services?.intro_en||"",intro_ar:sections.services?.intro_ar||"",nav_en:sections.services?.nav_en||"Services",nav_ar:sections.services?.nav_ar||"الخدمات",eyebrow_en:sections.services?.eyebrow_en||"WHAT WE DO",eyebrow_ar:sections.services?.eyebrow_ar||"ماذا نقدم"},
      products:{enabled:sections.products?.enabled!==false,title_en:sections.products?.title_en||"Our products",title_ar:sections.products?.title_ar||"منتجاتنا",intro_en:sections.products?.intro_en||"",intro_ar:sections.products?.intro_ar||"",nav_en:sections.products?.nav_en||"Products",nav_ar:sections.products?.nav_ar||"المنتجات",eyebrow_en:sections.products?.eyebrow_en||"PRODUCTS & SOLUTIONS",eyebrow_ar:sections.products?.eyebrow_ar||"المنتجات والحلول"}
    },
    services:mergeRoyaStarterServices(value.services),
    products:Array.isArray(value.products)?value.products:[]
  };
}
function renderCatalogManager(value) {
  marketingCatalogState=normalizeMarketingCatalog(value);
  ["services","products"].forEach(type=>{
    const config=marketingCatalogState.sections[type];
    $(type==="services"?"catalogServicesEnabled":"catalogProductsEnabled").checked=config.enabled!==false;
    ["title_en","title_ar","intro_en","intro_ar","nav_en","nav_ar","eyebrow_en","eyebrow_ar"].forEach(key=>{
      const prefix=type==="services"?"catalogServices":"catalogProducts";
      const suffix=key.split("_").map(part=>part[0].toUpperCase()+part.slice(1)).join("");
      if($(prefix+suffix))$(prefix+suffix).value=config[key]||"";
    });
  });
  renderCatalogItems();
}
function renderCatalogItems() {
  const host=$("catalogItemsList");if(!host)return;
  const all=[...marketingCatalogState.services.map(x=>({...x,_type:"services"})),...marketingCatalogState.products.map(x=>({...x,_type:"products"}))].sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));
  host.innerHTML=all.length?all.map(item=>'<article class="catalog-admin-item"><div><strong>'+safe(item.title_en||item.title_ar||"Untitled")+'</strong><p>'+ (item._type==="services"?"Service":"Product") +' · '+safe(item.slug||"")+' · '+(item.published===false?"Draft":"Published")+' · '+(item.visible===false?"Hidden":"Visible")+'</p></div><div class="catalog-admin-actions"><button class="admin-button secondary" type="button" data-catalog-edit="'+item._type+':'+safe(item.id)+'">Edit</button><button class="admin-button secondary" type="button" data-catalog-toggle="'+item._type+':'+safe(item.id)+'">'+(item.visible===false?"Show":"Hide")+'</button><button class="admin-button danger" type="button" data-catalog-delete="'+item._type+':'+safe(item.id)+'">Delete</button></div></article>').join(""):'<p class="hint">No services or products yet. Add your first item above.</p>';
  host.querySelectorAll("[data-catalog-edit]").forEach(button=>button.addEventListener("click",()=>{const [type,id]=button.dataset.catalogEdit.split(":");const item=marketingCatalogState[type].find(x=>String(x.id)===id);if(item)fillCatalogItemForm(type,item);}));
  host.querySelectorAll("[data-catalog-toggle]").forEach(button=>button.addEventListener("click",async()=>{const [type,id]=button.dataset.catalogToggle.split(":");const item=marketingCatalogState[type].find(x=>String(x.id)===id);if(!item)return;item.visible=item.visible===false;await persistMarketingCatalog("Visibility updated.");}));
  host.querySelectorAll("[data-catalog-delete]").forEach(button=>button.addEventListener("click",async()=>{const [type,id]=button.dataset.catalogDelete.split(":");if(!window.confirm("Delete this "+(type==="services"?"service":"product")+"?"))return;const item=marketingCatalogState[type].find(x=>String(x.id)===id);if(type==="services"&&String(id).startsWith("roya-")){if(item)item.visible=false;await persistMarketingCatalog("Package hidden.");return;}marketingCatalogState[type]=marketingCatalogState[type].filter(x=>String(x.id)!==id);await persistMarketingCatalog("Item deleted.");}));
}
function fillCatalogItemForm(type,item={}) {
  $("catalogItemType").value=type;$("catalogItemType").disabled=!!item.id;$("catalogItemId").value=item.id||"";
  $("catalogSlug").value=item.slug||"";$("catalogTitleEn").value=item.title_en||"";$("catalogTitleAr").value=item.title_ar||"";
  $("catalogSummaryEn").value=item.summary_en||"";$("catalogSummaryAr").value=item.summary_ar||"";
  $("catalogDescriptionEn").value=item.description_en||"";$("catalogDescriptionAr").value=item.description_ar||"";
  $("catalogPriceEn").value=item.price_en||"";$("catalogPriceAr").value=item.price_ar||"";
  $("catalogCoverUrl").value=item.cover_url||"";$("catalogGalleryUrls").value=(Array.isArray(item.gallery_urls)?item.gallery_urls:[]).join("\n");$("catalogGalleryFiles").value="";$("catalogFeaturesEn").value=item.features_en||"";$("catalogFeaturesAr").value=item.features_ar||"";
  $("catalogCtaEn").value=item.cta_en||"";$("catalogCtaAr").value=item.cta_ar||"";$("catalogCtaUrl").value=item.cta_url||"";
  $("catalogOrder").value=Number(item.order)||0;$("catalogVisible").checked=item.visible!==false;$("catalogPublished").checked=item.published!==false;
  $("catalogItemStatus").textContent=item.id?"Editing saved item.":"Creating a new item.";
  $("catalogItemForm").scrollIntoView({behavior:"smooth",block:"start"});
}
function resetCatalogItemForm() {
  $("catalogItemForm")?.reset();$("catalogItemType").disabled=false;$("catalogItemId").value="";$("catalogOrder").value=0;$("catalogVisible").checked=true;$("catalogPublished").checked=true;$("catalogCoverUrl").value="";$("catalogGalleryUrls").value="";$("catalogGalleryFiles").value="";$("catalogGalleryProgress").classList.add("hidden");$("catalogGalleryStatus").textContent="";$("catalogItemStatus").textContent="";
}
function catalogSlug(value) {
  return String(value||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70);
}
async function persistMarketingCatalog(message) {
  const statusNode=$("catalogManagerStatus");if(statusNode)statusNode.textContent="Saving…";
  try{
    const {data,error}=await supabase.from("site_settings").select("site_content").eq("id",1).maybeSingle();if(error)throw error;
    const siteContent={...(data?.site_content||{}),marketing_catalog:marketingCatalogState};
    const {error:saveError}=await supabase.from("site_settings").upsert({id:1,site_content:siteContent},{onConflict:"id"});if(saveError)throw saveError;
    settingsData={...(settingsData||{}),site_content:siteContent};
    if(statusNode)statusNode.textContent=message+" Refresh the public site to see the update.";
    renderCatalogItems();
  }catch(error){if(statusNode)statusNode.textContent="Could not save: "+(error.message||"Unknown error");}
}
$("catalogSettingsForm")?.addEventListener("submit",async event=>{
  event.preventDefault();
  ["services","products"].forEach(type=>{
    const config=marketingCatalogState.sections[type],prefix=type==="services"?"catalogServices":"catalogProducts";
    config.enabled=$(type==="services"?"catalogServicesEnabled":"catalogProductsEnabled").checked;
    config.title_en=$(prefix+"TitleEn").value.trim();config.title_ar=$(prefix+"TitleAr").value.trim();
    config.intro_en=$(prefix+"IntroEn").value.trim();config.intro_ar=$(prefix+"IntroAr").value.trim();
    config.nav_en=$(prefix+"NavEn").value.trim();config.nav_ar=$(prefix+"NavAr").value.trim();
    config.eyebrow_en=$(prefix+"EyebrowEn").value.trim();config.eyebrow_ar=$(prefix+"EyebrowAr").value.trim();
  });
  await persistMarketingCatalog("Section settings saved.");
});
$("addCatalogService")?.addEventListener("click",()=>{resetCatalogItemForm();fillCatalogItemForm("services");});
$("addCatalogProduct")?.addEventListener("click",()=>{resetCatalogItemForm();fillCatalogItemForm("products");});
$("catalogResetButton")?.addEventListener("click",resetCatalogItemForm);
$("catalogItemForm")?.addEventListener("submit",async event=>{
  event.preventDefault();
  const type=$("catalogItemType").value==="products"?"products":"services";
  const id=$("catalogItemId").value||("catalog-"+(window.crypto?.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2,8)));
  let coverUrl=$("catalogCoverUrl").value.trim();const file=$("catalogCoverFile").files[0];
  try{
    if(file){if(!file.type.startsWith("image/"))throw new Error("Cover image must be an image file.");coverUrl=await uploadFile(file,"catalogCoverProgress","catalogCoverStatus");}
    const galleryUrls=$("catalogGalleryUrls").value.split(/\r?\n/).map(url=>url.trim()).filter(Boolean);
    const galleryFiles=Array.from($("catalogGalleryFiles").files||[]);
    for(const galleryFile of galleryFiles){if(!galleryFile.type.startsWith("image/"))throw new Error("Every gallery file must be an image.");galleryUrls.push(await uploadFile(galleryFile,"catalogGalleryProgress","catalogGalleryStatus"));}
    if(galleryUrls.some(url=>!/^https:\/\//i.test(url)))throw new Error("Use secure HTTPS URLs for gallery images.");
    const titleEn=$("catalogTitleEn").value.trim(),titleAr=$("catalogTitleAr").value.trim();
    if(!titleEn&&!titleAr)throw new Error("Enter the item title in at least one language.");
    const slug=catalogSlug($("catalogSlug").value.trim()||titleEn||titleAr)||id.replace(/[^a-z0-9-]/gi,"").slice(-24);
    if(marketingCatalogState[type].some(entry=>String(entry.id)!==String(id)&&String(entry.slug||"")===slug))throw new Error("This URL slug is already used by another item in this catalog.");
    if(coverUrl&&!/^https:\/\//i.test(coverUrl))throw new Error("Use a secure HTTPS cover image URL.");
    const ctaUrl=$("catalogCtaUrl").value.trim();if(ctaUrl&&!/^https:\/\//i.test(ctaUrl))throw new Error("Use a secure HTTPS URL for the call-to-action destination.");
    const item={id,slug,title_en:titleEn,title_ar:titleAr,summary_en:$("catalogSummaryEn").value.trim(),summary_ar:$("catalogSummaryAr").value.trim(),description_en:$("catalogDescriptionEn").value.trim(),description_ar:$("catalogDescriptionAr").value.trim(),price_en:$("catalogPriceEn").value.trim(),price_ar:$("catalogPriceAr").value.trim(),cover_url:coverUrl,gallery_urls:galleryUrls,features_en:$("catalogFeaturesEn").value.trim(),features_ar:$("catalogFeaturesAr").value.trim(),cta_en:$("catalogCtaEn").value.trim(),cta_ar:$("catalogCtaAr").value.trim(),cta_url:ctaUrl,order:Number($("catalogOrder").value)||0,visible:$("catalogVisible").checked,published:$("catalogPublished").checked};
    const existing=marketingCatalogState[type].findIndex(x=>String(x.id)===String(id));
    if(existing>=0)marketingCatalogState[type][existing]=item;else marketingCatalogState[type].push(item);
    await persistMarketingCatalog(type==="services"?"Service saved.":"Product saved.");
    resetCatalogItemForm();$("catalogCoverFile").value="";
  }catch(error){$("catalogItemStatus").textContent=error.message||"Could not save item.";}
});

/* MAGED site editor: layout controls and browser-local drafts. */
const SITE_LAYOUT_DEFAULT = {
  sections: [
    {id:"hero",label:"Hero",visible:true},{id:"work",label:"Work / Projects",visible:true},
    {id:"services",label:"Services",visible:true},{id:"products",label:"Products",visible:true},
    {id:"about",label:"About",visible:true},{id:"partners",label:"Collaborations",visible:true},
    {id:"team",label:"Team",visible:true},{id:"reviews",label:"Client reviews",visible:true},
    {id:"contact",label:"Contact",visible:true}
  ],
  columns:3, radius:18, spacing:88, motion:"full"
};
const SITE_LAYOUT_DRAFT_KEY = "maged-site-layout-draft-v1";
let siteLayoutState = structuredClone(SITE_LAYOUT_DEFAULT);
let siteExperienceState = "classic";
function normalizeSiteLayout(value={}) {
  const defaults=SITE_LAYOUT_DEFAULT.sections;
  const incoming=Array.isArray(value.sections)?value.sections:[];
  const sections=defaults.map(item=>({...item,...(incoming.find(x=>x?.id===item.id)||{})}));
  const extras=incoming.filter(x=>x?.id&&!defaults.some(d=>d.id===x.id));
  return {sections:[...sections.filter(x=>incoming.some(y=>y?.id===x.id)).sort((x,y)=>incoming.findIndex(z=>z.id===x.id)-incoming.findIndex(z=>z.id===y.id)),...sections.filter(x=>!incoming.some(y=>y?.id===x.id)),...extras],columns:Math.min(4,Math.max(1,Number(value.columns)||3)),radius:Math.min(36,Math.max(0,Number(value.radius)||18)),spacing:Math.min(160,Math.max(40,Number(value.spacing)||88)),motion:["full","subtle","off"].includes(value.motion)?value.motion:"full",experience:["classic","neon","framo","signature"].includes(value.experience)?value.experience:"classic"};
}
function renderSiteSectionControls(){
  const host=$("siteSectionControls");if(!host)return;
  host.innerHTML=siteLayoutState.sections.map((item,index)=>'<div class="site-section-row" data-section-index="'+index+'"><strong>'+safe(item.label)+'</strong><button type="button" data-move="-1" aria-label="Move up" '+(index===0?'disabled':'')+'>↑</button><button type="button" data-move="1" aria-label="Move down" '+(index===siteLayoutState.sections.length-1?'disabled':'')+'>↓</button><label><input type="checkbox" data-section-visible '+(item.visible!==false?'checked':'')+'> Visible</label></div>').join("");
  host.querySelectorAll(".site-section-row").forEach(row=>{
    const index=Number(row.dataset.sectionIndex);
    row.querySelectorAll("[data-move]").forEach(button=>button.addEventListener("click",()=>{const next=index+Number(button.dataset.move);if(next<0||next>=siteLayoutState.sections.length)return;[siteLayoutState.sections[index],siteLayoutState.sections[next]]=[siteLayoutState.sections[next],siteLayoutState.sections[index]];renderSiteSectionControls();}));
    row.querySelector("[data-section-visible]")?.addEventListener("change",event=>{siteLayoutState.sections[index].visible=event.target.checked;});
  });
}

const SITE_EXPERIENCES = {
  classic:{label:"Original MAGED",description:"The original black-and-gold MAGED experience, preserved as the permanent fallback."},
  neon:{label:"NEON FUTURE",description:"A full cyber-studio art direction: electric cyan and ultraviolet, technical display type, custom geometric icons, luminous controls and a horizontal project reel."},
  framo:{label:"FRAMO — Creative Studio",description:"A clean multipurpose studio direction inspired by Framo's modular headers, confident typography, generous spacing, polished cards and editorial project carousel."},
  signature:{label:"MAGED SIGNATURE",description:"A distinctive creative-index direction: warm gallery paper, ink-black typography, acid-lime accents, oversized type and an asymmetric art-directed project wall."}
};
function updateSiteExperiencePreview(){
  const select=$("siteExperience");if(!select)return;
  siteExperienceState=select.value in SITE_EXPERIENCES?select.value:"classic";
  const meta=SITE_EXPERIENCES[siteExperienceState];
  $("siteExperienceDescription").textContent=meta.description;
  $("siteExperienceSamples").dataset.experience=siteExperienceState;
}

function readSiteLayoutControls(){
  siteLayoutState.columns=Number($("layoutColumns")?.value||3);
  siteLayoutState.radius=Number($("layoutRadius")?.value||18);
  siteLayoutState.spacing=Number($("layoutSpacing")?.value||88);
  siteLayoutState.motion=$("layoutMotion")?.value||"full";
  return {...normalizeSiteLayout(siteLayoutState),experience:siteExperienceState};
}
function updateSiteLayoutPreview(){
  const state=readSiteLayoutControls(),preview=$("siteLayoutPreview");if(!preview)return;
  $("layoutColumnsValue").textContent=state.columns;
  $("layoutRadiusValue").textContent=state.radius+"px";
  $("layoutSpacingValue").textContent=state.spacing+"px";
  preview.style.setProperty("--preview-radius",state.radius+"px");
  preview.style.setProperty("--preview-gap",Math.max(6,20-state.columns*2)+"px");
  preview.style.opacity=state.motion==="off"?"1":state.motion==="subtle"?".94":"1";
  preview.querySelector(".preview-cards").style.gridTemplateColumns="repeat("+state.columns+",minmax(0,1fr))";
}
function loadSiteLayoutEditor(){
  const stored=localStorage.getItem(SITE_LAYOUT_DRAFT_KEY);
  if(stored){try{siteLayoutState=normalizeSiteLayout(JSON.parse(stored));}catch{siteLayoutState=normalizeSiteLayout();}}
  else siteLayoutState=normalizeSiteLayout();
  $("layoutColumns").value=siteLayoutState.columns;$("layoutRadius").value=siteLayoutState.radius;$("layoutSpacing").value=siteLayoutState.spacing;$("layoutMotion").value=siteLayoutState.motion;
  renderSiteSectionControls();updateSiteLayoutPreview();
  siteExperienceState=siteLayoutState.experience||"classic";
  if($("siteExperience"))$("siteExperience").value=siteExperienceState;
  updateSiteExperiencePreview();
}
function applyLayoutPreview(state){
  const layout=normalizeSiteLayout(state);
  document.documentElement.dataset.experience=layout.experience;
  layout.sections.forEach(item=>{const section=document.getElementById(item.id)||(item.id==="hero"?document.querySelector(".hero"):null);if(section)section.hidden=item.visible===false;});
  const root=document.documentElement;
  root.style.setProperty("--site-card-radius",layout.radius+"px");
  root.style.setProperty("--site-section-space",layout.spacing+"px");
  root.style.setProperty("--site-gallery-columns",String(layout.columns));
  root.dataset.motion=layout.motion;
  const work=document.querySelector("#work .projects-grid, #work .project-grid, #projectsGrid");
  if(work)work.style.setProperty("--site-gallery-columns",String(layout.columns));
}
$("layoutColumns")?.addEventListener("input",updateSiteLayoutPreview);
$("layoutRadius")?.addEventListener("input",updateSiteLayoutPreview);
$("layoutSpacing")?.addEventListener("input",updateSiteLayoutPreview);
$("layoutMotion")?.addEventListener("change",updateSiteLayoutPreview);
$("siteExperience")?.addEventListener("change",updateSiteExperiencePreview);
$("layoutPreviewButton")?.addEventListener("click",()=>{
  const state=readSiteLayoutControls();
  localStorage.setItem(SITE_LAYOUT_DRAFT_KEY,JSON.stringify(state));
  const previewUrl=new URL("/?maged-preview=1",window.location.origin);
  window.open(previewUrl.href,"_blank","noopener");
  $("layoutEditorStatus").textContent="Full website preview opened in a new tab. It uses this browser's local draft only; the public site is unchanged.";
});
$("layoutDraftButton")?.addEventListener("click",()=>{const state=readSiteLayoutControls();localStorage.setItem(SITE_LAYOUT_DRAFT_KEY,JSON.stringify(state));$("layoutEditorStatus").textContent="Draft saved in this browser. It is not published and is not synced to other devices.";});
$("layoutResetButton")?.addEventListener("click",()=>{localStorage.removeItem(SITE_LAYOUT_DRAFT_KEY);loadSiteLayoutEditor();$("layoutEditorStatus").textContent="Editor reset to the default layout. Nothing was published.";});
$("layoutPublishButton")?.addEventListener("click",async()=>{
  const button=$("layoutPublishButton"),status=$("layoutEditorStatus"),state=readSiteLayoutControls();
  if(!window.confirm("Publish this layout to the public MAGED website?"))return;
  button.disabled=true;status.textContent="Publishing…";
  try{
    const {data,error}=await supabase.from("site_settings").select("site_content").eq("id",1).maybeSingle();
    if(error)throw error;
    const siteContent={...(data?.site_content||{}),layout:state};
    const {error:saveError}=await supabase.from("site_settings").upsert({id:1,site_content:siteContent},{onConflict:"id"});
    if(saveError)throw saveError;
    localStorage.removeItem(SITE_LAYOUT_DRAFT_KEY);
    status.textContent="Layout published. Refresh the public website to see the changes.";
  }catch(error){status.textContent="Could not publish: "+(error.message||"Unknown error");}
  finally{button.disabled=false;}
});
loadSiteLayoutEditor();
