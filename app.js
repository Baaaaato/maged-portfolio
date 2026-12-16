import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY, CONTACT_EMAIL, CONTACT_PHONE, WHATSAPP_PHONE } from "./config.js";

const translations = {
  en: {
    navWork:"Work",navAbout:"About",navContact:"Contact",eyebrow:"CREATIVE VISUAL ARTIST",
    heroTitle:'Visual stories.<br><em>Lasting impact.</em>',heroDescription:"I turn ideas into visual experiences through video, motion, design and photography.",
    exploreWork:"Explore my work",heroSide:"SELECTED CREATIVE WORK",heroFooter:"INDEPENDENT CREATIVE PORTFOLIO",
    selectedWork:"SELECTED WORK",workTitle:'A selection of <em>what I create.</em>',workNote:"A growing collection of visual projects, crafted with purpose.",
    all:"All",video:"Video",motion:"Motion",design:"Graphic Design",photo:"Photography",loading:"Loading projects…",
    aboutEyebrow:"A LITTLE ABOUT ME",aboutTitle:'Creative thinking.<br><em>Visual execution.</em>',
    aboutText:"I’m a creative visual artist working across video editing, motion graphics, graphic design and photography. I enjoy shaping ideas into clear, engaging visual stories that connect with people.",
    contactEyebrow:"HAVE A PROJECT IN MIND?",contactTitle:'Let’s create something <em>meaningful.</em>',
    contactNote:"For collaborations, freelance projects or creative opportunities.",getInTouch:"Get in touch",rights:"All rights reserved.",backTop:"Back to top ↑",
    noProjects:"Projects will appear here soon.",openProject:"View project",videoLabel:"VIDEO",motionLabel:"MOTION",designLabel:"DESIGN",photoLabel:"PHOTOGRAPHY"
  },
  ar: {
    navWork:"الأعمال",navAbout:"من أنا",navContact:"تواصل",eyebrow:"مبدع بصري",
    heroTitle:'حكايات بصرية.<br><em>تأثير يدوم.</em>',heroDescription:"أحوّل الأفكار إلى تجارب بصرية من خلال الفيديو والموشن جرافيك والتصميم والتصوير.",
    exploreWork:"استكشف أعمالي",heroSide:"أعمال إبداعية مختارة",heroFooter:"معرض أعمال إبداعي مستقل",
    selectedWork:"أعمال مختارة",workTitle:'نماذج من <em>إبداعي.</em>',workNote:"مجموعة متجددة من المشاريع البصرية المنفذة بهدف ورسالة.",
    all:"الكل",video:"الفيديو",motion:"موشن جرافيك",design:"تصميم جرافيك",photo:"التصوير",loading:"جاري تحميل الأعمال…",
    aboutEyebrow:"نبذة عني",aboutTitle:'تفكير إبداعي.<br><em>تنفيذ بصري.</em>',
    aboutText:"أنا مبدع بصري أعمل في مونتاج الفيديو والموشن جرافيك والتصميم الجرافيكي والتصوير الفوتوغرافي. أستمتع بتحويل الأفكار إلى قصص بصرية واضحة وجذابة تصل إلى الناس.",
    contactEyebrow:"لديك مشروع؟",contactTitle:'لنصنع شيئاً <em>مميزاً.</em>',
    contactNote:"للتعاون أو مشاريع العمل الحر أو الفرص الإبداعية.",getInTouch:"تواصل معي",rights:"جميع الحقوق محفوظة.",backTop:"العودة للأعلى ↑",
    noProjects:"ستظهر الأعمال هنا قريباً.",openProject:"عرض المشروع",videoLabel:"فيديو",motionLabel:"موشن",designLabel:"تصميم",photoLabel:"تصوير"
  }
};
let language = localStorage.getItem("maged-language") || "en";
let activeCategory = "all";
let supabase = null;
const grid = document.querySelector("#projectGrid");
const dialog = document.querySelector("#projectDialog");
const dialogContent = document.querySelector("#dialogContent");

function applyLanguage() {
  const t = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelector("#languageToggle").textContent = language === "ar" ? "English" : "العربية";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) el.innerHTML = t[key];
  });
  document.querySelector("#contactEmail").href = CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : "#contact";
  const phoneLink = document.querySelector("#contactPhone");
  const whatsappLink = document.querySelector("#contactWhatsApp");
  if (phoneLink) { phoneLink.href = CONTACT_PHONE ? `tel:${CONTACT_PHONE}` : "#contact"; phoneLink.textContent = CONTACT_PHONE || ""; }
  if (whatsappLink) whatsappLink.href = WHATSAPP_PHONE ? `https://wa.me/${WHATSAPP_PHONE}` : "#contact";
  document.querySelector("#year").textContent = new Date().getFullYear();
  renderProjects();
}
document.querySelector("#languageToggle").addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  localStorage.setItem("maged-language", language);
  applyLanguage();
});

function categoryLabel(category) {
  const t = translations[language];
  return ({video:t.videoLabel,motion:t.motionLabel,design:t.designLabel,photo:t.photoLabel})[category] || category;
}
function mediaMarkup(project) {
  if (project.media_type === "youtube" && project.media_url) {
    const id = project.media_url.match(/(?:youtu\.be\/|v=|embed\/)([^?&/]+)/)?.[1];
    return id ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` : "";
  }
  if (project.media_type === "drive" && project.media_url) {
    const id = project.media_url.match(/\/d\/([^/]+)/)?.[1];
    return id ? `<iframe src="https://drive.google.com/file/d/${encodeURIComponent(id)}/preview" allow="autoplay" allowfullscreen></iframe>` : "";
  }
  if (project.media_type === "video" && project.media_url) return `<video src="${escapeAttr(project.media_url)}" controls playsinline></video>`;
  if (project.media_type === "image" && (project.cover_url || project.media_url)) return `<img src="${escapeAttr(project.cover_url || project.media_url)}" alt="${escapeAttr(project.title)}">`;
  if (project.media_url) return `<iframe src="${escapeAttr(project.media_url)}" allowfullscreen></iframe>`;
  return "";
}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s=""){return escapeHtml(s);}
function renderProjects() {
  if (!grid) return;
  const t = translations[language];
  let list = window.magedProjects || [];
  if (activeCategory !== "all") list = list.filter(p => p.category === activeCategory);
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">${t.noProjects}</div>`;
    return;
  }
  grid.innerHTML = list.map(p => {
    const title = language === "ar" && p.title_ar ? p.title_ar : p.title;
    const cover = p.cover_url ? `<img src="${escapeAttr(p.cover_url)}" alt="${escapeAttr(title)}" loading="lazy">` : `<span class="project-placeholder">M.</span>`;
    const play = ["youtube","drive","video"].includes(p.media_type) ? `<span class="play-mark">▶</span>` : "";
    return `<article class="project-card" data-id="${escapeAttr(p.id)}"><div class="project-thumb">${cover}${play}</div><div class="project-info"><span class="project-category">${categoryLabel(p.category)}</span><h3>${escapeHtml(title || "Untitled project")}</h3></div></article>`;
  }).join("");
  grid.querySelectorAll(".project-card").forEach(card => card.addEventListener("click", () => openProject(card.dataset.id)));
}
function openProject(id) {
  const p = (window.magedProjects || []).find(x => String(x.id) === String(id));
  if (!p) return;
  const title = language === "ar" && p.title_ar ? p.title_ar : p.title;
  const description = language === "ar" && p.description_ar ? p.description_ar : p.description;
  dialogContent.innerHTML = `<div class="dialog-media">${mediaMarkup(p)}</div><div class="dialog-copy"><span class="project-category">${categoryLabel(p.category)}</span><h2>${escapeHtml(title || "")}</h2><p>${escapeHtml(description || "")}</p></div>`;
  dialog.showModal();
}
document.querySelector("#dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
document.querySelectorAll(".filter-button").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter-button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.category;
  renderProjects();
}));

async function loadProjects() {
  window.magedProjects = [];
  if (SUPABASE_URL.startsWith("https://") && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes("YOUR_")) {
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const { data, error } = await supabase.from("projects").select("*").eq("published", true).order("sort_order", {ascending:true}).order("created_at", {ascending:false});
    if (!error && data) window.magedProjects = data;
    else console.warn("Could not load projects:", error?.message);
  } else {
    console.info("Supabase is not configured yet. Follow README.md to connect it.");
  }
  renderProjects();
}
applyLanguage();
loadProjects();
