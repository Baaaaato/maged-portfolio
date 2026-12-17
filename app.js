
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  WHATSAPP_PHONE
} from "./config.js";

/* =========================
   TRANSLATIONS
========================= */

const translations = {
  en: {
    navWork:"Work", navDocuments:"Documents", navAbout:"About", navContact:"Contact",
    eyebrow:"CREATIVE VISUAL ARTIST", frameTop:"M / 01", frameBottom:"IDEAS IN MOTION", heroCount:"01 — 04", whatsappLabel:"WhatsApp ↗", documentsEyebrow:"DOCUMENTS & DOWNLOADS", documentsTitle:"Profiles, CVs <em>& documents.</em>", documentsNote:"Useful documents available to view or download.", documentsLoading:"Loading documents…", documentsEmpty:"No documents available yet.", documentsView:"View PDF", documentsDownload:"Download PDF",
    heroTitle:'Visual stories.<br><em>Lasting impact.</em>',
    heroDescription:"I turn ideas into visual experiences through video, motion, design and photography.",
    exploreWork:"Explore my work",
    heroSide:"SELECTED CREATIVE WORK",
    heroFooter:"INDEPENDENT CREATIVE PORTFOLIO",
    selectedWork:"SELECTED WORK",
    workTitle:'A selection of <em>what I create.</em>',
    workNote:"A growing collection of visual projects, crafted with purpose.",
    all:"All", video:"Video", motion:"Motion",
    design:"Graphic Design", photo:"Photography",
    loading:"Loading projects…",
    aboutEyebrow:"A LITTLE ABOUT ME",
    aboutTitle:'Creative thinking.<br><em>Visual execution.</em>',
    aboutText:"I’m a creative visual artist working across video editing, motion graphics, graphic design and photography. I enjoy shaping ideas into clear, engaging visual stories that connect with people.",
    contactEyebrow:"HAVE A PROJECT IN MIND?",
    contactTitle:'Let’s create something <em>meaningful.</em>',
    contactNote:"For collaborations, freelance projects or creative opportunities.",
    getInTouch:"Get in touch",
    rights:"All rights reserved.",
    backTop:"Back to top ↑",
    noProjects:"Projects will appear here soon.",
    openProject:"View project",
    videoLabel:"VIDEO",
    motionLabel:"MOTION",
    designLabel:"DESIGN",
    photoLabel:"PHOTOGRAPHY"
  },

  ar: {
    navWork:"الأعمال", navDocuments:"الملفات", navAbout:"من أنا", navContact:"تواصل",
    eyebrow:"مبدع بصري", frameTop:"م / 01", frameBottom:"أفكار تتحرك", heroCount:"٠١ — ٠٤", whatsappLabel:"واتساب ↗", documentsEyebrow:"ملفات ومستندات", documentsTitle:"السيرة الذاتية <em>والملفات.</em>", documentsNote:"ملفات يمكنك معاينتها أو تحميلها.", documentsLoading:"جاري تحميل الملفات…", documentsEmpty:"لا توجد ملفات متاحة حالياً.", documentsView:"عرض PDF", documentsDownload:"تحميل PDF",
    heroTitle:'حكايات بصرية.<br><em>تأثير يدوم.</em>',
    heroDescription:"أحوّل الأفكار إلى تجارب بصرية من خلال الفيديو والموشن جرافيك والتصميم والتصوير.",
    exploreWork:"استكشف أعمالي",
    heroSide:"أعمال إبداعية مختارة",
    heroFooter:"معرض أعمال إبداعي مستقل",
    selectedWork:"أعمال مختارة",
    workTitle:'نماذج من <em>إبداعي.</em>',
    workNote:"مجموعة متجددة من المشاريع البصرية المنفذة بهدف ورسالة.",
    all:"الكل", video:"الفيديو", motion:"موشن جرافيك",
    design:"تصميم جرافيك", photo:"التصوير",
    loading:"جاري تحميل الأعمال…",
    aboutEyebrow:"نبذة عني",
    aboutTitle:'تفكير إبداعي.<br><em>تنفيذ بصري.</em>',
    aboutText:"أنا مبدع بصري أعمل في مونتاج الفيديو والموشن جرافيك والتصميم الجرافيكي والتصوير الفوتوغرافي. أستمتع بتحويل الأفكار إلى قصص بصرية واضحة وجذابة تصل إلى الناس.",
    contactEyebrow:"لديك مشروع؟",
    contactTitle:'لنصنع شيئاً <em>مميزاً.</em>',
    contactNote:"للتعاون أو مشاريع العمل الحر أو الفرص الإبداعية.",
    getInTouch:"تواصل معي",
    rights:"جميع الحقوق محفوظة.",
    backTop:"العودة للأعلى ↑",
    noProjects:"ستظهر الأعمال هنا قريباً.",
    openProject:"عرض المشروع",
    videoLabel:"فيديو",
    motionLabel:"موشن",
    designLabel:"تصميم",
    photoLabel:"تصوير"
  }
};

/* =========================
   GLOBAL SETTINGS
========================= */

let language = localStorage.getItem("maged-language") || "en";
if (!translations[language]) language = "en";

let activeCategory = "all";
let supabase = null;
let websiteSettings = null;

const grid = document.querySelector("#projectGrid");
const dialog = document.querySelector("#projectDialog");
const dialogContent = document.querySelector("#dialogContent");

const isSupabaseConfigured =
  SUPABASE_URL?.startsWith("https://") &&
  SUPABASE_ANON_KEY &&
  !SUPABASE_ANON_KEY.includes("YOUR_");

if (isSupabaseConfigured) {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

/* =========================
   SAFE HTML HELPERS
========================= */

function escapeHtml(s = "") {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function escapeAttr(s = "") {
  return escapeHtml(s);
}

// يسمح فقط بتنسيق <br> و <em> في العناوين.
function safeRichText(value = "") {
  return escapeHtml(value)
    .replace(/&lt;br\s*\/?&gt;/gi, "<br>")
    .replace(/&lt;em&gt;/gi, "<em>")
    .replace(/&lt;\/em&gt;/gi, "</em>");
}

/* =========================
   WEBSITE SETTINGS
========================= */

function getWebsiteText(settingKey, translationKey) {
  const fallback = translations[language][translationKey];

  if (!websiteSettings) return fallback;

  const suffix = language === "ar" ? "ar" : "en";
  const content = websiteSettings[`text_content_${suffix}`] || {};
  const flexibleValue = content[translationKey];
  if (flexibleValue !== undefined && String(flexibleValue).trim()) return flexibleValue;
  const value = websiteSettings[`${settingKey}_${suffix}`];
  return value && String(value).trim() ? value : fallback;
}

function applyWebsiteSettings() {
  if (!websiteSettings) return;

  const textElements = [
    {
      selector: '[data-i18n="heroTitle"]',
      setting: "hero_title",
      rich: true
    },
    {
      selector: '[data-i18n="heroDescription"]',
      setting: "hero_description"
    },
    {
      selector: '[data-i18n="workTitle"]',
      setting: "work_title",
      rich: true
    },
    {
      selector: '[data-i18n="workNote"]',
      setting: "work_note"
    },
    {
      selector: '[data-i18n="aboutTitle"]',
      setting: "about_title",
      rich: true
    },
    {
      selector: '[data-i18n="aboutText"]',
      setting: "about_text"
    },
    {
      selector: '[data-i18n="contactTitle"]',
      setting: "contact_title",
      rich: true
    },
    {
      selector: '[data-i18n="contactNote"]',
      setting: "contact_note"
    }
  ];

  textElements.forEach(item => {
    const element = document.querySelector(item.selector);
    if (!element) return;

    const value = getWebsiteText(item.setting, item.selector.match(/data-i18n="([^"]+)/)?.[1]);

    if (item.rich) {
      element.innerHTML = safeRichText(value);
    } else {
      element.textContent = value;
    }
  });

  applyLogo(websiteSettings.logo_url);
}

function applyLogo(logoUrl) {
  const logoIds = [
    ["headerLogo", "headerWordmark"],
    ["footerLogo", "footerWordmark"]
  ];

  logoIds.forEach(([imageId, textId]) => {
    const image = document.getElementById(imageId);
    const wordmark = document.getElementById(textId);

    if (!image) return;

    if (logoUrl && String(logoUrl).trim()) {
      image.src = logoUrl;
      image.alt = (language === "ar" ? (websiteSettings?.brand_name_ar || "ماجد") : (websiteSettings?.brand_name_en || "MAGED")) + " logo";
      image.style.display = "block";

      if (wordmark) wordmark.style.display = "none";

      image.onerror = () => {
        image.style.display = "none";
        if (wordmark) wordmark.style.display = "";
      };
    } else {
      image.removeAttribute("src");
      image.style.display = "none";
      if (wordmark) wordmark.style.display = "";
    }
  });
}

async function loadWebsiteSettings() {
  if (!supabase) return;

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    console.warn("Could not load website settings:", error.message);
    return;
  }

  if (data) {
    websiteSettings = data;
    Object.assign(translations.en, data.text_content_en || {});
    Object.assign(translations.ar, data.text_content_ar || {});
    applyLanguage();
  }
}

/* =========================
   LANGUAGE
========================= */

function applyLanguage() {
  const t = translations[language];

  const brandName = language === "ar"
    ? (websiteSettings?.brand_name_ar || "ماجد")
    : (websiteSettings?.brand_name_en || "MAGED");
  ["headerWordmark", "footerWordmark"].forEach(id => {
    const node = document.getElementById(id);
    if (node) node.innerHTML = escapeHtml(brandName) + "<span>.</span>";
  });
  document.querySelectorAll(".frame-center").forEach(node => {
    node.textContent = brandName;
  });
  const aboutMark = document.querySelector(".about-mark");
  if (aboutMark) aboutMark.firstChild.textContent = brandName.charAt(0);
  document.title = brandName + " — " + (language === "ar" ? "معرض الأعمال" : "Creative Portfolio");
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.content = brandName + " — " + (language === "ar" ? "معرض أعمال إبداعي" : "Creative visual portfolio");

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  const languageToggle = document.querySelector("#languageToggle");

  if (languageToggle) {
    languageToggle.textContent =
      language === "ar" ? "English" : "العربية";
  }

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;

    if (t[key] !== undefined) {
      el.innerHTML = safeRichText(t[key]);
    }
  });

  // تطبيق النصوص التي يتحكم فيها المدير من لوحة الإدارة.
  applyWebsiteSettings();

  const emailLink = document.querySelector("#contactEmail");
  const phoneLink = document.querySelector("#contactPhone");
  const whatsappLink = document.querySelector("#contactWhatsApp");
  const contactEmail = websiteSettings?.contact_email || CONTACT_EMAIL;
  const contactPhone = websiteSettings?.contact_phone || CONTACT_PHONE;
  const whatsappPhone = websiteSettings?.whatsapp_phone || WHATSAPP_PHONE;

  if (emailLink) {
    emailLink.href = contactEmail
      ? `mailto:${contactEmail}`
      : "#contact";
  }

  if (phoneLink) {
    phoneLink.href = contactPhone
      ? `tel:${contactPhone}`
      : "#contact";

    phoneLink.textContent = contactPhone || "";
  }

  if (whatsappLink) {
    whatsappLink.href = whatsappPhone
      ? `https://wa.me/${String(whatsappPhone).replace(/\\D/g, "")}`
      : "#contact";
  }

  const year = document.querySelector("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  renderProjects();
  renderDocuments();
  renderSkills();
}

function renderSkills() {
  const list = document.getElementById("skillsList");
  if (!list) return;
  const values = language === "ar"
    ? (websiteSettings?.skills_ar || ["Premiere Pro","After Effects","Photoshop","Illustrator","التصوير"])
    : (websiteSettings?.skills_en || ["Premiere Pro","After Effects","Photoshop","Illustrator","Photography"]);
  list.innerHTML = (Array.isArray(values) ? values : [])
    .map(value => "<span>" + escapeHtml(value) + "</span>").join("");
}

document.querySelector("#languageToggle")?.addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";

  localStorage.setItem("maged-language", language);

  applyLanguage();
});

/* =========================
   PROJECT CATEGORIES
========================= */

function categoryLabel(category) {
  const t = translations[language];

  return ({
    video: t.videoLabel,
    motion: t.motionLabel,
    design: t.designLabel,
    photo: t.photoLabel
  })[category] || category;
}

/* =========================
   PROJECT MEDIA
========================= */

function extractYouTubeId(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    let id = "";
    if (host === "youtu.be") {
      id = url.pathname.split("/").filter(Boolean)[0] || "";
    } else if (host === "youtube.com" || host.endsWith(".youtube.com")) {
      if (url.pathname === "/watch") id = url.searchParams.get("v") || "";
      else {
        const parts = url.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) id = parts[1] || "";
      }
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : "";
  } catch { return ""; }
}

function extractDriveId(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    if (host !== "drive.google.com" && host !== "docs.google.com") return "";
    const pathMatch = url.pathname.match(/\/d\/([a-zA-Z0-9_-]+)/);
    const id = pathMatch?.[1] || url.searchParams.get("id") || "";
    return /^[a-zA-Z0-9_-]+$/.test(id) ? id : "";
  } catch { return ""; }
}

function safeHttpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch { return ""; }
}

function mediaMarkup(project) {
  const mediaUrl = safeHttpsUrl(project.media_url || "");

  if (project.media_type === "youtube" && mediaUrl) {
    const id = extractYouTubeId(mediaUrl);
    return id
      ? '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '" title="' + escapeAttr(project.title || "YouTube video") + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      : "";
  }

  if (project.media_type === "drive" && mediaUrl) {
    const id = extractDriveId(mediaUrl);
    return id
      ? '<iframe src="https://drive.google.com/file/d/' + id + '/preview" title="' + escapeAttr(project.title || "Google Drive video") + '" loading="lazy" allow="autoplay" allowfullscreen></iframe>'
      : "";
  }

  if (project.media_type === "video" && mediaUrl) {
    return '<video src="' + escapeAttr(mediaUrl) + '" controls playsinline preload="metadata"></video>';
  }

  if (project.media_type === "image") {
    const imageUrl = safeHttpsUrl(project.cover_url || project.media_url || "");
    return imageUrl
      ? '<img src="' + escapeAttr(imageUrl) + '" alt="' + escapeAttr(project.title) + '" loading="lazy">'
      : "";
  }

  if (project.media_type === "embed" && mediaUrl) {
    return '<iframe src="' + escapeAttr(mediaUrl) + '" title="' + escapeAttr(project.title || "Embedded project") + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
  }

  return "";
}

/* =========================
   RENDER PROJECTS
========================= */

function renderProjects() {
  if (!grid) return;

  const t = translations[language];

  let list = window.magedProjects || [];

  if (activeCategory !== "all") {
    list = list.filter(p => p.category === activeCategory);
  }

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">${t.noProjects}</div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const title =
      language === "ar" && p.title_ar
        ? p.title_ar
        : p.title;

    const coverUrl = safeHttpsUrl(
      p.cover_url || (p.media_type === "image" ? p.media_url : "")
    );
    const cover = coverUrl
      ? `<img src="${escapeAttr(coverUrl)}" alt="${escapeAttr(title)}" loading="lazy">`
      : `<span class="project-placeholder">M.</span>`;

    const play = ["youtube", "drive", "video"].includes(p.media_type)
      ? `<span class="play-mark">▶</span>`
      : "";

    return `
      <article class="project-card" data-id="${escapeAttr(p.id)}">
        <div class="project-thumb">
          ${cover}
          ${play}
        </div>
        <div class="project-info">
          <span class="project-category">${categoryLabel(p.category)}</span>
          <h3>${escapeHtml(title || "Untitled project")}</h3>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
      openProject(card.dataset.id);
    });
  });
}

/* =========================
   PROJECT DETAILS
========================= */

function openProject(id) {
  const p = (window.magedProjects || []).find(
    x => String(x.id) === String(id)
  );

  if (!p || !dialog || !dialogContent) return;

  const title =
    language === "ar" && p.title_ar
      ? p.title_ar
      : p.title;

  const description =
    language === "ar" && p.description_ar
      ? p.description_ar
      : p.description;

  dialogContent.innerHTML = `
    <div class="dialog-media">
      ${mediaMarkup(p)}
    </div>
    <div class="dialog-copy">
      <span class="project-category">${categoryLabel(p.category)}</span>
      <h2>${escapeHtml(title || "")}</h2>
      <p>${escapeHtml(description || "")}</p>
    </div>
  `;

  dialog.showModal();
}

document.querySelector("#dialogClose")?.addEventListener("click", () => {
  dialog?.close();
});

dialog?.addEventListener("click", e => {
  if (e.target === dialog) dialog.close();
});

/* =========================
   PROJECT FILTERS
========================= */

document.querySelectorAll(".filter-button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(b => {
      b.classList.remove("active");
    });

    btn.classList.add("active");
    activeCategory = btn.dataset.category;

    renderProjects();
  });
});


/* =========================
   PDF DOCUMENTS
========================= */

function renderDocuments() {
  const container = document.getElementById("documentsGrid");
  if (!container) return;
  const docs = window.magedDocuments || [];
  const t = translations[language];
  if (!docs.length) {
    container.innerHTML = '<div class="empty-state">' + escapeHtml(t.documentsEmpty) + '</div>';
    return;
  }
  container.innerHTML = docs.map(doc => {
    const title = language === "ar" && doc.title_ar ? doc.title_ar : doc.title_en;
    const description = language === "ar" && doc.description_ar ? doc.description_ar : doc.description_en;
    const url = safeHttpsUrl(doc.file_url || "");
    if (!url) return "";
    const downloadName = (doc.file_name || (title || "document") + ".pdf").replace(/[\r\n"]/g, "");
    const downloadUrl = url + (url.includes("?") ? "&" : "?") + "download=" + encodeURIComponent(downloadName);
    return `<article class="document-card">
      <div class="document-icon">PDF</div>
      <div class="document-copy"><h3>${escapeHtml(title || doc.file_name || "PDF document")}</h3>
      <p>${escapeHtml(description || "")}</p></div>
      <div class="document-actions">
        <a class="document-link" href="${escapeAttr(url)}" target="_blank" rel="noopener">${escapeHtml(t.documentsView)}</a>
        <a class="document-link secondary" href="${escapeAttr(downloadUrl)}" rel="noopener">${escapeHtml(t.documentsDownload)}</a>
      </div>
    </article>`;
  }).join("");
}

async function loadDocuments() {
  window.magedDocuments = [];
  if (!supabase) return renderDocuments();
  const { data, error } = await supabase
    .from("portfolio_documents")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (!error && data) window.magedDocuments = data;
  else console.warn("Could not load PDF documents:", error?.message);
  renderDocuments();
}

/* =========================
   LOAD PROJECTS
========================= */

async function loadProjects() {
  window.magedProjects = [];

  if (!supabase) {
    console.info("Supabase is not configured yet.");
    renderProjects();
    return;
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (!error && data) {
    window.magedProjects = data;
  } else {
    console.warn("Could not load projects:", error?.message);
  }

  renderProjects();
}

/* =========================
   INITIALIZE WEBSITE
========================= */

applyLanguage();

if (supabase) {
  loadWebsiteSettings();
}

loadProjects();
loadDocuments();
