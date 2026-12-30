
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
    navWork:"Work", navServices:"Services", navProducts:"Products", navAbout:"About", navContact:"Contact", clientCta:"Become a client", clientOrContinue:"Or continue with", clientContinueGoogle:"Continue with Google", clientContinueFacebook:"Continue with Facebook", clientDrawerCaption:"YOUR CREATIVE PARTNER STARTS HERE", clientPortalEyebrow:"YOUR ACCOUNT & PROJECTS", clientPortalTitle:"My Profile", clientPortalNote:"Create an account to make communication and project requests easier.", clientRegister:"Create account", clientLogin:"Sign in", clientName:"Full name", clientEmail:"Email address", clientPhone:"Phone number (optional)", clientPassword:"Password", clientLocation:"Share my location (optional)", clientConsent:"I agree to receive occasional news and offers by email or phone. I can withdraw consent later.", clientCreateAccount:"Create account", clientLogout:"Sign out", clientPrivacy:"Your location is requested only with permission. Marketing messages require your consent.", clientWelcome:"Welcome back", clientDashboard:"Client space", clientOverview:"Overview", clientNewRequest:"New request", clientMyRequests:"My requests", clientProfile:"My profile", clientNoRequests:"No requests yet. Start by submitting your first project.", clientRequestTitle:"Project name", clientService:"Service type", clientDetails:"Project details", clientBudget:"Estimated budget", clientSubmitRequest:"Submit request", clientRequestSuccess:"Your request was submitted successfully.", clientRequestError:"Could not submit your request. Please try again.", clientProfileSave:"Save my details", clientProfileSaved:"Your profile has been updated.", clientStatusNew:"New", clientStatusReviewing:"Under review", clientStatusProgress:"In progress", clientStatusCompleted:"Completed", clientStatusCancelled:"Cancelled", clientRequestsCount:"Total requests", clientAccountEmail:"Email address", clientCompany:"Company (optional)", clientPhoneLabel:"Phone number", clientDashboardSetup:"To enable saved requests, apply the database update from supabase-schema.sql.",
    cookieSettings:"Cookie settings", cookieTitle:"Your privacy matters", cookieDescription:"We use essential storage to run this site. With your permission, optional analytics and marketing technologies help us improve your experience.", cookiePrivacy:"Read our privacy policy", cookieAcceptAll:"Accept all", cookieReject:"Reject optional", cookieCustomize:"Customize", cookieEssential:"Essential", cookieEssentialDesc:"Required for security and core site functions.", cookieAlwaysOn:"Always on", cookieAnalytics:"Analytics", cookieAnalyticsDesc:"Help us understand visits and popular content.", cookieMarketing:"Marketing", cookieMarketingDesc:"Allow measurement of marketing campaigns.", cookieSave:"Save my choices",
    eyebrow:"CREATIVE VISUAL ARTIST",
    heroTitle:'Ideas in motion.<br><em>Stories that move.</em>',
    heroDescription:"A creative studio shaping bold ideas into cinematic visuals, motion and memorable brand experiences.",
    exploreWork:"Explore my work", featuredCta:"EXPLORE FEATURED WORK ↗",
    searchProjects:"Search projects…", browseHint:"Select a project to explore it", resultsLabel:"projects", searchEmpty:"No projects match your search.", shareProject:"Share this project", copyLink:"Copy link", nativeShare:"Share", rateProject:"Rate this project", submitRating:"Submit rating", ratingThanks:"Thanks for rating!", alreadyRated:"You have already rated this project.", ratingError:"Could not submit your rating. Please try again.", ratingCount:"ratings", noRatings:"No ratings yet", commentTitle:"Project comments", commentPlaceholder:"Write a comment…", postComment:"Post comment", commentPending:"Your comment was sent and will appear after review.", commentError:"Could not send your comment. Please try again.", commentsEmpty:"No comments yet.", visitor:"Visitor",
    heroSide:"SELECTED CREATIVE WORK",
    heroFooter:"INDEPENDENT CREATIVE PORTFOLIO",
    selectedWork:"SELECTED WORK",
    workTitle:'A selection of <em>what I create.</em>',
    workNote:"A growing collection of visual projects, crafted with purpose.",
    all:"All", video:"Video", motion:"Motion",
    design:"Graphic Design", photo:"Photography",
    loading:"Loading projects…",
    aboutEyebrow:"A LITTLE ABOUT ME",
    aboutTitle:'Creative thinking.<br><em>Made visible.</em>',
    aboutText:"We bring strategy, design, motion and storytelling together to create visual experiences that move people and move brands forward.",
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
    photoLabel:"PHOTOGRAPHY",
    teamEyebrow:"THE PEOPLE BEHIND THE WORK", teamTitle:"Meet the <em>team.</em>", teamNote:"Creative minds working together to bring ideas to life.",
    reviewsEyebrow:"CLIENT FEEDBACK", reviewsTitle:"Words that <em>matter.</em>", reviewsNote:"A selection of feedback shared by our clients."
  },

  ar: {
    navWork:"الأعمال", navServices:"الخدمات", navProducts:"المنتجات", navAbout:"من أنا", navContact:"تواصل", clientCta:"كن عميلاً", clientOrContinue:"أو تابع باستخدام", clientContinueGoogle:"المتابعة باستخدام Google", clientContinueFacebook:"المتابعة باستخدام Facebook", clientDrawerCaption:"شريكك الإبداعي يبدأ من هنا", clientPortalEyebrow:"حسابك ومشاريعك", clientPortalTitle:"الملف الشخصي", clientPortalNote:"أنشئ حسابك لتسهيل التواصل ومتابعة طلباتك ومشاريعك.", clientRegister:"إنشاء حساب", clientLogin:"تسجيل الدخول", clientName:"الاسم الكامل", clientEmail:"البريد الإلكتروني", clientPhone:"رقم الهاتف (اختياري)", clientPassword:"كلمة المرور", clientLocation:"مشاركة موقعي (اختياري)", clientConsent:"أوافق على استلام الأخبار والعروض عبر البريد أو الهاتف، ويمكنني سحب موافقتي لاحقاً.", clientCreateAccount:"إنشاء حساب", clientLogout:"تسجيل الخروج", clientPrivacy:"لن نطلب موقعك إلا بإذنك، ولن نستخدم بياناتك التسويقية إلا بموافقتك.", clientWelcome:"مرحباً بعودتك", clientDashboard:"مساحة العميل", clientOverview:"نظرة عامة", clientNewRequest:"طلب جديد", clientMyRequests:"طلباتي", clientProfile:"ملفي الشخصي", clientNoRequests:"لسه ما عندك طلبات. ابدأ بطلب مشروعك الأول.", clientRequestTitle:"اسم المشروع", clientService:"نوع الخدمة", clientDetails:"وصف المشروع", clientBudget:"الميزانية التقريبية", clientSubmitRequest:"إرسال الطلب", clientRequestSuccess:"تم إرسال طلبك بنجاح.", clientRequestError:"تعذر إرسال الطلب. حاول مرة أخرى.", clientProfileSave:"حفظ بياناتي", clientProfileSaved:"تم تحديث بياناتك.", clientStatusNew:"جديد", clientStatusReviewing:"قيد المراجعة", clientStatusProgress:"قيد التنفيذ", clientStatusCompleted:"مكتمل", clientStatusCancelled:"ملغي", clientRequestsCount:"إجمالي الطلبات", clientAccountEmail:"البريد الإلكتروني", clientCompany:"الشركة (اختياري)", clientPhoneLabel:"رقم الهاتف", clientDashboardSetup:"لتفعيل حفظ الطلبات، يلزم تطبيق تحديث قاعدة البيانات من ملف supabase-schema.sql.",
    cookieSettings:"إعدادات ملفات الارتباط", cookieTitle:"خصوصيتك تهمنا", cookieDescription:"نستخدم التخزين الضروري لتشغيل الموقع. وبموافقتك، تساعدنا تقنيات التحليلات والتسويق الاختيارية على تحسين تجربتك.", cookiePrivacy:"اطّلع على سياسة الخصوصية", cookieAcceptAll:"قبول الكل", cookieReject:"رفض الاختياري", cookieCustomize:"تخصيص الاختيارات", cookieEssential:"ضرورية", cookieEssentialDesc:"مطلوبة للأمان وتشغيل الوظائف الأساسية للموقع.", cookieAlwaysOn:"مفعّلة دائماً", cookieAnalytics:"التحليلات", cookieAnalyticsDesc:"تساعدنا على فهم الزيارات والمحتوى الأكثر مشاهدة.", cookieMarketing:"التسويق", cookieMarketingDesc:"تسمح بقياس أداء الحملات التسويقية.", cookieSave:"حفظ اختياراتي",
    eyebrow:"مبدع بصري",
    heroTitle:'أفكار تتحرك.<br><em>وقصص تترك أثراً.</em>',
    heroDescription:"استوديو إبداعي يحوّل الأفكار الجريئة إلى مشاهد سينمائية وموشن وتجارب بصرية تبقى في الذاكرة.",
    exploreWork:"استكشف أعمالي", featuredCta:"اكتشف العمل المميز ↗",
    searchProjects:"ابحث عن مشروع…", browseHint:"اختر مشروعاً لاستكشاف تفاصيله", resultsLabel:"مشروع", searchEmpty:"لا توجد مشاريع تطابق بحثك.", shareProject:"شارك هذا المشروع", copyLink:"نسخ الرابط", nativeShare:"مشاركة", rateProject:"قيّم هذا المشروع", submitRating:"إرسال التقييم", ratingThanks:"شكراً على تقييمك!", alreadyRated:"لقد قيّمت هذا المشروع من قبل.", ratingError:"تعذر إرسال التقييم. حاول مرة أخرى.", ratingCount:"تقييم", noRatings:"لا توجد تقييمات بعد", commentTitle:"تعليقات المشروع", commentPlaceholder:"اكتب تعليقك…", postComment:"إرسال التعليق", commentPending:"تم إرسال تعليقك وسيظهر بعد المراجعة.", commentError:"تعذر إرسال التعليق. حاول مرة أخرى.", commentsEmpty:"لا توجد تعليقات بعد.", visitor:"زائر",
    heroSide:"أعمال إبداعية مختارة",
    heroFooter:"معرض أعمال إبداعي مستقل",
    selectedWork:"أعمال مختارة",
    workTitle:'نماذج من <em>إبداعي.</em>',
    workNote:"مجموعة متجددة من المشاريع البصرية المنفذة بهدف ورسالة.",
    all:"الكل", video:"الفيديو", motion:"موشن جرافيك",
    design:"تصميم جرافيك", photo:"التصوير",
    loading:"جاري تحميل الأعمال…",
    aboutEyebrow:"نبذة عني",
    aboutTitle:'تفكير إبداعي.<br><em>يتحوّل إلى واقع.</em>',
    aboutText:"نجمع بين الاستراتيجية والتصميم والموشن وفن الحكاية لنصنع تجارب بصرية تحرّك الجمهور وتدفع العلامات التجارية إلى الأمام.",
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
    photoLabel:"تصوير",
    teamEyebrow:"الأشخاص وراء الإبداع", teamTitle:"تعرّف على <em>فريقنا.</em>", teamNote:"عقول مبدعة تعمل معاً لتحويل الأفكار إلى واقع.",
    reviewsEyebrow:"آراء العملاء", reviewsTitle:"كلمات <em>تُحدث فرقاً.</em>", reviewsNote:"مجموعة من آراء وتجارب عملائنا."
  }
};

/* =========================
   GLOBAL SETTINGS
========================= */

let language = localStorage.getItem("maged-language") || "en";
if (!translations[language]) language = "en";

let activeCategory = "all";
let projectSearchQuery = "";
let activeProjectId = null;
let supabase = null;
let websiteSettings = null;
let featuredIndex = 0;
let featuredTimer = null;
async function sendRoyaEmailNotification(eventName, requestId, accessToken) {
  if (!requestId || !accessToken) return { success: false, skipped: true };
  const response = await fetch("https://roya.baaaaato.workers.dev/api/email", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: "Bearer " + accessToken
    },
    body: JSON.stringify({ event: eventName, requestId })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.success) throw new Error(result.error || "Email notification failed.");
  return result;
}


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

function localizedTranslations() {
  const custom = websiteSettings?.site_content?.[language] || {};
  const isPreview = Boolean(document.documentElement.dataset.previewTheme);
  const nonEmptyCustom = Object.fromEntries(
    Object.entries(custom).filter(([key, value]) =>
      !(isPreview && ["heroTitle", "aboutTitle"].includes(key)) &&
      String(value || "").trim()
    )
  );
  return {
    ...translations[language],
    ...nonEmptyCustom
  };
}

function getWebsiteText(settingKey, translationKey) {
  const fallback = localizedTranslations()[translationKey];
  const isPreview = Boolean(document.documentElement.dataset.previewTheme);
  if (isPreview && ["hero_title","about_title"].includes(settingKey)) return fallback;

  if (!websiteSettings) return fallback;

  const suffix = language === "ar" ? "ar" : "en";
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

  const company=websiteSettings.site_content?.company||{};
  const identity=document.getElementById("companyIdentityDisplay");
  if(identity){
    const lang=language==="ar"?"ar":"en";let visible=0;
    [["vision",company["vision_"+lang]],["mission",company["mission_"+lang]],["values",company["values_"+lang]]].forEach(([key,value])=>{
      const block=identity.querySelector('[data-company-block="'+key+'"]'),label=identity.querySelector('[data-company-label="'+key+'"]'),target=document.getElementById("company"+key[0].toUpperCase()+key.slice(1)),copy=String(value||"").trim();
      if(block){block.hidden=!copy;if(copy)visible++}if(target)target.textContent=copy;
      if(label)label.textContent=({vision:lang==="ar"?"رؤيتنا":"VISION",mission:lang==="ar"?"رسالتنا":"MISSION",values:lang==="ar"?"قيمنا":"VALUES"})[key];
    });identity.hidden=visible===0;
  }
  const content=websiteSettings.site_content||{};
  const mode=["company","personal","dual"].includes(content.identity_mode)?content.identity_mode:"dual";
  const personal=content.personal||{};
  const lang=language==="ar"?"ar":"en";
  const personalName=String(personal["name_"+lang]||personal.name_en||personal.name_ar||"").trim();
  const personalTitle=String(personal["title_"+lang]||personal.title_en||personal.title_ar||"").trim();
  const personalBio=String(personal["bio_"+lang]||personal.bio_en||personal.bio_ar||"").trim();
  const personalPanel=document.getElementById("personalIdentityDisplay");
  if(personalPanel){
    document.getElementById("personalProfileName").textContent=personalName;
    document.getElementById("personalProfileTitle").textContent=personalTitle;
    document.getElementById("personalProfileBio").textContent=personalBio;
    document.getElementById("personalProfileEyebrow").textContent=lang==="ar"?"الهوية الشخصية":"PERSONAL PROFILE";
    personalPanel.hidden=mode==="company"||!(personalName||personalTitle||personalBio);
  }
  if(identity && mode==="personal") identity.hidden=true;
  const skills=document.querySelector(".skills-list");if(skills)skills.hidden=mode==="company";
  document.documentElement.dataset.identityMode=mode;
  applyBrandIdentity();
  applySiteLayout();
  applyLogo(websiteSettings.logo_url);
  applySiteBackground();
  renderClientOffer();
  renderPartners();
  renderTeam();
  renderReviews();
  applySiteName(websiteSettings.site_name || "RO’YA");
  renderMarketingCatalog();
}



/* Managed services and products catalog — content is stored in site_settings.site_content. */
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
function catalogText(item, key) {
  const lang = language === "ar" ? "ar" : "en";
  return String(item?.[key + "_" + lang] || item?.[key + "_en"] || item?.[key + "_ar"] || "").trim();
}
function catalogVisible(item) {
  return item && item.visible !== false && item.published !== false;
}
function catalogFeatures(value) {
  return String(value || "").split(/\r?\n/).map(x => x.trim()).filter(Boolean);
}
function royaStarterGallery(item) {
  const galleries = {
    "roya-birthday-full-documentation": [
      "https://images.unsplash.com/photo-1774290687229-a725965554c6?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1741969494307-55394e3e4071?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1605743640428-d2be7daef86f?auto=format&fit=crop&w=1600&q=85"
    ],
    "birthday-full-documentation": [
      "https://images.unsplash.com/photo-1774290687229-a725965554c6?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1741969494307-55394e3e4071?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1605743640428-d2be7daef86f?auto=format&fit=crop&w=1600&q=85"
    ],
    "roya-small-celebrations-sessions": [
      "https://images.unsplash.com/photo-1738748710157-698869ce0ad9?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1742522450616-a2cf0cba1274?auto=format&fit=crop&w=1600&q=85"
    ],
    "small-celebrations-sessions": [
      "https://images.unsplash.com/photo-1738748710157-698869ce0ad9?auto=format&fit=crop&w=1600&q=85",
      "https://stephanie-green.com/stephanie-green-weddings-family-photography-documentary-candid-lifestyle-modern-contemporary-london-31/"
    ],
    "roya-newborn-photography": [
      "https://images.unsplash.com/photo-1773243086679-20c427d28092?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1773243086631-962baefccd8a?auto=format&fit=crop&w=1600&q=85"
    ],
    "newborn-photography": [
      "https://images.unsplash.com/photo-1773243086679-20c427d28092?auto=format&fit=crop&w=1600&q=85",
      "https://cdn.milkbooks.com/media/16846/newaddition.jpg"
    ]
  };
  return galleries[String(item?.id || "")] || galleries[String(item?.slug || "")] || [];
}
function renderMarketingCatalog() {
  const root = websiteSettings?.site_content?.marketing_catalog || {};
  const sections = root.sections || {};
  const items = {
    services: mergeRoyaStarterServices(root.services).filter(catalogVisible).sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0)),
    products: (Array.isArray(root.products) ? root.products : []).filter(catalogVisible).sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0))
  };
  ["services","products"].forEach(type => {
    const section = document.getElementById(type);
    const host = document.getElementById(type + "Grid");
    const nav = document.querySelector('[data-catalog-nav="' + type + '"]');
    const config = sections[type] || {};
    const list = items[type];
    const enabled = config.enabled !== false && list.length > 0;
    if (section) section.hidden = !enabled;
    if (nav) { nav.hidden = !enabled; nav.textContent = catalogText(config,"nav") || (type === "services" ? (language === "ar" ? "الخدمات" : "Services") : (language === "ar" ? "المنتجات" : "Products")); }
    const title = catalogText(config,"title") || (type === "services" ? (language === "ar" ? "خدماتنا" : "Our services") : (language === "ar" ? "منتجاتنا" : "Our products"));
    const intro = catalogText(config,"intro");
    const eyebrowNode = document.getElementById(type + "Eyebrow");
    if (eyebrowNode) eyebrowNode.textContent = catalogText(config,"eyebrow") || (type === "services" ? (language === "ar" ? "ماذا نقدم" : "WHAT WE DO") : (language === "ar" ? "المنتجات والحلول" : "PRODUCTS & SOLUTIONS"));
    const titleNode = document.getElementById(type + "Title");
    const introNode = document.getElementById(type + "Intro");
    if (titleNode) titleNode.textContent = title;
    if (introNode) introNode.textContent = intro;
    if (!host) return;
    host.innerHTML = list.map(item => {
      const name = catalogText(item,"title");
      const summary = catalogText(item,"summary");
      const price = catalogText(item,"price");
      const savedGallery = (Array.isArray(item.gallery_urls)?item.gallery_urls:[]).map(url=>safeHttpsUrl(url)).filter(Boolean);
      const gallery = savedGallery.length ? savedGallery : royaStarterGallery(item).map(url=>safeHttpsUrl(url)).filter(Boolean);
      const image = safeHttpsUrl(item.cover_url || gallery[0] || "");
      const slug = encodeURIComponent(item.slug || item.id);
      const detailUrl = "/?" + (type === "services" ? "service=" : "product=") + slug;
      const kind = type === "services" ? (language === "ar" ? "خدمة" : "SERVICE") : (language === "ar" ? "منتج" : "PRODUCT");
      return '<article class="catalog-card">' +
        '<a class="catalog-card-media" href="' + detailUrl + '" aria-label="' + escapeAttr(name) + '">' +
          (image ? '<img src="' + escapeAttr(image) + '" alt="' + escapeAttr(name) + '" loading="lazy">' : '<span class="catalog-media-placeholder">M.</span>') +
          '<span class="catalog-card-kind">' + kind + '</span><span class="catalog-card-arrow">↗</span>' +
        '</a><div class="catalog-card-copy"><div class="catalog-card-meta"><span>' + kind + '</span>' + (price ? '<strong>' + escapeHtml(price) + '</strong>' : '') + '</div>' +
        '<h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(summary) + '</p>' +
        '<a class="catalog-detail-link" href="' + detailUrl + '">' + (language === "ar" ? "اكتشف التفاصيل" : "Explore details") + ' <span>↗</span></a></div></article>';
    }).join("");
  });
  const detailView = document.getElementById("catalogDetailView");
  if (!detailView) return;
  const params = new URLSearchParams(window.location.search);
  const type = params.has("service") ? "services" : params.has("product") ? "products" : "";
  if (!type) {
    detailView.hidden = true;
    document.querySelectorAll("main > section").forEach(node => { if (node !== detailView) node.hidden = false; });
    applySiteLayout();
    return;
  }
  const slug = params.get(type === "services" ? "service" : "product");
  const item = items[type].find(entry => String(entry.slug || entry.id) === String(slug));
  const isService = type === "services";
  const title = item ? catalogText(item,"title") : (language === "ar" ? "العنصر غير متاح" : "Item unavailable");
  const summary = item ? catalogText(item,"summary") : "";
  const description = item ? catalogText(item,"description") : "";
  const price = item ? catalogText(item,"price") : "";
  const savedGallery = item ? (Array.isArray(item.gallery_urls)?item.gallery_urls:[]).map(url=>safeHttpsUrl(url)).filter(Boolean) : [];
  const gallery = item ? (savedGallery.length ? savedGallery : royaStarterGallery(item).map(url=>safeHttpsUrl(url)).filter(Boolean)) : [];
  if(item){const cover=safeHttpsUrl(item.cover_url||"");if(cover&&!gallery.includes(cover))gallery.unshift(cover);}
  const images = gallery.length ? gallery : (item&&safeHttpsUrl(item.cover_url||"")?[safeHttpsUrl(item.cover_url)]:[]);
  const image = images[0] || "";
  const features = item ? catalogFeatures(item["features_" + (language === "ar" ? "ar" : "en")] || item.features_en || item.features_ar) : [];
  const back = language === "ar" ? "العودة للموقع" : "Back to website";
  const action = catalogText(item,"cta") || (language === "ar" ? (isService ? "اطلب الخدمة" : "استفسر عن المنتج") : (isService ? "Request this service" : "Enquire about this product"));
  const ctaUrl = item ? safeHttpsUrl(item.cta_url || "") : "";
  detailView.innerHTML = '<a class="catalog-back-link" href="/">' + back + ' ←</a>' +
    '<div class="catalog-detail-layout"><div class="catalog-detail-visual catalog-slideshow" data-gallery-index="0">' + (image ? '<img class="catalog-slide-image" src="' + escapeAttr(image) + '" alt="' + escapeAttr(title) + '">' + (images.length>1 ? '<button type="button" class="catalog-slide-arrow catalog-slide-prev" aria-label="Previous image">‹</button><button type="button" class="catalog-slide-arrow catalog-slide-next" aria-label="Next image">›</button><div class="catalog-slide-count" aria-live="polite">1 / ' + images.length + '</div><div class="catalog-slide-dots">' + images.map((_,i)=>'<button type="button" class="catalog-slide-dot ' + (i===0?'is-active':'') + '" data-slide-to="' + i + '" aria-label="Image ' + (i+1) + '"></button>').join("") + '</div>' : '') : '<span>M.</span>') + '</div>' +
    '<div class="catalog-detail-copy"><p class="eyebrow">' + (isService ? (language === "ar" ? "تفاصيل الخدمة" : "SERVICE DETAILS") : (language === "ar" ? "تفاصيل المنتج" : "PRODUCT DETAILS")) + '</p>' +
    '<h1>' + escapeHtml(title) + '</h1>' + (summary ? '<p class="catalog-detail-summary">' + escapeHtml(summary) + '</p>' : '') +
    (price ? '<p class="catalog-detail-price">' + escapeHtml(price) + '</p>' : '') +
    (description ? '<div class="catalog-detail-description">' + escapeHtml(description).replace(/\n/g,"<br>") + '</div>' : '') +
    (features.length ? '<div class="catalog-detail-features"><h2>' + (language === "ar" ? "المميزات والتفاصيل" : "Highlights & features") + '</h2><ul>' + features.map(feature => '<li>' + escapeHtml(feature) + '</li>').join("") + '</ul></div>' : '') +
    (ctaUrl ? '<a class="gold-button catalog-inquiry-button" href="' + escapeAttr(ctaUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(action) + ' ↗</a>' : '<button class="gold-button catalog-inquiry-button" type="button" data-catalog-inquiry="' + escapeAttr(item?.slug || "") + '" data-catalog-type="' + type + '">' + escapeHtml(action) + ' ↗</button>') + '</div></div>';
  detailView.hidden = false;
  document.querySelectorAll("main > section").forEach(node => { if (node !== detailView) node.hidden = true; });
  document.title = title + " — " + (websiteSettings.site_name || "MAGED");
  detailView.querySelector("[data-catalog-inquiry]")?.addEventListener("click", () => openCatalogInquiry(item,type));
  if(images.length>1){let slideIndex=0;const slideImage=detailView.querySelector(".catalog-slide-image"),counter=detailView.querySelector(".catalog-slide-count"),dots=[...detailView.querySelectorAll("[data-slide-to]")];const showSlide=(next)=>{slideIndex=(next+images.length)%images.length;slideImage.src=images[slideIndex];counter.textContent=(slideIndex+1)+" / "+images.length;dots.forEach((dot,i)=>dot.classList.toggle("is-active",i===slideIndex));};detailView.querySelector(".catalog-slide-prev")?.addEventListener("click",()=>showSlide(slideIndex-1));detailView.querySelector(".catalog-slide-next")?.addEventListener("click",()=>showSlide(slideIndex+1));dots.forEach(dot=>dot.addEventListener("click",()=>showSlide(Number(dot.dataset.slideTo))));}
  const navLinks = document.querySelectorAll(".main-nav a");
  navLinks.forEach(link => link.classList.remove("is-current"));
}
function openCatalogInquiry(item,type) {
  if (!item) return;
  openClientDrawer();
  const titleField = document.getElementById("clientRequestTitle");
  const detailsField = document.getElementById("clientRequestDetails");
  const serviceField = document.getElementById("clientRequestService");
  const name = catalogText(item,"title");
  const summary = catalogText(item,"summary");
  const description = catalogText(item,"description");
  if (titleField) titleField.value = name;
  if (detailsField) detailsField.value = [summary,description].filter(Boolean).join("\n\n");
  if (serviceField) serviceField.value = type === "services" ? "other" : "other";
  if (activeClientSession) setClientView("new");
}
document.addEventListener("click", event => {
  const button = event.target.closest("[data-catalog-inquiry]");
  if (!button || button.closest("#catalogDetailView")) return;
  const type = button.dataset.catalogType;
  const root = websiteSettings?.site_content?.marketing_catalog || {};
  const item = (root[type] || []).find(entry => String(entry.slug || entry.id) === button.dataset.catalogInquiry);
  if (item) openCatalogInquiry(item,type);
});

function applySiteExperience(experienceOverride) {
  const experience=experienceOverride||websiteSettings?.site_content?.layout?.experience||"classic";
  const allowed=["classic","neon","framo","signature"];
  document.documentElement.dataset.experience=allowed.includes(experience)?experience:"classic";
  if (typeof renderProjects === "function") renderProjects();
}

function applySiteLayout() {
  const previewMode=new URLSearchParams(window.location.search).get("maged-preview")==="1";
  let layout=websiteSettings?.site_content?.layout;
  if(previewMode){
    try{
      const draft=localStorage.getItem("maged-site-layout-draft-v1");
      if(draft)layout={...(layout||{}),...JSON.parse(draft)};
    }catch(error){console.warn("Could not read local visual preview:",error);}
  }
  applySiteExperience(layout?.experience);
  if(!layout||!Array.isArray(layout.sections))return;
  const defaults=["hero","work","services","products","about","partners","team","reviews","contact"];
  const sections=layout.sections.filter(item=>item&&defaults.includes(item.id));
  ["services","products"].forEach(id=>{if(!sections.some(item=>item.id===id)){const aboutIndex=sections.findIndex(item=>item.id==="about");sections.splice(aboutIndex<0?sections.length:aboutIndex,0,{id,visible:true});}});
  const main=document.querySelector("main");
  if(main){
    sections.forEach(item=>{const node=document.getElementById(item.id)||(item.id==="hero"?document.querySelector(".hero"):null);if(node&&node.parentElement===main)main.appendChild(node);});
  }
  sections.forEach(item=>{const node=document.getElementById(item.id)||(item.id==="hero"?document.querySelector(".hero"):null);if(node)node.hidden=item.visible===false;});
  const root=document.documentElement;
  root.style.setProperty("--site-card-radius",Math.min(36,Math.max(0,Number(layout.radius)||18))+"px");
  root.style.setProperty("--site-section-space",Math.min(160,Math.max(40,Number(layout.spacing)||88))+"px");
  root.style.setProperty("--site-gallery-columns",String(Math.min(4,Math.max(1,Number(layout.columns)||3))));
  root.dataset.motion=["full","subtle","off"].includes(layout.motion)?layout.motion:"full";
  if(previewMode&&!document.getElementById("magedPreviewBanner")){
    const banner=document.createElement("div");
    banner.id="magedPreviewBanner";
    banner.className="maged-preview-banner";
    banner.innerHTML='<span>LOCAL DESIGN PREVIEW · NOT PUBLISHED</span><a href="/">Exit preview</a>';
    document.body.appendChild(banner);
  }
}

function applySiteName(name) {
  const rawName = String(name || "RO’YA").trim() || "RO’YA";
  const cleanName = rawName.toUpperCase() === "MAGED" ? "RO’YA" : rawName;
  document.title = `${cleanName} — Creative Visual Artist`;
  ["headerWordmark", "footerWordmark"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = "";
      el.append(document.createTextNode(cleanName));
      const dot = document.createElement("span");
      dot.textContent = ".";
      el.appendChild(dot);
    }
  });
  ["headerLogo", "footerLogo"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.alt = `${cleanName} Logo`;
  });
}

function applyLogo(logoUrl) {
  const brand = websiteSettings?.site_content?.brand || {};
  const scale = Math.min(2.2, Math.max(.8, Number(brand.logoScale || 150) / 100));
  const logoIds = [["headerLogo","headerWordmark"],["footerLogo","footerWordmark"],["heroBrandLogo",null]];
  logoIds.forEach(([imageId,textId]) => {
    const image=document.getElementById(imageId), wordmark=textId?document.getElementById(textId):null;
    if(!image)return;
    if(logoUrl && String(logoUrl).trim()){
      image.src=logoUrl;image.alt="RO’YA Logo";image.hidden=false;image.style.display="block";
      if(wordmark)wordmark.style.display="none";
      image.onerror=()=>{image.style.display="none";image.hidden=true;if(wordmark)wordmark.style.display="";};
    }else{
      image.removeAttribute("src");image.style.display="none";image.hidden=true;
      if(wordmark)wordmark.style.display="";
    }
  });
  const header=document.getElementById("headerLogo"),footer=document.getElementById("footerLogo");
  if(header){header.style.maxWidth=Math.min(220,176*scale)+"px";header.style.maxHeight=Math.min(68,56*scale)+"px";}
  if(footer){footer.style.maxWidth=Math.min(150,116*scale)+"px";footer.style.maxHeight=Math.min(48,36*scale)+"px";}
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
    applyLanguage();
  }
}


function applyBrandIdentity() {
  const brand = websiteSettings?.site_content?.brand || {};
  const colors = brand.colors || {};
  const root = document.documentElement;
  const requestedPreview = new URLSearchParams(window.location.search).get("previewTheme");
  const isNeonGlassPreview = requestedPreview === "neon-glass";
  const theme = isNeonGlassPreview ? "neon-glass" : (["luxury","neon-glass","neon-next","texture","glass"].includes(brand.theme) ? brand.theme : "luxury");
  root.dataset.theme = theme;

  // Preserve Neon Glass while allowing owner-controlled colors and typography.
  if (isNeonGlassPreview) root.dataset.previewTheme = "neon-glass";

  const safeColor = (value, fallback) => /^#[0-9a-f]{6}$/i.test(String(value || "")) ? value : fallback;
  const start = safeColor(colors.gradientStart, safeColor(colors.accent, "#c6a46a"));
  const end = safeColor(colors.gradientEnd, "#f0d7a6");
  const angle = Math.min(360,Math.max(0,Number(colors.gradientAngle ?? 120)));
  root.style.setProperty("--gold", safeColor(colors.accent, "#c6a46a"));
  root.style.setProperty("--gold-light", safeColor(colors.accentLight, "#dfc18a"));
  root.style.setProperty("--bg", safeColor(colors.background, "#0b0c0d"));
  root.style.setProperty("--text", safeColor(colors.text, "#f2f0eb"));
  root.style.setProperty("--heading-text", safeColor(colors.heading, "#f8f5ee"));
  root.style.setProperty("--muted", safeColor(colors.muted, "#aaa69d"));
  root.style.setProperty("--text-dark", safeColor(colors.darkText, "#151515"));
  root.style.setProperty("--button-text", safeColor(colors.buttonText, "#15120d"));
  root.style.setProperty("--link-color", safeColor(colors.link, safeColor(colors.accent, "#c6a46a")));
  root.style.setProperty("--brand-border", safeColor(colors.border, "#806b48"));
  root.style.setProperty("--line", "color-mix(in srgb, " + safeColor(colors.border, "#806b48") + " 42%, transparent)");
  root.style.setProperty("--line-soft", "color-mix(in srgb, " + safeColor(colors.border, "#806b48") + " 24%, transparent)");
  root.style.setProperty("--brand-gradient", "linear-gradient(" + angle + "deg," + start + "," + end + ")");
  root.classList.toggle("brand-gradient-active",colors.colorMode === "gradient");
  if (theme === "neon-next" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.gsap) {
    const gsap = window.gsap;
    gsap.killTweensOf(".hero-copy, .hero-showcase, .section-heading, .project-card");
    gsap.fromTo(".hero-copy", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: "power3.out", clearProps: "transform,opacity" });
    gsap.fromTo(".hero-showcase", { y: 34, opacity: 0, scale: .975 }, { y: 0, opacity: 1, duration: 1.1, delay: .12, ease: "power3.out", clearProps: "transform,opacity" });
    gsap.fromTo(".section-heading", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .12, ease: "power2.out", clearProps: "transform,opacity" });
  }
  const typography = brand.typography || {};
  const clampPercent = (value, fallback) => Math.min(150,Math.max(80,Number(value)||fallback))/100;
  root.style.setProperty("--type-heading-scale",String(clampPercent(typography.heading,110)));
  root.style.setProperty("--type-body-scale",String(clampPercent(typography.body,110)));
  root.style.setProperty("--type-small-scale",String(clampPercent(typography.small,105)));
  root.dataset.typeWeight = ["normal","bold","light"].includes(typography.weight) ? typography.weight : "normal";
  const allowedFonts = ["Playfair Display","Cormorant Garamond","DM Sans","Inter","Space Grotesk","Orbitron","Cairo","IBM Plex Mono"];
  const headingFont = allowedFonts.includes(typography.headingFont) ? typography.headingFont : "Playfair Display";
  const bodyFont = allowedFonts.includes(typography.bodyFont) ? typography.bodyFont : "DM Sans";
  root.style.setProperty("--serif", '"' + headingFont + '", Georgia, serif');
  root.style.setProperty("--sans", '"' + bodyFont + '", Arial, sans-serif');
  root.style.setProperty("--font-heading", '"' + headingFont + '", Georgia, serif');
  root.style.setProperty("--font-body", '"' + bodyFont + '", Arial, sans-serif');
  root.style.setProperty("--font-display", '"' + headingFont + '", Georgia, serif');
  root.style.setProperty("--font-ui", '"' + bodyFont + '", Arial, sans-serif');
  const scale = Math.min(2.2, Math.max(.8, Number(brand.logoScale || 150) / 100));
  root.style.setProperty("--brand-logo-scale", String(scale));
}

function applySiteBackground() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  hero.querySelectorAll(".hero-background-media,.hero-background-overlay").forEach(el => el.remove());
  const bg = websiteSettings?.site_content?.background || {};
  hero.dataset.heroLayout = bg.layout === "framed" ? "framed" : "fullscreen";
  hero.style.setProperty("--hero-bg-blur", Math.min(24, Math.max(0, Number(bg.blur) || 0)) + "px");
  if (!bg.url || bg.type === "none") return;
  const media = bg.type === "video" ? document.createElement("video") : document.createElement("img");
  media.className = "hero-background-media";
  media.src = bg.url;
  media.setAttribute("aria-hidden","true");
  if (bg.type === "video") { media.autoplay = true; media.muted = true; media.loop = true; media.playsInline = true; media.preload = "metadata"; }
  else { media.alt = ""; media.decoding = "async"; media.loading = "eager"; }
  media.addEventListener("error", () => console.warn("Hero background media could not be loaded. Check the media URL and storage access."));
  hero.dataset.hasCustomBackground = "true";
  hero.prepend(media);
  const overlay = document.createElement("div");
  overlay.className = "hero-background-overlay";
  const overlayStrength = Math.min(90, Math.max(0, Number(bg.overlay ?? 0))) / 100;
  overlay.style.background = "rgba(0,0,0," + overlayStrength + ")";
  hero.insertBefore(overlay, media.nextSibling);
}


function renderTeam() {
  const section = document.getElementById("team");
  const host = document.getElementById("teamGrid");
  if (!section || !host) return;
  const items = (websiteSettings?.site_content?.team || [])
    .filter(p => p && p.visible !== false && (p.name_en || p.name_ar))
    .sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));
  section.hidden = !items.length;
  if (!items.length) return;
  host.innerHTML = items.map(p => {
    const name = language === "ar" ? (p.name_ar || p.name_en) : (p.name_en || p.name_ar);
    const role = language === "ar" ? (p.role_ar || p.role_en) : (p.role_en || p.role_ar);
    const bio = language === "ar" ? (p.bio_ar || p.bio_en) : (p.bio_en || p.bio_ar);
    return '<article class="team-card">'+
      (p.photo ? '<div class="team-photo"><img src="'+escapeAttr(p.photo)+'" alt="'+escapeAttr(name)+'" loading="lazy"></div>' : '<div class="team-photo team-photo-empty"><span>M.</span></div>')+
      '<div class="team-copy"><h3>'+escapeHtml(name)+'</h3><p class="team-role">'+escapeHtml(role||"")+'</p>'+(bio?'<p class="team-bio">'+escapeHtml(bio)+'</p>':"")+'</div></article>';
  }).join("");
}

function renderReviews() {
  const section = document.getElementById("reviews");
  const host = document.getElementById("reviewsGrid");
  if (!section || !host) return;
  const items = (websiteSettings?.site_content?.reviews || [])
    .filter(p => p && p.visible !== false && p.name && (p.text_en || p.text_ar))
    .sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));
  section.hidden = !items.length;
  if (!items.length) return;
  host.innerHTML = items.map(p => {
    const quote = language === "ar" ? (p.text_ar || p.text_en) : (p.text_en || p.text_ar);
    const rating = Math.min(5,Math.max(1,Number(p.rating)||5));
    return '<article class="review-card"><div class="review-stars" aria-label="'+rating+' out of 5 stars">'+
      Array.from({length:5},(_,i)=>'<span class="'+(i<rating?'filled':'')+'">★</span>').join("")+
      '</div><blockquote>'+escapeHtml(quote)+'</blockquote><div class="review-client"><strong>'+escapeHtml(p.name)+'</strong>'+
      (p.company?'<span>'+escapeHtml(p.company)+'</span>':"")+'</div></article>';
  }).join("");
}

function renderPartners() {
  const section = document.getElementById("partners");
  const host = document.getElementById("partnersGrid");
  if (!section || !host) return;
  const items = (websiteSettings?.site_content?.partners || [])
    .filter(p => p && p.visible !== false && p.name)
    .sort((a,b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  section.hidden = !items.length;
  if (!items.length) return;
  host.innerHTML = items.map(p =>
    '<div class="partner-logo-card">' +
    (p.logo ? '<img src="' + escapeAttr(p.logo) + '" alt="' + escapeAttr(p.name) + '" loading="lazy">' : '') +
    '<span>' + escapeHtml(p.name) + '</span></div>'
  ).join("");
}


/* =========================
   SOCIAL LINKS, LOCAL CLOCK & CLIENT PORTAL
========================= */
const socialSvg = {
 instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>',
 facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h4V4h-4a5 5 0 0 0-5 5v3H6v4h3v4h4v-4h4l1-4h-5V9a1 1 0 0 1 1-1Z"/></svg>',
 linkedin:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7h.01M12 17v-4a3 3 0 0 1 6 0v4M12 10v7"/></svg>',
 youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></svg>',
 tiktok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11a4 4 0 1 1-4-4M14 3c.5 3 2.5 5 6 5"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 4 16 16M20 4 4 20"/></svg>',
 telegram:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 3-7.2 18-3.6-7.2L3 10.2 21 3Z"/><path d="m10.2 13.8 5.1-5.1"/></svg>',
 snapchat:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c-3 0-4.7 2.2-4.7 5.1 0 1.2.2 2.3-.1 3.3-.3 1-1.4 1.8-2.7 2.2-.6.2-.5 1 .1 1.2l2 .6c.4.1.7.5.8.9.2.8 1 1.3 2 1.1.8-.2 1.7-.1 2.6.8.9-.9 1.8-1 2.6-.8 1 .2 1.8-.3 2-1.1.1-.4.4-.8.8-.9l2-.6c.6-.2.7-1 .1-1.2-1.3-.4-2.4-1.2-2.7-2.2-.3-1-.1-2.1-.1-3.3C16.7 5.2 15 3 12 3Z"/></svg>',
 pinterest:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-3.3 17.4c-.1-1.5 0-3.1.4-4.5l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.3-2.5 3.3-5.4 0-2.2-1.5-3.9-4.2-3.9-3.1 0-5 2.3-5 4.9 0 .9.3 1.8.8 2.3.2.3.3.4.2.7l-.2.9c-.1.3-.3.4-.6.3-1.4-.6-2-2.2-2-4 0-3 2.5-6.6 7.5-6.6 4 0 6.6 2.9 6.6 6.1 0 4.2-2.3 7.4-5.7 7.4-1.1 0-2.1-.6-2.5-1.3l-.7 2.8c-.3 1-.8 2-1.3 2.8A9 9 0 1 0 12 3Z"/></svg>',
 threads:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20c-4.7 0-7.5-3.2-7.5-8S7.3 4 12 4c3.7 0 6 1.8 6.8 5.1M8.5 10.2c1.2-1.2 3.2-1.5 5.2-.7 2 .8 3.1 2.6 3.1 4.6 0 2.4-1.5 4-3.9 4-2 0-3.4-1.1-3.4-2.8 0-1.5 1.2-2.5 3-2.5 2.1 0 3.7.8 4.8 2.2"/></svg>',
 twitch:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h17v12l-5 5h-4l-3 2v-2H4V3Z"/><path d="M9 7v5m6-5v5"/></svg>',
 vimeo:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 7c-.1 3.1-2.3 7.3-6.6 12.5-2.2 2.7-4.1 4-5.7 4-1 0-1.9-.9-2.6-2.8L3.8 12C3 9.1 2.2 8.5 1 9.7l-1 1.3-.9-1.2C1.8 6.5 4.2 4.6 6.2 4.5c1.6-.2 2.6 1 3.1 3.5l1.4 7.3c.5 2.4 1 3.6 1.7 3.6.5 0 1.3-.8 2.2-2.5.9-1.7 1.4-3 1.5-3.9.1-1.5-.5-2.2-1.8-2.2-.6 0-1.2.1-1.8.4 1.2-4 3.4-5.9 6.6-5.8 2.4.1 3.5 1.7 3.4 4.1Z"/></svg>',
 whatsapp:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c.5 2.5 2 4 4.5 5l1.2-1.2 2 1c-.3 1.5-1.4 2.2-2.7 2-3.8-.7-6.5-3.4-7.2-7.2-.2-1.3.5-2.4 2-2.7l1 2Z"/></svg>',
 behance:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h7a3 3 0 0 1 0 6H3zm0 6h8a3 3 0 0 1 0 6H3zM15 7h6M14 14h8a4 4 0 0 0-8 0Zm0 0a4 4 0 0 0 8 2"/></svg>',
 website:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>'
};
function renderSocialLinks(){
 const host=document.getElementById("footerSocials"); if(!host)return;
 const mode=websiteSettings?.site_content?.identity_mode||"dual";
 const links=(websiteSettings?.site_content?.socials||[]).filter(x=>x&&x.url&&x.visible!==false&&/^https:\/\//i.test(x.url)&& (mode==="dual" || (mode==="personal" ? (x.account_type||"personal")==="personal" : (x.account_type||"personal")!=="personal")));
 host.innerHTML=links.map(x=>{const key=Object.hasOwn(socialSvg,x.icon)?x.icon:"website";const icon=x.icon_url&&/^https:\/\//i.test(x.icon_url)?'<img src="'+escapeAttr(x.icon_url)+'" alt="" loading="lazy">':socialSvg[key];return '<a class="social-icon-link" href="'+escapeAttr(x.url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+escapeAttr(x.label||x.platform||key)+'" title="'+escapeAttr(x.label||x.platform||key)+'" data-account-type="'+escapeAttr(x.account_type||"personal")+'">'+icon+'</a>';}).join("");
}
function updateFooterClock(){
 const now=new Date(), dateEl=document.getElementById("footerDate"), clockEl=document.getElementById("footerClock");
 if(!dateEl||!clockEl)return;
 const zone="Asia/Dubai";
 const dateOptions={timeZone:zone,day:"numeric",month:"long",year:"numeric"};
 dateEl.textContent=language==="ar"
  ?new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",dateOptions).format(now)
  :new Intl.DateTimeFormat("en-GB",{...dateOptions,calendar:"gregory"}).format(now);
 clockEl.textContent=new Intl.DateTimeFormat(language==="ar"?"ar-AE":"en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit",hour12:true}).format(now);
}
let clientCoordinates=null;
let activeClientSession=null;
const portal=document.getElementById("clientPortalDialog");
const drawerBackdrop=document.getElementById("clientDrawerBackdrop");
function portalStatus(message,isError=false){const el=document.getElementById("clientPortalStatus");if(el){el.textContent=message;el.style.color=isError?"#ff9c91":"var(--gold-light)";}}
function openClientDrawer(){
 if(!portal)return;
 portal.classList.add("is-open");portal.setAttribute("aria-hidden","false");
 if(drawerBackdrop)drawerBackdrop.hidden=false;
 document.body.classList.add("client-drawer-open");portalStatus("");
 if(!supabase){portalStatus(language==="ar"?"خدمة الحسابات غير مهيأة حالياً. يمكنك التواصل معنا مباشرة.":"Account service is not configured yet. You can contact us directly.",true);return;}
 supabase.auth.getSession().then(({data:{session}})=>{
  const account=document.getElementById("clientPortalAccount");
  if(session){syncClientAuthUI(session);}
  else{account.hidden=true;setClientTab("register");}
 });
}
function closeClientDrawer(){
 portal?.classList.remove("is-open");portal?.setAttribute("aria-hidden","true");
 if(drawerBackdrop)drawerBackdrop.hidden=true;
 document.body.classList.remove("client-drawer-open");
}
function renderClientOffer(){
 const offer=websiteSettings?.site_content?.client_offer||{};
 const enabled=offer.enabled!==false;
 const cta=document.getElementById("clientFloatingCta");
 const footerCta=document.getElementById("clientPortalOpen");
 if(cta)cta.hidden=!enabled;
 if(footerCta)footerCta.hidden=!enabled;
 const pick=(key,fallback)=>String(offer[key+"_"+language]||offer[key+"_ar"]||offer[key+"_en"]||fallback);
 const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
 set("clientOfferBadge",pick("badge",language==="ar"?"عرض خاص":"SPECIAL OFFER"));
 set("clientOfferTitle",pick("title",language==="ar"?"أول عمل مجاناً":"Your first project is on us"));
 set("clientOfferDescription",pick("description",language==="ar"?"ابدأ مشروعك معنا واستفد من عرضنا الترحيبي للعملاء الجدد.":"Start your next creative project with a welcome offer for new clients."));
 set("clientOfferTerms",pick("terms",language==="ar"?"تطبق الشروط والأحكام — تواصل معنا لمعرفة التفاصيل.":"Terms apply. Contact us for eligibility and details."));
 set("clientOfferContact",pick("button",language==="ar"?"اطلب عرضك الآن":"Claim your offer"));
 const contact=document.getElementById("clientOfferContact");
 if(contact){const url=offer.url||"https://wa.me/971567123941";contact.href=/^https:\/\//i.test(url)?url:"#contact";}
}
function setClientTab(tab){
 document.querySelectorAll("[data-client-tab]").forEach(b=>b.classList.toggle("active",b.dataset.clientTab===tab));
 const reg=document.getElementById("clientRegisterForm"),login=document.getElementById("clientLoginForm");
 if(reg)reg.hidden=tab!=="register";if(login)login.hidden=tab!=="login";portalStatus("");
}
["clientPortalOpen","clientFloatingCta"].forEach(id=>document.getElementById(id)?.addEventListener("click",openClientDrawer));

/* Drag the floating client CTA anywhere in the viewport; remember its position. */
(()=>{
 const button=document.getElementById("clientFloatingCta");if(!button)return;
 const storageKey="maged-client-cta-position";
 let startX=0,startY=0,originX=0,originY=0,moved=false,suppressClick=false;
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 const place=(x,y)=>{
  const rect=button.getBoundingClientRect();
  const left=clamp(x,8,Math.max(8,innerWidth-rect.width-8));
  const top=clamp(y,8,Math.max(8,innerHeight-rect.height-8));
  button.style.inset="auto";button.style.right="auto";button.style.bottom="auto";
  button.style.left=left+"px";button.style.top=top+"px";
  return {x:left,y:top};
 };
 try{const saved=JSON.parse(localStorage.getItem(storageKey)||"null");if(saved&&Number.isFinite(saved.x)&&Number.isFinite(saved.y)){requestAnimationFrame(()=>place(saved.x,saved.y));}}catch{}
 button.addEventListener("pointerdown",event=>{
  if(event.button!==0||button.hidden)return;
  const r=button.getBoundingClientRect();startX=event.clientX;startY=event.clientY;originX=r.left;originY=r.top;moved=false;
  button.setPointerCapture?.(event.pointerId);
 });
 button.addEventListener("pointermove",event=>{
  if(!button.hasPointerCapture?.(event.pointerId))return;
  const dx=event.clientX-startX,dy=event.clientY-startY;
  if(!moved&&Math.hypot(dx,dy)<5)return;
  moved=true;button.classList.add("is-dragging");place(originX+dx,originY+dy);
 });
 const finish=event=>{
  if(!button.hasPointerCapture?.(event.pointerId))return;
  if(moved){const r=button.getBoundingClientRect();try{localStorage.setItem(storageKey,JSON.stringify({x:r.left,y:r.top}));}catch{}suppressClick=true;setTimeout(()=>{suppressClick=false;},350);}
  button.classList.remove("is-dragging");
  try{button.releasePointerCapture(event.pointerId);}catch{}
 };
 button.addEventListener("pointerup",finish);button.addEventListener("pointercancel",finish);
 button.addEventListener("click",event=>{if(suppressClick){event.preventDefault();event.stopImmediatePropagation();suppressClick=false;}},true);
 addEventListener("resize",()=>{if(button.style.left){const r=button.getBoundingClientRect();place(r.left,r.top);}});
})();
document.getElementById("clientPortalClose")?.addEventListener("click",closeClientDrawer);
drawerBackdrop?.addEventListener("click",closeClientDrawer);
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeClientDrawer();});
portal?.querySelectorAll("[data-client-tab]").forEach(b=>b.addEventListener("click",()=>setClientTab(b.dataset.clientTab)));
document.getElementById("clientLocationButton")?.addEventListener("click",()=>{
 const statusEl=document.getElementById("clientLocationStatus");
 if(!navigator.geolocation){if(statusEl)statusEl.textContent=language==="ar"?"المتصفح لا يدعم تحديد الموقع.":"Geolocation is unavailable.";return;}
 if(statusEl)statusEl.textContent=language==="ar"?"بانتظار إذن المتصفح…":"Waiting for browser permission…";
 navigator.geolocation.getCurrentPosition(pos=>{clientCoordinates={latitude:pos.coords.latitude,longitude:pos.coords.longitude};if(statusEl)statusEl.textContent=language==="ar"?"تم تحديد الموقع بموافقتك.":"Location shared with your permission.";},()=>{if(statusEl)statusEl.textContent=language==="ar"?"لم تتم مشاركة الموقع.":"Location was not shared.";},{enableHighAccuracy:false,timeout:10000,maximumAge:300000});
});
document.getElementById("clientRegisterForm")?.addEventListener("submit",async event=>{
 event.preventDefault();if(!supabase){portalStatus("Account service unavailable.",true);return;}
 const button=event.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
 const name=document.getElementById("clientName").value.trim(),email=document.getElementById("clientEmail").value.trim(),phone=document.getElementById("clientPhone").value.trim(),password=document.getElementById("clientPassword").value,consent=document.getElementById("clientMarketingConsent").checked;
 try{
  const {data,error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name,phone,marketing_consent:consent,location:clientCoordinates}}});
  if(error)throw error;
  portalStatus(data.session?(language==="ar"?"تم إنشاء حسابك بنجاح.":"Your account is ready."): (language==="ar"?"أرسلنا رابط تأكيد إلى بريدك الإلكتروني لإكمال التسجيل.":"Check your email to confirm your account."));
  if(data.session){document.getElementById("clientRegisterForm").hidden=true;document.getElementById("clientPortalAccount").hidden=false;document.getElementById("clientPortalAccountText").textContent=email;}
 }catch(error){portalStatus(error.message||"Could not create account.",true);}finally{button.disabled=false;}
});
document.getElementById("clientLoginForm")?.addEventListener("submit",async event=>{
 event.preventDefault();if(!supabase)return;const button=event.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
 try{const {data,error}=await supabase.auth.signInWithPassword({email:document.getElementById("clientLoginEmail").value.trim(),password:document.getElementById("clientLoginPassword").value});if(error)throw error;document.getElementById("clientLoginForm").hidden=true;document.getElementById("clientRegisterForm").hidden=true;document.getElementById("clientPortalAccount").hidden=false;document.getElementById("clientPortalAccountText").textContent=data.user.email;portalStatus(language==="ar"?"تم تسجيل الدخول.":"You are signed in.");}
 catch(error){portalStatus(error.message||"Sign in failed.",true);}finally{button.disabled=false;}
});
document.querySelectorAll("[data-auth-provider]").forEach(button=>button.addEventListener("click",async()=>{
 if(!supabase){portalStatus(language==="ar"?"خدمة تسجيل الدخول غير متاحة حالياً.":"Sign-in service is unavailable.",true);return;}
 const provider=button.dataset.authProvider;
 button.disabled=true;portalStatus(language==="ar"?"جاري تحويلك لتسجيل الدخول…":"Redirecting to sign in…");
 try{
  const {error}=await supabase.auth.signInWithOAuth({provider,options:{redirectTo:window.location.origin+window.location.pathname}});
  if(error)throw error;
 }catch(error){portalStatus(error.message||"Social sign-in failed.",true);button.disabled=false;}
}));
function clientLabel(ar,en){return language==="ar"?ar:en;}
function clientStatusLabel(status){
 const labels={new:clientLabel("جديد","New"),reviewing:clientLabel("قيد المراجعة","Under review"),in_progress:clientLabel("قيد التنفيذ","In progress"),completed:clientLabel("مكتمل","Completed"),cancelled:clientLabel("ملغي","Cancelled")};
 return labels[status]||labels.new;
}
function setClientView(view){
 document.querySelectorAll("[data-client-view]").forEach(button=>button.classList.toggle("active",button.dataset.clientView===view));
 document.querySelectorAll(".client-view-panel").forEach(panel=>panel.hidden=panel.dataset.clientPanel!==view);
}
function renderClientRequests(requests){
 const list=document.getElementById("clientRequestsList"),count=document.getElementById("clientRequestCount");if(!list)return;if(count)count.textContent=String(requests.length);
 if(!requests.length){list.textContent=clientLabel("لا توجد طلبات بعد","No requests yet");return;}
 list.innerHTML=requests.map(item=>{const fs=(item._signed||[]).map(v=>'<a href="'+escapeAttr(v.url)+'" target="_blank" rel="noopener">'+escapeHtml(v.name)+' ↓</a>').join(""),ls=(item.delivery_links||[]).map(v=>'<a href="'+escapeAttr(v)+'" target="_blank" rel="noopener">'+escapeHtml(v)+' ↗</a>').join(""),delivery=item.status==="completed"&&(item.delivery_message||fs||ls)?'<section class="client-request-delivery"><h4>'+clientLabel("تم تسليم مشروعك","Project delivered")+'</h4><p>'+escapeHtml(item.delivery_message||"")+'</p>'+fs+ls+'</section>':"";
 return '<article class="client-request-item"><h4>'+escapeHtml(item.title||"")+'</h4><span class="client-request-status status-'+escapeAttr(item.status||"new")+'">'+escapeHtml(clientStatusLabel(item.status))+'</span><p>'+escapeHtml(item.details||"")+'</p>'+(item.admin_note?'<p>'+escapeHtml(item.admin_note)+'</p>':'')+delivery+'</article>';}).join("");
}
async function loadClientDashboard(session){
 if(!session||!supabase)return;
 activeClientSession=session;
 const user=session.user||{},meta=user.user_metadata||{};
 const fallbackName=meta.full_name||meta.name||user.email?.split("@")[0]||clientLabel("عميل MAGED","MAGED Client");
 const avatar=meta.avatar_url||meta.picture||"";
 const nameNode=document.getElementById("clientDashboardName"),emailNode=document.getElementById("clientDashboardEmail"),avatarNode=document.getElementById("clientDashboardAvatar");
 if(nameNode)nameNode.textContent=fallbackName;
 if(emailNode)emailNode.textContent=user.email||"";
 const profileEmail=document.getElementById("clientProfileEmail");if(profileEmail)profileEmail.value=user.email||"";
 if(avatarNode){if(avatar){avatarNode.src=avatar;avatarNode.hidden=false;}else{avatarNode.removeAttribute("src");avatarNode.hidden=true;}}
 const accountText=document.getElementById("clientPortalAccountText");if(accountText)accountText.textContent=user.email||fallbackName;
 const {data:profile,error:profileError}=await supabase.from("client_profiles").select("*").eq("user_id",user.id).maybeSingle();
 if(profileError){portalStatus(clientLabel("لتفعيل مساحة العميل، طبّق تحديث قاعدة البيانات من ملف supabase-schema.sql.","Apply the database update from supabase-schema.sql to activate the client space."),true);return;}
 let currentProfile=profile;
 if(!currentProfile){
  const {data:created,error}=await supabase.from("client_profiles").upsert({user_id:user.id,full_name:fallbackName,phone:meta.phone||""},{onConflict:"user_id"}).select().single();
  if(error){portalStatus(error.message,true);return;}currentProfile=created;
 }
 const nameInput=document.getElementById("clientProfileName"),phoneInput=document.getElementById("clientProfilePhone"),companyInput=document.getElementById("clientProfileCompany");
 if(nameInput)nameInput.value=currentProfile.full_name||fallbackName;
 if(phoneInput)phoneInput.value=currentProfile.phone||meta.phone||"";
 if(companyInput)companyInput.value=currentProfile.company||"";
 const {data:requests,error:requestError}=await supabase.from("client_requests").select("*").eq("user_id",user.id).order("created_at",{ascending:false});
 if(requestError){portalStatus(requestError.message,true);return;}
 for(const r of requests||[]){r._signed=[];if(r.status==="completed")for(const file of r.delivery_files||[]){const {data,error}=await supabase.storage.from("client-deliveries").createSignedUrl(file.path,3600);if(!error&&data?.signedUrl)r._signed.push({name:file.name,url:data.signedUrl});}}
 renderClientRequests(requests||[]);
 const total=document.getElementById("clientRequestCountOverview");if(total)total.textContent=String((requests||[]).length);
 const latest=document.getElementById("clientLatestRequest");if(latest)latest.textContent=requests?.[0]?.title||clientLabel("لا توجد طلبات بعد","No requests yet");const latestStatus=document.getElementById("clientLatestStatus");if(latestStatus){const status=requests?.[0]?.status||"";latestStatus.textContent=status?clientStatusLabel(status):clientLabel("لا توجد حالة بعد","No status yet");latestStatus.className="client-request-status client-latest-status"+(status?" status-"+status:"");latestStatus.hidden=!status;}
 const welcome=document.getElementById("clientDashboardGreeting");if(welcome)welcome.textContent=clientLabel("مرحباً، ","Welcome, ")+((currentProfile.full_name||fallbackName).split(" ")[0]);
 const dashboard=document.getElementById("clientDashboard");if(dashboard)dashboard.hidden=false;
}
function updateClientCtaLabels(session=activeClientSession){
  const signedIn=!!session;
  const label=language==="ar"?(signedIn?"الملف الشخصي":"كن عميلاً"):(signedIn?"My Profile":"Become a client");
  document.querySelectorAll('[data-i18n="clientCta"]').forEach(el=>{el.textContent=label;});
}
function syncClientAuthUI(session){
 const register=document.getElementById("clientRegisterForm"),login=document.getElementById("clientLoginForm"),account=document.getElementById("clientPortalAccount"),social=document.querySelector(".client-social-auth"),tabs=document.querySelector(".client-portal-tabs");
 const accountText=document.getElementById("clientPortalAccountText");
 activeClientSession=session||null;
 if(session){
  if(register)register.hidden=true;
  if(login)login.hidden=true;
  if(account)account.hidden=false;
  if(social)social.hidden=true;
  if(tabs)tabs.hidden=true;
  if(accountText)accountText.textContent=session.user.email||session.user.user_metadata?.full_name||session.user.user_metadata?.name||"Signed in";
  window.setTimeout(()=>loadClientDashboard(session).catch(error=>portalStatus(error.message,true)),0);
 }else{
  if(account)account.hidden=true;
  if(social)social.hidden=false;
  if(tabs)tabs.hidden=false;
  if(register&&login){register.hidden=false;login.hidden=true;}
  const dashboard=document.getElementById("clientDashboard");
  if(dashboard)dashboard.hidden=true;
 }
}
supabase?.auth.onAuthStateChange((event,session)=>{
 if(event==="SIGNED_IN"&&session){
  syncClientAuthUI(session);
  portalStatus(language==="ar"?"تم تسجيل الدخول بنجاح.":"You are signed in.");
 }else if(event==="SIGNED_OUT"){
  syncClientAuthUI(null);
  portalStatus(language==="ar"?"تم تسجيل الخروج.":"You are signed out.");
 }else if(event==="INITIAL_SESSION"||event==="TOKEN_REFRESHED"){
  syncClientAuthUI(session);
 }
});
// Supabase redirects back to this page after OAuth. Surface provider/configuration
// errors instead of leaving the visitor with a silently failed sign-in.
(()=>{
 const params=new URLSearchParams(window.location.search);
 const oauthError=params.get("error_description")||params.get("error");
 if(oauthError){
  const readable=oauthError.replace(/\+/g," ").slice(0,240);
  portalStatus(language==="ar"?"تعذر تسجيل الدخول عبر الحساب الاجتماعي: "+readable:"Social sign-in could not be completed: "+readable,true);
  if(portal){portal.classList.add("is-open");portal.setAttribute("aria-hidden","false");if(drawerBackdrop)drawerBackdrop.hidden=false;document.body.classList.add("client-drawer-open");}
  params.delete("error");params.delete("error_description");
  const cleanUrl=window.location.pathname+(params.toString()?"?"+params.toString():"")+window.location.hash;
  window.history.replaceState({},document.title,cleanUrl);
 }
})();
supabase?.auth.getSession().then(({data,error})=>{
 if(error){portalStatus(error.message,true);return;}
 syncClientAuthUI(data.session);
});
document.querySelectorAll("[data-client-view]").forEach(button=>button.addEventListener("click",()=>setClientView(button.dataset.clientView)));
document.getElementById("clientRequestForm")?.addEventListener("submit",async event=>{
 event.preventDefault();if(!supabase||!activeClientSession)return;
 const form=event.currentTarget,button=form.querySelector('button[type="submit"]');button.disabled=true;
 const payload={user_id:activeClientSession.user.id,title:document.getElementById("clientRequestTitle").value.trim(),service:document.getElementById("clientRequestService").value,details:document.getElementById("clientRequestDetails").value.trim(),budget:document.getElementById("clientRequestBudget").value,status:"new"};
 try{const {data:created,error}=await supabase.from("client_requests").insert(payload).select("id").single();if(error)throw error;form.reset();await loadClientDashboard(activeClientSession);setClientView("requests");portalStatus(clientLabel("تم إرسال طلبك بنجاح. حنتواصل معاك قريب.","Your request was submitted. We'll be in touch soon."));try{const {data:{session}}=await supabase.auth.getSession();await sendRoyaEmailNotification("request_received",created.id,session?.access_token);}catch(emailError){console.warn("RO'YA email notification:",emailError.message);portalStatus(clientLabel("تم استلام طلبك، لكن تعذر إرسال رسالة التأكيد لبريدك حالياً. فريقنا حيتابع طلبك.","Your request was received, but we could not send the confirmation email. Our team will still follow up."),true);}}
 catch(error){portalStatus(error.message||clientLabel("تعذر إرسال الطلب.","Could not submit request."),true);}
 finally{button.disabled=false;}
});
document.getElementById("clientProfileForm")?.addEventListener("submit",async event=>{
 event.preventDefault();if(!supabase||!activeClientSession)return;
 const form=event.currentTarget,button=form.querySelector('button[type="submit"]');button.disabled=true;
 const payload={user_id:activeClientSession.user.id,full_name:document.getElementById("clientProfileName").value.trim(),phone:document.getElementById("clientProfilePhone").value.trim(),company:document.getElementById("clientProfileCompany").value.trim(),updated_at:new Date().toISOString()};
 try{const {error}=await supabase.from("client_profiles").upsert(payload,{onConflict:"user_id"});if(error)throw error;await loadClientDashboard(activeClientSession);portalStatus(clientLabel("تم تحديث بياناتك.","Your profile was updated."));}
 catch(error){portalStatus(error.message,true);}
 finally{button.disabled=false;}
});
document.getElementById("clientLogoutButton")?.addEventListener("click",async()=>{const {error}=await supabase.auth.signOut();if(error){portalStatus(error.message,true);return;}document.getElementById("clientPortalAccount").hidden=true;setClientTab("register");portalStatus(language==="ar"?"تم تسجيل الخروج.":"Signed out.");});

/* =========================
   LANGUAGE
========================= */

function applyLanguage() {
  const t = localizedTranslations();

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  renderClientOffer();
  const languageToggle = document.querySelector("#languageToggle");

  if (languageToggle) {
    languageToggle.textContent =
      language === "ar" ? "English" : "العربية";
  }

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;

    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // تطبيق النصوص التي يتحكم فيها المدير من لوحة الإدارة.
  applyWebsiteSettings();
  updateClientCtaLabels(activeClientSession);

  const emailLink = document.querySelector("#contactEmail");
  const phoneLink = document.querySelector("#contactPhone");
  const whatsappLink = document.querySelector("#contactWhatsApp");

  if (emailLink) {
    emailLink.href = CONTACT_EMAIL
      ? `mailto:${CONTACT_EMAIL}`
      : "#contact";
  }

  if (phoneLink) {
    phoneLink.href = CONTACT_PHONE
      ? `tel:${CONTACT_PHONE}`
      : "#contact";

    phoneLink.textContent = CONTACT_PHONE || "";
  }

  if (whatsappLink) {
    whatsappLink.href = WHATSAPP_PHONE
      ? `https://wa.me/${WHATSAPP_PHONE}`
      : "#contact";
  }

  const year = document.querySelector("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const searchInput = document.getElementById("projectSearch");
  if (searchInput) searchInput.placeholder = t.searchProjects || "Search projects…";
  renderSocialLinks();
  updateFooterClock();
  renderProjects();
}

document.querySelector("#languageToggle")?.addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";

  localStorage.setItem("maged-language", language);

  applyLanguage();
});

/* =========================
   PROJECT CATEGORIES
========================= */

const categoryIcons = {
  video: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="6.5" width="18" height="19" rx="3"/><path d="m21.5 13 7-4v14l-7-4"/><path d="M9 12h7M9 16h4"/></svg>',
  motion: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M16 2.8 19 12l9.2 4-9.2 3L16 28.2 13 19l-9.2-3 9.2-4L16 2.8Z"/><path d="m25.5 2 .9 3.1 3.1 1.1-3.1.9-.9 3.1-.9-3.1-3.1-.9 3.1-1.1.9-3.1Z"/></svg>',
  design: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="m5 23.5 2.2-7.1L21.7 2a3.5 3.5 0 0 1 5 5L12.2 21.5 5 23.5Z"/><path d="m18.8 5 5 5M5 23.5l-1.5 5 5-1.5M19 26h9M23.5 21.5v9"/></svg>',
  photo: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h6l2.3-3.5h7.4L22 10h6v17H4V10Z"/><circle cx="16" cy="18" r="5.4"/><path d="M24 13h.01"/></svg>'
};

function categoryIcon(category) {
  const experience = document.documentElement.dataset.experience || "classic";
  const name = ["video","motion","design","photo"].includes(category) ? category : "design";
  const icons = {
    neon: {
      video: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="bevel"><path d="M4 7h17v18H4zM21 12l7-4v16l-7-4z"/><path d="M9 12h7M9 17h4"/></svg>',
      motion: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="bevel"><path d="m16 2 3 10 11 4-11 4-3 10-3-10L2 16l11-4 3-10Z"/><path d="m25 2 1 4 4 1-4 1-1 4-1-4-4-1 4-1 1-4Z"/></svg>',
      design: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="bevel"><path d="m5 25 3-9L22 2l8 8-14 14-11 3Z"/><path d="m18 6 8 8M5 25l-2 5 6-2"/></svg>',
      photo: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="bevel"><path d="M3 10h7l3-4h7l3 4h6v18H3z"/><circle cx="16" cy="19" r="5"/><path d="M24 14h2"/></svg>'
    },
    framo: {
      video: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="19" height="20" rx="4"/><path d="m22 13 7-4v14l-7-4z"/></svg>',
      motion: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3v7M16 22v7M3 16h7M22 16h7"/><circle cx="16" cy="16" r="6"/><circle cx="16" cy="16" r="2"/></svg>',
      design: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 23 3-8L22 2l8 8-14 14-11 3z"/><path d="m18 6 8 8"/></svg>',
      photo: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="26" height="19" rx="4"/><path d="m10 8 2-4h8l2 4"/><circle cx="16" cy="18" r="5"/></svg>'
    },
    signature: {
      video: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M3 5h19v22H3zM22 12l8-5v18l-8-5z"/></svg>',
      motion: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="m16 1 4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/></svg>',
      design: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="m4 24 4-9L22 1l9 9-14 14-13 5z"/></svg>',
      photo: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M2 9h7l3-4h8l3 4h7v21H2z"/><circle cx="16" cy="19" r="6" fill="#f0eee5"/></svg>'
    }
  };
  return icons[experience]?.[name] || categoryIcons[name] || categoryIcons.design;
}

function mediaTypeIcon(type) {
  const icons = {
    video: categoryIcon("video"),
    youtube: categoryIcon("video"),
    drive: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="m11 4-9 16 5 8 9-16-5-8ZM11 4h10l9 16H20L11 4ZM7 28h18l5-8H12l-5 8Z"/></svg>',
    image: categoryIcon("photo"),
    photo: categoryIcon("photo"),
    pdf: '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h12l7 7V28H7V3.5Z"/><path d="M19 3.5v7h7M11 17h11M11 21h8M11 25h5"/></svg>'
  };
  return icons[String(type || "").toLowerCase()] || categoryIcon("design");
}

function addFilterIcons() {
  document.querySelectorAll(".filter-button").forEach(button => {
    const category = button.dataset.category;
    const icon = category === "all"
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>'
      : categoryIcon(category);
    const existing = button.querySelector(".filter-icon");
    if (existing) existing.innerHTML = icon;
    else button.insertAdjacentHTML("afterbegin", '<span class="filter-icon">' + icon + '</span>');
  });
}

function categoryLabel(category) {
  const t = localizedTranslations();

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
  addFilterIcons();

  let list = window.magedProjects || [];

  if (activeCategory !== "all") {
    list = list.filter(p => p.category === activeCategory);
  }
  if (projectSearchQuery) {
    const query = projectSearchQuery.toLocaleLowerCase();
    list = list.filter(p => [p.title, p.title_ar, p.description, p.description_ar, p.category]
      .some(value => String(value || "").toLocaleLowerCase().includes(query)));
  }

  const count = document.getElementById("projectResultCount");
  if (count) count.textContent = `${list.length} ${t.resultsLabel || "projects"}`;
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">${projectSearchQuery ? (t.searchEmpty || t.noProjects) : t.noProjects}</div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const title =
      language === "ar" && p.title_ar
        ? p.title_ar
        : p.title;

    const galleryItemsForCover = projectMediaItems(p);
    const coverUrl = safeHttpsUrl(p.cover_url || "");
    const previewItems = galleryItemsForCover.slice(0, 3);
    const previewTile = item => item.type === "image"
      ? `<span class="project-preview-tile"><img src="${escapeAttr(item.url)}" alt="" loading="lazy"></span>`
      : item.type === "video"
        ? `<span class="project-preview-tile"><video src="${escapeAttr(item.url)}" muted playsinline preload="metadata"></video><i>▶</i></span>`
        : `<span class="project-preview-tile project-preview-link"><i>↗</i></span>`;
    const cover = coverUrl
      ? `<img src="${escapeAttr(coverUrl)}" alt="${escapeAttr(title)}" loading="lazy">`
      : galleryItemsForCover.length > 1
        ? `<div class="project-preview-stack" aria-label="${galleryItemsForCover.length} project media files">${previewItems.map(previewTile).join("")}<span class="project-preview-total">+${galleryItemsForCover.length}</span></div>`
        : galleryItemsForCover[0]?.type === "video"
          ? `<video src="${escapeAttr(galleryItemsForCover[0].url)}" muted playsinline preload="metadata" aria-label="${escapeAttr(title)}"></video>`
          : galleryItemsForCover[0]?.type === "image"
            ? `<img src="${escapeAttr(galleryItemsForCover[0].url)}" alt="${escapeAttr(title)}" loading="lazy">`
            : `<span class="project-placeholder">RO'YA</span>`;

    const mediaIcon = `<span class="media-type-mark" title="${escapeAttr(categoryLabel(p.category))}">${mediaTypeIcon(p.media_type)}</span>`;

    const category = ["video", "motion", "design", "photo"].includes(p.category) ? p.category : "design";
    const mediaType = ["youtube", "drive", "video", "image", "embed"].includes(p.media_type) ? p.media_type : "image";

    return `
      <article class="project-card" data-id="${escapeAttr(p.id)}" data-category="${category}" data-media-type="${mediaType}" role="button" tabindex="0" aria-label="${escapeAttr(title || "Untitled project")} — ${escapeAttr(t.openProject)}">
        <div class="project-thumb">
          ${cover}
          ${mediaIcon}
          ${galleryItemsForCover.length > 1 ? '<span class="project-media-count">' + galleryItemsForCover.length + ' MEDIA</span>' : ''}
          <span class="project-open-hint" aria-hidden="true">↗</span>
        </div>
        <div class="project-info">
          <span class="project-category">${categoryLabel(p.category)}</span>
          <h3>${escapeHtml(title || "Untitled project")}</h3>
          <span class="project-view-link">${escapeHtml(t.openProject)} <span aria-hidden="true">↗</span></span>
        </div>
      </article>
    `;
  }).join("");

  const displayConfig = websiteSettings?.site_content?.project_display || {};
  const displayView = ["coverflow","slider","filmstrip","grid"].includes(displayConfig.view) ? displayConfig.view : "coverflow";
  const displayEffect = ["cinematic","soft","flat"].includes(displayConfig.effect) ? displayConfig.effect : "cinematic";
  const sideOpacity = Math.min(1,Math.max(.15,Number(displayConfig.sideOpacity)||66)/100);
  const carouselShell = grid.closest(".project-carousel-shell");
  if (carouselShell) carouselShell.dataset.projectView = displayView;
  grid.dataset.projectView = displayView;
  grid.dataset.projectEffect = displayEffect;

  const originalCards = [...grid.querySelectorAll(".project-card")];
  if (displayView === "grid") {
    const controlsGrid = grid.closest(".project-carousel-shell")?.querySelector(".project-carousel-controls");
    if (controlsGrid) controlsGrid.hidden = true;
    originalCards.forEach(card => {
      const activate = () => openProject(card.dataset.id);
      card.addEventListener("click", activate);
      card.addEventListener("keydown", event => { if(event.key==="Enter"||event.key===" "){event.preventDefault();activate();} });
      card.style.removeProperty("--carousel-opacity");
      card.style.removeProperty("--carousel-scale");
      card.style.removeProperty("--carousel-blur");
      card.style.removeProperty("--carousel-brightness");
    });
    return;
  }
  const controlsVisible = grid.closest(".project-carousel-shell")?.querySelector(".project-carousel-controls");
  if (controlsVisible) controlsVisible.hidden = false;
  if (originalCards.length > 1) {
    const firstClone = originalCards[0].cloneNode(true);
    const lastClone = originalCards[originalCards.length - 1].cloneNode(true);
    [firstClone, lastClone].forEach(clone => {
      clone.dataset.loopClone = "true";
      clone.setAttribute("aria-hidden", "true");
      clone.removeAttribute("tabindex");
      clone.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
    });
    grid.insertBefore(lastClone, originalCards[0]);
    grid.appendChild(firstClone);
  }
  const projectCards = [...grid.querySelectorAll(".project-card")];
  projectCards.forEach((card, index) => {
    const activate = () => {
      const centeredIndex = carouselIndex();
      if (index !== centeredIndex) {
        goToProject(logicalIndex(index));
        return;
      }
      openProject(card.dataset.id);
    };
    card.addEventListener("click", activate);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });
  });


  const previous = document.getElementById("projectPrev");
  const next = document.getElementById("projectNext");
  const position = document.getElementById("projectCarouselPosition");
  const realCount = originalCards.length;
  const loopEnabled = realCount > 1;
  let recenterTimer = 0;
  const carouselIndex = () => {
    const bounds = grid.getBoundingClientRect();
    const center = bounds.left + bounds.width / 2;
    let nearest = 0, distance = Infinity;
    projectCards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const delta = Math.abs(rect.left + rect.width / 2 - center);
      if (delta < distance) { distance = delta; nearest = index; }
    });
    return nearest;
  };
  const logicalIndex = physicalIndex => loopEnabled
    ? (physicalIndex - 1 + realCount) % realCount
    : physicalIndex;
  const updateCarouselState = () => {
    if (!projectCards.length) return;
    const activeIndex = carouselIndex();
    projectCards.forEach((card, index) => {
      let offset = index - activeIndex;
      if (loopEnabled) {
        const logicalOffset = logicalIndex(index) - logicalIndex(activeIndex);
        const wrappedOffset = logicalOffset > realCount / 2
          ? logicalOffset - realCount
          : logicalOffset < -realCount / 2
            ? logicalOffset + realCount
            : logicalOffset;
        offset = wrappedOffset;
      }
      const distance = Math.abs(offset);
      // Smoothly recede neighboring projects; distant cards fade completely.
      // Keep every side project at one consistent size; only the centered project grows.
      const scale = displayView === "filmstrip" ? 1
        : distance === 0 ? Math.min(1.2,Math.max(1,Number(displayConfig.centerScale)||107)/100)
        : displayEffect === "cinematic" ? 1
        : 1;
      const opacity = displayView === "filmstrip" ? 1
        : distance === 0 ? 1
        : displayEffect === "flat" ? (distance === 1 ? 1 : distance === 2 ? .85 : .65)
        : displayEffect === "soft" ? (distance === 1 ? sideOpacity : Math.max(.2,sideOpacity-(distance-1)*.18))
        : (distance === 1 ? sideOpacity : distance === 2 ? sideOpacity*.52 : distance === 3 ? sideOpacity*.2 : distance === 4 ? .025 : 0);
      const blur = displayView === "filmstrip" || displayEffect === "flat" ? 0
        : displayEffect === "soft" ? Math.min(1.1,distance*.2)
        : distance === 0 ? 0 : Math.min(2.4,distance*.48);
      const brightness = displayView === "filmstrip" || displayEffect === "flat" ? 1
        : distance === 0 ? 1 : Math.max(.55,.92-distance*.09);
      card.classList.toggle("is-active", distance === 0);
      card.classList.toggle("is-neighbor", distance === 1);
      card.dataset.distance = String(distance);
      card.style.setProperty("--carousel-distance", String(distance));
      card.style.setProperty("--carousel-direction", displayView === "filmstrip" || displayEffect === "flat" ? "0" : String(Math.sign(offset)));
      card.style.setProperty("--carousel-scale", String(scale));
      card.style.setProperty("--carousel-opacity", String(opacity));
      card.style.setProperty("--carousel-blur", blur + "px");
      card.style.setProperty("--carousel-brightness", String(brightness));
      card.style.setProperty("--carousel-z-depth", displayView === "filmstrip" || displayEffect === "flat" ? "0px" : (distance === 0 ? "80px" : (-distance * 78) + "px"));
      card.style.setProperty("--carousel-y-offset", displayView === "filmstrip" || displayEffect === "flat" ? "0px" : (distance === 0 ? "-10px" : (distance * 3) + "px"));
      card.setAttribute("aria-current", distance === 0 ? "true" : "false");
    });
    const shown = logicalIndex(activeIndex) + 1;
    if (position) position.textContent = String(shown).padStart(2,"0") + " / " + String(realCount).padStart(2,"0");
    if (previous) previous.disabled = realCount < 2;
    if (next) next.disabled = realCount < 2;
  };
  const centerCard = (card, behavior = "smooth") => {
    const gridRect = grid.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const cardCenter = cardRect.left + cardRect.width / 2;
    const gridCenter = gridRect.left + grid.clientWidth / 2;
    grid.scrollTo({ left: grid.scrollLeft + cardCenter - gridCenter, behavior });
  };
  const goToProject = (index, behavior = "smooth") => {
    if (!realCount) return;
    const logical = ((index % realCount) + realCount) % realCount;
    const physical = loopEnabled ? logical + 1 : logical;
    centerCard(projectCards[physical], behavior);
    updateCarouselState();
  };
  const settleLoop = () => {
    if (!loopEnabled) return;
    const active = carouselIndex();
    if (active === 0) centerCard(projectCards[realCount], "auto");
    else if (active === projectCards.length - 1) centerCard(projectCards[1], "auto");
    updateCarouselState();
  };
  previous?.addEventListener("click", () => goToProject(logicalIndex(carouselIndex()) - 1));
  next?.addEventListener("click", () => goToProject(logicalIndex(carouselIndex()) + 1));
  grid.addEventListener("scroll", () => {
    updateCarouselState();
    window.clearTimeout(recenterTimer);
    recenterTimer = window.setTimeout(settleLoop, 140);
  }, { passive:true });
  grid.addEventListener("keydown", event => {
    if (event.target !== grid && !event.target.closest(".project-card")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      goToProject(logicalIndex(carouselIndex()) + direction);
    }
  });

  // Desktop mouse dragging: let visitors move the carousel directly.
  let dragStartX = 0;
  let dragStartScroll = 0;
  let dragPointerId = null;
  let dragMoved = false;
  let suppressClickUntil = 0;
  grid.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch" || event.button !== 0) return;
    if (event.target.closest("button, a, input, iframe")) return;
    dragPointerId = event.pointerId;
    dragStartX = event.clientX;
    dragStartScroll = grid.scrollLeft;
    dragMoved = false;
    grid.setPointerCapture?.(event.pointerId);
  });
  grid.addEventListener("pointermove", event => {
    if (dragPointerId !== event.pointerId) return;
    const delta = event.clientX - dragStartX;
    if (Math.abs(delta) > 5) dragMoved = true;
    if (dragMoved) {
      grid.scrollLeft = dragStartScroll - delta;
      event.preventDefault();
    }
  });
  const finishCarouselDrag = event => {
    if (dragPointerId !== event.pointerId) return;
    if (dragMoved) suppressClickUntil = Date.now() + 450;
    dragPointerId = null;
    dragMoved = false;
  };
  grid.addEventListener("pointerup", finishCarouselDrag);
  grid.addEventListener("pointercancel", finishCarouselDrag);
  grid.addEventListener("click", event => {
    if (Date.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
  projectCards.forEach((card, index) => {
    card.classList.toggle("is-active", index === (loopEnabled ? 1 : 0));
    card.classList.toggle("is-neighbor", loopEnabled ? index === 0 || index === 2 : index === 1);
  });
  // Manual browsing only: keep a stable initial project and never rotate automatically.
  // Visitors change the centered project using arrows, dragging, touch, or keyboard.
  if (realCount > 0) {
    goToProject(0, "auto");
    updateCarouselState();
  }


}

/* =========================
   PROJECT DETAILS
========================= */

function projectShareUrl(id) {
  const url = new URL(window.location.href);
  url.searchParams.set("project", String(id));
  url.hash = "";
  return url.href;
}

async function copyProjectLink(url) {
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
    } else {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Copy command failed");
    }
    const feedback = document.createElement("span");
    feedback.className = "project-share-feedback";
    feedback.textContent = language === "ar" ? "تم نسخ الرابط ✓" : "Link copied ✓";
    dialogContent?.querySelector(".project-share-tools")?.appendChild(feedback);
    window.setTimeout(() => feedback.remove(), 2600);
  } catch (error) {
    console.warn("Could not copy project link:", error);
    const feedback = document.createElement("span");
    feedback.className = "project-share-feedback";
    feedback.textContent = language === "ar" ? "تعذر النسخ تلقائياً — انسخ الرابط من شريط العنوان." : "Copy unavailable — copy the URL from your address bar.";
    dialogContent?.querySelector(".project-share-tools")?.appendChild(feedback);
  }
}



function getRatingVisitorToken() {
  const storageKey = "maged-rating-visitor-v1";
  try {
    let token = localStorage.getItem(storageKey);
    if (!token) {
      token = crypto.randomUUID
        ? crypto.randomUUID()
        : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, char => {
            const random = Math.random() * 16 | 0;
            return (char === "x" ? random : (random & 3 | 8)).toString(16);
          });
      localStorage.setItem(storageKey, token);
    }
    return token;
  } catch {
    return null;
  }
}

async function initProjectRating(projectId) {
  const panel = dialogContent?.querySelector("[data-project-rating]");
  if (!panel || !supabase) return;
  const t = localizedTranslations();
  const visitorToken = getRatingVisitorToken();
  const message = panel.querySelector("[data-rating-message]");
  const submit = panel.querySelector("[data-rating-submit]");
  const stars = [...panel.querySelectorAll("[data-rating-value]")];
  const savedKey = "maged-rated-project-" + projectId;
  let selected = 0;
  let alreadyRated = false;

  const paintStars = value => {
    stars.forEach(star => {
      const active = Number(star.dataset.ratingValue) <= value;
      star.classList.toggle("is-selected", active);
      star.setAttribute("aria-pressed", String(Number(star.dataset.ratingValue) === value));
    });
  };

  const showSummary = async () => {
    const { data, error } = await supabase.rpc("get_project_rating_summary", {
      p_project_id: projectId
    });
    if (error) {
      console.warn("Could not load project rating:", error.message);
      return;
    }
    const summary = Array.isArray(data) ? data[0] : data;
    const count = Number(summary?.rating_count || 0);
    const average = Number(summary?.average_rating || 0);
    const averageEl = panel.querySelector("[data-rating-average]");
    const countEl = panel.querySelector("[data-rating-summary]");
    if (averageEl) averageEl.textContent = count ? average.toFixed(1) + " / 5 ★" : "—";
    if (countEl) countEl.textContent = count ? count + " " + t.ratingCount : t.noRatings;
  };

  const lockRating = () => {
    alreadyRated = true;
    stars.forEach(star => { star.disabled = true; });
    submit.disabled = true;
    message.textContent = t.alreadyRated;
  };

  if (!visitorToken) {
    message.textContent = language === "ar"
      ? "فعّل التخزين المحلي في المتصفح حتى تتمكن من التقييم."
      : "Enable browser storage to submit a rating.";
    stars.forEach(star => { star.disabled = true; });
    await showSummary();
    return;
  }

  if (localStorage.getItem(savedKey) === "1") lockRating();

  stars.forEach(star => star.addEventListener("click", () => {
    if (alreadyRated) return;
    selected = Number(star.dataset.ratingValue);
    paintStars(selected);
    submit.disabled = false;
    message.textContent = "";
  }));

  submit.addEventListener("click", async () => {
    if (!selected || alreadyRated || submit.disabled) return;
    submit.disabled = true;
    stars.forEach(star => { star.disabled = true; });
    message.textContent = "";
    const { data, error } = await supabase.rpc("submit_project_rating", {
      p_project_id: projectId,
      p_rating: selected,
      p_voter_token: visitorToken
    });
    const result = Array.isArray(data) ? data[0] : data;
    if (error || !result?.accepted) {
      if (result?.accepted === false) {
        try { localStorage.setItem(savedKey, "1"); } catch {}
        lockRating();
      } else {
        stars.forEach(star => { star.disabled = false; });
        submit.disabled = false;
        message.textContent = t.ratingError;
      }
      await showSummary();
      return;
    }
    try { localStorage.setItem(savedKey, "1"); } catch {}
    alreadyRated = true;
    message.textContent = t.ratingThanks;
    submit.textContent = language === "ar" ? "تم التقييم ✓" : "Rated ✓";
    await showSummary();
  });

  await showSummary();
}


async function initProjectComments(projectId) {
  const panel = dialogContent?.querySelector("[data-project-comments]");
  if (!panel || !supabase) return;
  const t = localizedTranslations();
  const list = panel.querySelector("[data-comments-list]");
  const form = panel.querySelector("[data-comment-form]");
  const input = panel.querySelector("[data-comment-input]");
  const message = panel.querySelector("[data-comment-message]");
  const visitorToken = getRatingVisitorToken();

  const loadComments = async () => {
    const { data, error } = await supabase.rpc("get_project_comments", { p_project_id: projectId });
    if (error) {
      console.warn("Could not load project comments:", error.message);
      list.innerHTML = '<p class="project-comments-empty">' + escapeHtml(t.commentsEmpty) + '</p>';
      return;
    }
    const comments = Array.isArray(data) ? data : [];
    list.innerHTML = comments.length ? comments.map(comment => {
      const author = comment.author_name === "زائر" ? t.visitor : (comment.author_name || t.visitor);
      const date = comment.created_at ? new Date(comment.created_at).toLocaleDateString(language === "ar" ? "ar" : "en") : "";
      return '<article class="project-comment"><div class="project-comment-meta"><strong>' + escapeHtml(author) + '</strong><time>' + escapeHtml(date) + '</time></div><p>' + escapeHtml(comment.body || "") + '</p></article>';
    }).join("") : '<p class="project-comments-empty">' + escapeHtml(t.commentsEmpty) + '</p>';
  };

  if (!visitorToken) {
    message.textContent = language === "ar" ? "فعّل التخزين المحلي لإرسال تعليق." : "Enable browser storage to comment.";
    input.disabled = true;
    form.querySelector("button").disabled = true;
    await loadComments();
    return;
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const body = input.value.trim();
    if (body.length < 2 || body.length > 1000) {
      message.textContent = language === "ar" ? "اكتب تعليقاً من حرفين على الأقل." : "Please enter at least 2 characters.";
      return;
    }
    const button = form.querySelector("button");
    button.disabled = true;
    message.textContent = "";
    const { data, error } = await supabase.rpc("submit_project_comment", {
      p_project_id: projectId,
      p_body: body,
      p_visitor_token: visitorToken
    });
    const result = Array.isArray(data) ? data[0] : data;
    if (error || !result?.accepted) {
      message.textContent = t.commentError;
      button.disabled = false;
      return;
    }
    input.value = "";
    message.textContent = t.commentPending;
    button.disabled = false;
    await loadComments();
  });

  await loadComments();
}

function projectMediaItems(project) {
  const items = [];
  const add = (type, url) => {
    const safeUrl = safeHttpsUrl(url || "");
    if (!safeUrl || items.some(item => item.url === safeUrl)) return;
    const mediaType = ["image","video","youtube","drive","embed"].includes(type) ? type : "image";
    items.push({ type: mediaType, url: safeUrl });
  };
  if (project?.media_url) add(project.media_type || "image", project.media_url);
  (Array.isArray(project?.pdf_urls) ? project.pdf_urls : []).forEach(entry => {
    if (typeof entry !== "string" || !/^media:(image|video|youtube|drive|embed)\|https:\/\//i.test(entry)) return;
    const splitAt = entry.indexOf("|");
    add(entry.slice(6, splitAt).toLowerCase(), entry.slice(splitAt + 1));
  });
  // Preserve the saved order. The gallery chooses a random starting item instead
  // of always pushing videos to the first position.
  return items.slice(0, 10);
}
function projectGalleryMarkup(project, items) {
  if (items.length <= 1) {
    const item = items[0];
    const imageOnly = item?.type === "image";
    const zoomLabels = language === "ar"
      ? { in: "تكبير", out: "تصغير", reset: "إعادة ضبط", fullscreen: "ملء الشاشة", hint: "استخدم عجلة الفأرة للتكبير" }
      : { in: "Zoom in", out: "Zoom out", reset: "Reset", fullscreen: "Full screen", hint: "Use mouse wheel to zoom" };
    return imageOnly
      ? `<div class="image-zoom-stage">
          ${mediaMarkup({ ...project, media_type: item.type, media_url: item.url })}
          <div class="image-zoom-controls" role="group" aria-label="Image zoom controls">
            <button type="button" data-zoom="in" aria-label="${zoomLabels.in}" title="${zoomLabels.in}">+</button>
            <button type="button" data-zoom="out" aria-label="${zoomLabels.out}" title="${zoomLabels.out}">−</button>
            <button type="button" data-zoom="reset" aria-label="${zoomLabels.reset}" title="${zoomLabels.reset}">↺</button>
            <button type="button" data-fullscreen aria-label="${zoomLabels.fullscreen}" title="${zoomLabels.fullscreen}">⛶</button>
          </div>
          <span class="image-zoom-hint">${zoomLabels.hint}</span>
        </div>`
      : mediaMarkup({ ...project, media_type: item?.type || project.media_type, media_url: item?.url || project.media_url });
  }

  const initialIndex = Math.floor(Math.random() * items.length);
  const thumbs = items.map((item, index) => {
    const preview = item.type === "image"
      ? `<img src="${escapeAttr(item.url)}" alt="" loading="lazy">`
      : item.type === "video"
        ? `<video src="${escapeAttr(item.url)}" muted playsinline preload="metadata" aria-hidden="true"></video><i class="project-gallery-video-play" aria-hidden="true">▶</i>`
        : '<span class="project-gallery-video-icon">↗</span>';
    return `<button type="button" class="project-gallery-thumb${index === initialIndex ? " is-active" : ""}" data-gallery-thumb="${index}" aria-label="${language === "ar" ? "عرض الوسيط " : "Show media "}${index + 1}" aria-pressed="${index === initialIndex ? "true" : "false"}">${preview}<span>${String(index + 1).padStart(2,"0")}</span></button>`;
  }).join("");
  const firstItem = items[initialIndex];
  return `<div class="project-gallery" data-project-gallery data-initial-index="${initialIndex}">
    <div class="project-gallery-stage">
      <div class="project-gallery-current" data-gallery-current>${mediaMarkup({ ...project, media_type: firstItem.type, media_url: firstItem.url })}</div>
      <button type="button" class="project-gallery-arrow is-prev" data-gallery-prev aria-label="${language === "ar" ? "السابق" : "Previous"}">‹</button>
      <button type="button" class="project-gallery-arrow is-next" data-gallery-next aria-label="${language === "ar" ? "التالي" : "Next"}">›</button>
      <span class="project-gallery-count" data-gallery-count>${String(initialIndex + 1).padStart(2,"0")} / ${String(items.length).padStart(2,"0")}</span>
      <button type="button" class="project-gallery-fullscreen" data-gallery-fullscreen aria-label="${language === "ar" ? "ملء الشاشة" : "Full screen"}" title="${language === "ar" ? "ملء الشاشة" : "Full screen"}">⛶</button>
    </div>
    <div class="project-gallery-thumbs" role="group" aria-label="${language === "ar" ? "معرض وسائط المشروع" : "Project media gallery"}">${thumbs}</div>
  </div>`;
}

function openProject(id, options = {}) {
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

  const pdfUrls = Array.isArray(p.pdf_urls)
    ? p.pdf_urls.filter(url => safeHttpsUrl(url))
    : [];
  const pdfMarkup = pdfUrls.length
    ? `<div class="project-pdf-list"><h3>${language === "ar" ? "ملفات المشروع" : "Project files"}</h3><ul>${pdfUrls.map((url, index) => {
        const fileName = decodeURIComponent((url.split("/").pop() || "").split("?")[0]);
        return `<li><a href="${escapeAttr(url)}" target="_blank" rel="noopener" download>${escapeHtml(fileName || (language === "ar" ? `ملف PDF ${index + 1}` : `PDF file ${index + 1}`))}</a></li>`;
      }).join("")}</ul></div>`
    : "";

  const projectItems = projectMediaItems(p);
  const isImageProject = projectItems.length === 1 && projectItems[0].type === "image";
  const projectMedia = projectGalleryMarkup(p, projectItems);

  dialogContent.innerHTML = `
    <div class="dialog-media">
      ${projectMedia}
    </div>
    <div class="dialog-copy">
      <span class="project-category">${categoryLabel(p.category)}</span>
      <h2>${escapeHtml(title || "")}</h2>
      <p>${escapeHtml(description || "")}</p>
      ${pdfMarkup}
      <section class="project-rating" data-project-rating aria-label="${language === "ar" ? "تقييم المشروع" : "Project rating"}">
        <div class="project-rating-heading">
          <div><span class="project-share-label">${localizedTranslations().rateProject}</span><div class="project-rating-summary" data-rating-summary>${localizedTranslations().noRatings}</div></div>
          <div class="project-rating-average" data-rating-average>—</div>
        </div>
        <div class="project-rating-stars" role="group" aria-label="${language === "ar" ? "اختر من نجمة إلى خمس نجوم" : "Choose one to five stars"}">
          ${[1,2,3,4,5].map(value => '<button type="button" class="project-rating-star" data-rating-value="' + value + '" aria-label="' + value + ' stars" aria-pressed="false">★</button>').join("")}
        </div>
        <div class="project-rating-footer"><span class="project-rating-message" data-rating-message aria-live="polite"></span><button type="button" class="project-rating-submit" data-rating-submit disabled>${localizedTranslations().submitRating}</button></div>
      </section>
      <section class="project-comments" data-project-comments aria-label="${localizedTranslations().commentTitle}">
        <div class="project-comments-heading"><span class="project-share-label">${localizedTranslations().commentTitle}</span></div>
        <div class="project-comments-list" data-comments-list><p class="project-comments-empty">${localizedTranslations().commentsEmpty}</p></div>
        <form class="project-comment-form" data-comment-form>
          <textarea data-comment-input maxlength="1000" rows="3" required placeholder="${localizedTranslations().commentPlaceholder}"></textarea>
          <div class="project-comment-footer"><span data-comment-message aria-live="polite"></span><button type="submit">${localizedTranslations().postComment}</button></div>
        </form>
      </section>
      <div class="project-share-tools">
        <span class="project-share-label">${localizedTranslations().shareProject}</span>
        <div class="project-share-actions">
          <button type="button" data-share-copy>${localizedTranslations().copyLink}</button>
          <button type="button" data-share-native>${localizedTranslations().nativeShare}</button>
          <a data-share-whatsapp target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a data-share-facebook target="_blank" rel="noopener noreferrer">Facebook</a>
          <a data-share-linkedin target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a data-share-telegram target="_blank" rel="noopener noreferrer">Telegram</a>
        </div>
      </div>
      <div class="project-dialog-navigation">
        <button type="button" data-project-nav="prev"><span aria-hidden="true">←</span> <span data-nav-label="prev">${language === "ar" ? "المشروع السابق" : "Previous project"}</span></button>
        <span class="project-dialog-index" data-project-index></span>
        <button type="button" data-project-nav="next"><span data-nav-label="next">${language === "ar" ? "المشروع التالي" : "Next project"}</span> <span aria-hidden="true">→</span></button>
      </div>
    </div>
  `;

  initProjectRating(p.id);
  initProjectComments(p.id);
  const shareUrl = projectShareUrl(p.id);
  const shareText = (title || "MAGED project") + " — MAGED";
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(shareText);
  const shareLinks = {
    whatsapp: "https://wa.me/?text=" + encodeURIComponent(shareText + " " + shareUrl),
    facebook: "https://www.facebook.com/sharer/sharer.php?u=" + encodedUrl,
    linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + encodedUrl,
    telegram: "https://t.me/share/url?url=" + encodedUrl + "&text=" + encodedText
  };
  Object.entries(shareLinks).forEach(([provider, url]) => {
    const link = dialogContent.querySelector("[data-share-" + provider + "]");
    if (link) link.href = url;
  });
  dialogContent.querySelector("[data-share-copy]")?.addEventListener("click", () => copyProjectLink(shareUrl));
  dialogContent.querySelector("[data-share-native]")?.addEventListener("click", async () => {
    if (!navigator.share) { copyProjectLink(shareUrl); return; }
    try { await navigator.share({ title: shareText, text: shareText, url: shareUrl }); }
    catch (error) { if (error?.name !== "AbortError") copyProjectLink(shareUrl); }
  });

  dialog.showModal();
  activeProjectId = p.id;
  if (options.updateUrl !== false) {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("project", String(p.id));
    if (options.replaceUrl) window.history.replaceState({ project: String(p.id) }, "", nextUrl);
    else window.history.pushState({ project: String(p.id) }, "", nextUrl);
  }
  const orderedProjects = (window.magedProjects || []).filter(item =>
    activeCategory === "all" || item.category === activeCategory
  );
  const currentIndex = orderedProjects.findIndex(item => String(item.id) === String(p.id));
  const navIndex = dialogContent.querySelector("[data-project-index]");
  if (navIndex) navIndex.textContent = `${String(currentIndex + 1).padStart(2,"0")} / ${String(orderedProjects.length).padStart(2,"0")}`;
  dialogContent.querySelectorAll("[data-project-nav]").forEach(button => {
    const direction = button.dataset.projectNav;
    const disabled = orderedProjects.length < 2 || (direction === "prev" && currentIndex <= 0) || (direction === "next" && currentIndex >= orderedProjects.length - 1);
    button.disabled = disabled;
    button.addEventListener("click", () => {
      const nextIndex = currentIndex + (direction === "next" ? 1 : -1);
      if (orderedProjects[nextIndex]) openProject(orderedProjects[nextIndex].id, { replaceUrl: true });
    });
  });

  if (projectItems.length > 1) {
    const gallery = dialogContent.querySelector("[data-project-gallery]");
    const current = gallery?.querySelector("[data-gallery-current]");
    const count = gallery?.querySelector("[data-gallery-count]");
    const thumbs = [...(gallery?.querySelectorAll("[data-gallery-thumb]") || [])];
    let galleryIndex = Number(gallery?.dataset.initialIndex || 0);
    const showGalleryItem = next => {
      galleryIndex = (next + projectItems.length) % projectItems.length;
      const item = projectItems[galleryIndex];
      current.innerHTML = mediaMarkup({ ...p, media_type: item.type, media_url: item.url });
      if (count) count.textContent = String(galleryIndex + 1).padStart(2,"0") + " / " + String(projectItems.length).padStart(2,"0");
      thumbs.forEach((button,index) => {
        button.classList.toggle("is-active", index === galleryIndex);
        button.classList.toggle("is-neighbor", Math.abs(index - galleryIndex) === 1);
        button.setAttribute("aria-pressed", index === galleryIndex ? "true" : "false");
      });
      thumbs[galleryIndex]?.scrollIntoView({ behavior:"smooth", block:"nearest", inline:"center" });
    };
    const galleryStage = gallery?.querySelector(".project-gallery-stage");
    gallery?.querySelector("[data-gallery-fullscreen]")?.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement === galleryStage) await document.exitFullscreen();
        else if (galleryStage?.requestFullscreen) await galleryStage.requestFullscreen();
        else galleryStage?.classList.toggle("is-fullscreen-fallback");
      } catch (error) {
        console.warn("Gallery fullscreen is unavailable:", error);
        galleryStage?.classList.toggle("is-fullscreen-fallback");
      }
    });
    gallery?.querySelector("[data-gallery-prev]")?.addEventListener("click", () => showGalleryItem(galleryIndex - 1));
    gallery?.querySelector("[data-gallery-next]")?.addEventListener("click", () => showGalleryItem(galleryIndex + 1));
    thumbs.forEach(button => button.addEventListener("click", () => showGalleryItem(Number(button.dataset.galleryThumb))));
  }

  if (isImageProject) {
    const stage = dialogContent.querySelector(".image-zoom-stage");
    const image = stage?.querySelector("img");
    const fullscreenButton = stage?.querySelector("[data-fullscreen]");
    let zoom = 1;
    const updateFullscreenButton = () => {
      if (!fullscreenButton) return;
      const active = document.fullscreenElement === stage;
      fullscreenButton.textContent = active ? "⛶" : "⛶";
      fullscreenButton.setAttribute("aria-label", active
        ? (language === "ar" ? "الخروج من ملء الشاشة" : "Exit full screen")
        : zoomLabels.fullscreen);
      fullscreenButton.title = fullscreenButton.getAttribute("aria-label");
    };
    fullscreenButton?.addEventListener("click", async () => {
      try {
        if (stage?.classList.contains("image-zoom-fullscreen-fallback")) {
          stage.classList.remove("image-zoom-fullscreen-fallback");
        } else if (document.fullscreenElement === stage) {
          await document.exitFullscreen();
        } else if (stage?.requestFullscreen) {
          await stage.requestFullscreen();
        } else {
          stage?.classList.add("image-zoom-fullscreen-fallback");
        }
      } catch (error) {
        console.warn("Fullscreen mode is unavailable:", error);
        stage?.classList.toggle("image-zoom-fullscreen-fallback");
      }
      updateFullscreenButton();
    });
    document.addEventListener("fullscreenchange", updateFullscreenButton);
    dialog?.addEventListener("close", () => {
      if (document.fullscreenElement === stage) document.exitFullscreen().catch(() => {});
      document.removeEventListener("fullscreenchange", updateFullscreenButton);
    }, { once: true });
    updateFullscreenButton();
    const applyZoom = () => {
      if (!image) return;
      image.style.transform = `scale(${zoom})`;
      stage?.classList.toggle("is-zoomed", zoom > 1);
      stage?.querySelectorAll("[data-zoom]").forEach(button => {
        button.disabled = (button.dataset.zoom === "in" && zoom >= 4) ||
          (button.dataset.zoom === "out" && zoom <= 1);
      });
    };
    stage?.querySelectorAll("[data-zoom]").forEach(button => {
      button.addEventListener("click", () => {
        if (button.dataset.zoom === "in") zoom = Math.min(4, +(zoom + .5).toFixed(2));
        if (button.dataset.zoom === "out") zoom = Math.max(1, +(zoom - .5).toFixed(2));
        if (button.dataset.zoom === "reset") zoom = 1;
        applyZoom();
      });
    });
    stage?.addEventListener("wheel", event => {
      event.preventDefault();
      zoom = event.deltaY < 0
        ? Math.min(4, +(zoom + .25).toFixed(2))
        : Math.max(1, +(zoom - .25).toFixed(2));
      applyZoom();
    }, { passive: false });
    image?.addEventListener("dblclick", () => {
      zoom = zoom === 1 ? 2 : 1;
      applyZoom();
    });
    applyZoom();
  }
}

document.querySelector("#dialogClose")?.addEventListener("click", () => {
  dialog?.close();
});

dialog?.addEventListener("click", e => {
  if (e.target === dialog) dialog.close();
});

dialog?.addEventListener("close", () => {
  activeProjectId = null;
  const url = new URL(window.location.href);
  if (url.searchParams.has("project")) {
    url.searchParams.delete("project");
    window.history.replaceState({}, "", url);
  }
});

window.addEventListener("popstate", () => {
  const projectId = new URL(window.location.href).searchParams.get("project");
  if (projectId) {
    const project = (window.magedProjects || []).find(item => String(item.id) === projectId);
    if (project) openProject(project.id, { updateUrl: false });
  } else if (dialog?.open) {
    dialog.close();
  }
});

/* =========================
   PROJECT FILTERS
========================= */

document.querySelectorAll(".filter-button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(b => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });
    activeCategory = btn.dataset.category;
    renderProjects();
  });
});

const projectSearch = document.getElementById("projectSearch");
const clearProjectSearch = document.getElementById("clearProjectSearch");
projectSearch?.addEventListener("input", () => {
  projectSearchQuery = projectSearch.value.trim();
  if (clearProjectSearch) clearProjectSearch.hidden = !projectSearch.value;
  renderProjects();
});
clearProjectSearch?.addEventListener("click", () => {
  if (projectSearch) {
    projectSearch.value = "";
    projectSearch.dispatchEvent(new Event("input"));
    projectSearch.focus();
  }
});

document.getElementById("heroFeatured")?.addEventListener("click", () => {
  if (document.documentElement.dataset.theme === "neon-glass") return;
  const featured = (window.magedProjects || []).find(p => String(p.id) === document.getElementById("heroFeatured")?.dataset.projectId);
  if (featured) openProject(featured.id);
});



const featuredHost = document.querySelector(".hero-showcase");
const featuredPrev = document.getElementById("featuredPrev");
const featuredNext = document.getElementById("featuredNext");
featuredPrev?.addEventListener("click", () => { updateFeaturedProject(-1); startFeaturedRotation(); });
featuredNext?.addEventListener("click", () => { updateFeaturedProject(1); startFeaturedRotation(); });
featuredHost?.addEventListener("mouseenter", () => { if (featuredTimer) window.clearInterval(featuredTimer); });
featuredHost?.addEventListener("mouseleave", startFeaturedRotation);
featuredHost?.addEventListener("focusin", () => { if (featuredTimer) window.clearInterval(featuredTimer); });
featuredHost?.addEventListener("focusout", startFeaturedRotation);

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
  updateFeaturedProject();
  startFeaturedRotation();
  const requestedProject = new URL(window.location.href).searchParams.get("project");
  if (requestedProject) {
    const target = window.magedProjects.find(item => String(item.id) === requestedProject);
    if (target) openProject(target.id, { updateUrl: false });
  }
}

/* =========================
   COOKIE CONSENT & PREFERENCES
========================= */
const COOKIE_CONSENT_KEY = "maged-cookie-consent-v1";
const cookieConsentPanel = document.getElementById("cookieConsent");
const cookiePreferencesPanel = document.getElementById("cookiePreferences");

function readCookieConsent() {
  try { return JSON.parse(localStorage.getItem(COOKIE_CONSENT_KEY) || "null"); }
  catch { return null; }
}
function saveCookieConsent(analytics, marketing) {
  const choice = { essential: true, analytics: Boolean(analytics), marketing: Boolean(marketing), updatedAt: new Date().toISOString(), version: 1 };
  try { localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(choice)); } catch (error) { console.warn("Could not save cookie preferences:", error); }
  if (cookieConsentPanel) cookieConsentPanel.hidden = true;
  if (cookiePreferencesPanel) cookiePreferencesPanel.hidden = true;
  document.dispatchEvent(new CustomEvent("maged:consentchange", { detail: choice }));
  return choice;
}
function openCookieSettings() {
  if (!cookieConsentPanel) return;
  const current = readCookieConsent();
  const analytics = document.getElementById("cookieAnalytics");
  const marketing = document.getElementById("cookieMarketing");
  if (analytics) analytics.checked = Boolean(current?.analytics);
  if (marketing) marketing.checked = Boolean(current?.marketing);
  cookiePreferencesPanel.hidden = false;
  cookieConsentPanel.hidden = false;
}
document.getElementById("cookieAcceptAll")?.addEventListener("click", () => saveCookieConsent(true, true));
document.getElementById("cookieRejectOptional")?.addEventListener("click", () => saveCookieConsent(false, false));
document.getElementById("cookieCustomizeOpen")?.addEventListener("click", () => {
  const current = readCookieConsent();
  const analytics = document.getElementById("cookieAnalytics");
  const marketing = document.getElementById("cookieMarketing");
  if (analytics) analytics.checked = Boolean(current?.analytics);
  if (marketing) marketing.checked = Boolean(current?.marketing);
  cookiePreferencesPanel.hidden = false;
});
document.getElementById("cookieSaveChoices")?.addEventListener("click", () => {
  saveCookieConsent(document.getElementById("cookieAnalytics")?.checked, document.getElementById("cookieMarketing")?.checked);
});
document.getElementById("cookieSettingsOpen")?.addEventListener("click", openCookieSettings);
if (!readCookieConsent() && cookieConsentPanel) cookieConsentPanel.hidden = false;

/* =========================
   INITIALIZE WEBSITE
========================= */

applyLanguage();

if (supabase) {
  loadWebsiteSettings();
}

loadProjects();

/* =========================
   IMMERSIVE VISITOR EXPERIENCE
========================= */
function updateFeaturedProject(step = 0) {
  const isNeonGlass = document.documentElement.dataset.theme === "neon-glass";
  if (isNeonGlass) {
    if (featuredTimer) window.clearInterval(featuredTimer);
    const host = document.getElementById("heroFeatured");
    const image = document.getElementById("heroFeaturedImage");
    const backdrop = document.getElementById("heroFeaturedBackdrop");
    const title = document.getElementById("featuredProjectTitle");
    const counter = document.getElementById("featuredCounter");
    [image, backdrop].forEach(node => {
      if (!node) return;
      node.removeAttribute("src");
      node.alt = "";
      node.hidden = true;
    });
    if (host) {
      host.classList.remove("has-feature-image");
      host.removeAttribute("data-project-id");
      host.setAttribute("aria-label", language === "ar" ? "مشهد كاميرا سينمائي متحرك" : "Animated cinematic camera scene");
    }
    if (title) { title.textContent = ""; title.hidden = true; }
    if (counter) counter.hidden = true;
    return;
  }
  const host = document.getElementById("heroFeatured");
  const image = document.getElementById("heroFeaturedImage");
  const backdrop = document.getElementById("heroFeaturedBackdrop");
  const title = document.getElementById("featuredProjectTitle");
  const counter = document.getElementById("featuredCounter");
  const projects = (window.magedProjects || []).filter(p => safeHttpsUrl(p.cover_url || ""));
  if (!host || !image || !projects.length) return;
  featuredIndex = (featuredIndex + step + projects.length) % projects.length;
  const project = projects[featuredIndex];
  const projectTitle = language === "ar" ? (project.title_ar || project.title || "") : (project.title || "");
  image.classList.add("is-changing");
  window.setTimeout(() => {
    const coverUrl = safeHttpsUrl(project.cover_url);
    image.src = coverUrl;
    image.alt = projectTitle;
    image.hidden = false;
    if (backdrop) {
      backdrop.src = coverUrl;
      backdrop.hidden = false;
    }
    const heroSection = document.querySelector(".hero");
    if (heroSection) {
      heroSection.style.setProperty("--hero-featured-background", 'url("' + coverUrl + '")');
      heroSection.classList.add("has-featured-background");
    }
    image.classList.remove("is-changing");
  }, 140);
  host.dataset.projectId = project.id;
  host.setAttribute("aria-label", language === "ar" ? "استكشف: " + projectTitle : "Explore: " + projectTitle);
  host.classList.add("has-feature-image");
  if (title) title.textContent = projectTitle;
  if (counter) counter.textContent = String(featuredIndex + 1).padStart(2,"0") + " / " + String(projects.length).padStart(2,"0");
}

function startFeaturedRotation() {
  // RO'YA: featured projects must never advance automatically.
  // Manual previous/next controls remain available.
  if (featuredTimer) window.clearInterval(featuredTimer);
  featuredTimer = null;
}

function initVisitorExperience() {
  const progress = document.getElementById("scrollProgress");
  const backTop = document.getElementById("backToTop");
  const updateScrollUI = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    if (backTop) backTop.classList.toggle("is-visible", window.scrollY > 520);
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();
  backTop?.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

  const revealTargets = document.querySelectorAll(
    ".section-heading,.project-card,.about-copy,.about-mark,.team-card,.review-card,.partner-logo-card,.contact-section>*"
  );
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold:.12,rootMargin:"0px 0px -35px 0px"});
    revealTargets.forEach(el => {
      el.classList.add("reveal-on-scroll");
      revealObserver.observe(el);
    });

    const sections = [...document.querySelectorAll("main section[id]")];
    const navLinks = [...document.querySelectorAll(".main-nav a")];
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-current", active);
          if (active) link.setAttribute("aria-current","location");
          else link.removeAttribute("aria-current");
        });
      });
    }, {rootMargin:"-35% 0px -55% 0px"});
    sections.forEach(section => sectionObserver.observe(section));
  }
}
initVisitorExperience();
updateFooterClock();
window.setInterval(updateFooterClock,30000);
