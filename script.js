"use strict";

// Older shared portfolio links used #projects. Open those at the introduction
// instead, while keeping normal in-page navigation functional.
if (location.hash === "#projects") {
  try {
    history.replaceState(history.state, "", location.href.split("#")[0]);
    history.scrollRestoration = "manual";
    window.scrollTo({top:0, behavior:"instant"});
    window.addEventListener("load", () => window.scrollTo({top:0, behavior:"instant"}), {once:true});
  } catch (_) { /* Some local-file previews restrict history updates. */ }
}
document.documentElement.classList.add("js");

const translations = {
  ar: {
    skip:"انتقل إلى المحتوى",brandFirst:"جود",brandLast:"بن غدير",
    navAbout:"نبذة عني",navProjects:"المشاريع",navTraining:"التطوير المهني",navVolunteering:"التطوع",navSkills:"المهارات",navContact:"التواصل",
    heroLocation:"هندسة البرمجيات · الرياض، المملكة العربية السعودية",heroHello:"مرحبًا، أنا",heroName:"جود بن غدير.",
    heroLead:"طالبة في السنة الثالثة بتخصص هندسة البرمجيات في جامعة الملك سعود، أعمل على بناء حلول عملية من خلال تطوير البرمجيات والذكاء الاصطناعي والمشاريع التقنية الجماعية.",
    heroNote:"أهتم بالتعلم المستمر خارج القاعات الدراسية، وحل المشكلات بطريقة منهجية، والعمل مع الفرق.",
    exploreProjects:"استعرض مشاريعي",getInTouch:"تواصل معي",currentStudent:"طالبة جامعية",academicProfile:"الملف الأكاديمي",university:"جامعة الملك سعود",degree:"بكالوريوس هندسة البرمجيات",
    gpa:"المعدل التراكمي",yearValue:"الثالثة",academicYear:"السنة الدراسية",expectedGraduation:"التخرج المتوقع",currentLearning:"أتعلم حاليًا",currentLearningValue:"هولبرتون سكول · أكاديمية كاوست",scrollEducation:"الخلفية الأكاديمية",
    educationKicker:"التعليم",educationTitle:"خلفيتي الأكاديمية",educationIntro:"أساس أكاديمي في هندسة البرمجيات تدعمه المقررات الدراسية والتدريب العملي والمشاريع الجامعية.",educationDates:"2024 – 2028 (متوقع) · السنة الثالثة",
    relevantCoursework:"المقررات ذات الصلة",spokenLanguages:"اللغات",spokenLanguageValues:"العربية (اللغة الأم) · الإنجليزية (مستوى مهني)",
    projectsKicker:"أعمالي",projectsTitle:"مشاريع مختارة",projectsIntro:"مشاريع برمجية وذكاء اصطناعي وأعمال أكاديمية، مرتبة من الأحدث إلى الأقدم.",
    allProjects:"جميع المشاريع",softwareFilter:"البرمجيات",aiFilter:"الذكاء الاصطناعي",academicFilter:"الأكاديمية",
    trainingKicker:"رحلتي التعليمية",trainingTitle:"التطوير المهني",trainingIntro:"تخصصات ومعسكرات وبرامج تدريبية مع توضيح حالة كل برنامج.",
    allPrograms:"جميع البرامج",inProgress:"قيد التقدم",completed:"مكتمل",contributionCompleted:"انتهت مشاركتي",
    volunteerKicker:"المجتمع والقيادة",volunteerTitle:"الأندية والعمل التطوعي",volunteerIntro:"مشاركات تطوعية في اللجان التقنية وقيادة الفرق وورش العمل.",
    skillsKicker:"أدواتي التقنية",skillsTitle:"المهارات",skillsIntro:"مهاراتي الأساسية، مع عرض التقنيات المستخدمة لكل مشروع ضمن تفاصيله.",
    apiDescription:"التعامل مع طلبات واستجابات HTTP لربط التطبيقات والخدمات.",gitDescription:"إدارة الإصدارات والمستودعات والفروع والتطوير التعاوني.",
    contactKicker:"التواصل",contactTitle:"لنتواصل.",contactIntro:"أرحب بفرص التعلم والتطوير التعاوني والتدريب والمشاريع التقنية الهادفة.",location:"الرياض، المملكة العربية السعودية",
    emailLabel:"البريد الإلكتروني",phoneLabel:"رقم الجوال",copy:"نسخ",copied:"تم النسخ",copyFailed:"تعذّر النسخ، يمكنك تحديد النص ونسخه يدويًا.",linkedinProfile:"عرض حسابي",
    footer:"© 2026 جود بن غدير · الملف المهني لهندسة البرمجيات",backToTop:"العودة للأعلى",repository:"عرض المستودع",volunteerWork:"مشاركة تطوعية",
    projectCount:"مشاريع",mainNavigation:"القائمة الرئيسية",projectFilterLabel:"تصفية المشاريع",trainingFilterLabel:"تصفية البرامج",openMenu:"فتح القائمة",closeMenu:"إغلاق القائمة",academicProfileLabel:"الملف الأكاديمي"
  },
  en: {
    contributionCompleted:"Contribution completed",repository:"View repository",volunteerWork:"Volunteer contribution",projectCount:"projects",
    copied:"Copied!",copyFailed:"Unable to copy. You can select the text and copy it manually.",mainNavigation:"Main navigation",projectFilterLabel:"Filter projects",trainingFilterLabel:"Filter programs",openMenu:"Open menu",closeMenu:"Close menu",academicProfileLabel:"Academic profile"
  }
};
// Preserve the English copy written in the HTML as the default translation.
document.querySelectorAll("[data-i18n]").forEach(el => {
  translations.en[el.dataset.i18n] ??= el.textContent.trim();
});
let language = "en";
try { if (localStorage.getItem("judePortfolioLanguage") === "ar") language = "ar"; } catch (_) {}
let projectFilter = "all";
let trainingFilter = "all";

const bi = (en, ar) => ({en, ar});
const projects = [
  {
    title:bi("GDG KSU — Website & Membership Integration","موقع GDG KSU وتكامل العضويات"),
    date:bi("Dec 2026","ديسمبر 2026"),sort:"2026-12-01",status:"contributionCompleted",category:["software"],tone:"software",
    highlight:bi("Growth Track Supervisor & Integrations Developer","مشرفة مسار النمو ومطورة تكاملات"),
    description:bi("Contributed to the club website and the Google Forms membership integration while assigning tasks, supervising members, and tracking their progress.","ساهمت في تطوير الموقع الإلكتروني للنادي وتكامل العضويات مع Google Forms، إلى جانب توزيع المهام والإشراف على الأعضاء ومتابعة تقدمهم."),
    tags:["Web Development","Google Forms","Integrations","Teamwork"],kind:bi("Club project","مشروع نادٍ")
  },
  {
    title:bi("Ridesharing System","نظام مشاركة الرحلات"),
    date:bi("Dec 2026","ديسمبر 2026"),sort:"2026-12-01",status:"completed",category:["software","academic"],tone:"academic",
    description:bi("A Java data structures team project for organizing riders and rides, handling shared trips, and checking scheduling conflicts.","مشروع جامعي جماعي بلغة Java لتنظيم الركاب والرحلات المشتركة والتحقق من تعارض المواعيد."),
    tags:["Java","Data Structures","Binary Search Trees","OOP"],kind:bi("Academic project","مشروع جامعي")
  },
  {
    title:bi("Animal Adoption & Foster Management System","نظام إدارة تبني الحيوانات ورعايتها"),
    date:bi("Dec 2026","ديسمبر 2026"),sort:"2026-12-01",status:"completed",category:["software","academic"],tone:"academic",
    description:bi("Designed and documented software requirements for an adoption and foster management system, including use cases, UML diagrams, and application evaluation workflows.","صممت ووثقت متطلبات نظام لإدارة تبني الحيوانات ورعايتها، بما يشمل حالات الاستخدام ومخططات UML وسير تقييم الطلبات."),
    tags:["Requirements Engineering","UML","Use Cases","System Design"],kind:bi("Academic design project","مشروع تصميم جامعي")
  },
  {
    title:bi("ATHAR — AI-Powered Heritage Guide","أثر — دليل تراثي بالذكاء الاصطناعي"),
    date:bi("Aug 2026","أغسطس 2026"),sort:"2026-08-01",status:"completed",category:["ai","software"],tone:"ai",
    highlight:bi("Tuwaiq Academy × Google","أكاديمية طويق × Google"),
    description:bi("An AI-powered heritage guide for exploring Saudi cultural and historical landmarks through image recognition and bilingual Arabic-English assistance.","دليل تراثي ذكي لاستكشاف المعالم الثقافية والتاريخية السعودية باستخدام التعرف على الصور والمساعدة باللغتين العربية والإنجليزية."),
    tags:["AI","Cloud Computing","Gemini","Arabic / English"],url:"https://github.com/judebingadeer/athar-heritage-guide"
  },
  {
    title:bi("University Course Evaluation System","نظام تقييم المقررات الجامعية"),
    date:bi("Aug 2026","أغسطس 2026"),sort:"2026-08-01",status:"completed",category:["software"],tone:"software",
    description:bi("A secure full-stack platform for anonymous student feedback, connecting the user interface, backend services, and a relational database.","منصة متكاملة وآمنة لتقييم المقررات بشكل مجهول، تربط واجهة المستخدم بالخدمات الخلفية وقاعدة البيانات العلائقية."),
    tags:["React","TypeScript","Node.js","Express","PostgreSQL","Prisma"],url:"https://github.com/judebingadeer/university-course-evaluation-system"
  },
  {
    title:bi("Ain — Municipal Infrastructure Assistant","عين — مساعد البنية التحتية البلدية"),
    date:bi("Jul 2026","يوليو 2026"),sort:"2026-07-01",status:"completed",category:["ai"],tone:"ai",
    highlight:bi("2nd place · Agentic AI Hackathon, Saudi Digital Academy","المركز الثاني · هاكاثون Agentic AI، الأكاديمية السعودية الرقمية"),
    description:bi("A multi-agent AI system for analyzing and validating municipal reports, assigning priority levels, and generating structured follow-up reports.","نظام ذكاء اصطناعي متعدد الوكلاء لتحليل البلاغات البلدية والتحقق منها وتحديد أولوياتها وإعداد تقارير منظمة للمتابعة."),
    tags:["Agentic AI","CrewAI","Gradio","GPT-4o-mini","Google Sheets"],url:"https://github.com/judebingadeer/ain-municipal-infrastructure-assistant"
  },
  {
    title:bi("AirCare AI","AirCare AI"),
    date:bi("2026 · Vibe Coding","2026 · Vibe Coding"),sort:"2026-07-01",status:"completed",category:["ai","software"],tone:"ai",
    description:bi("An AI-powered web application for weather and air-quality monitoring, with Gemini AI insights for informed outdoor decisions.","تطبيق ويب ذكي لمتابعة الطقس وجودة الهواء، يقدم إرشادات باستخدام Gemini AI لدعم القرارات المتعلقة بالخروج."),
    tags:["AI","Google Gemini","Weather Data","Air Quality"],url:"https://github.com/judebingadeer/AirCareAI"
  },
  {
    title:bi("Scam Detector","كاشف الاحتيال · Scam Detector"),
    date:bi("2026 · Vibe Coding","2026 · Vibe Coding"),sort:"2026-07-01",status:"completed",category:["ai","software"],tone:"ai",
    description:bi("An AI-powered application that analyzes suspicious messages, links, and emails and explains potential digital warning signs.","تطبيق يعتمد على الذكاء الاصطناعي لتحليل الرسائل والروابط ورسائل البريد الإلكتروني المشبوهة وتوضيح مؤشرات الاحتيال المحتملة."),
    tags:["Artificial Intelligence","Web Application","Scam Detection","Security Awareness"],url:"https://github.com/judebingadeer/ScamDetector"
  },
  {
    title:bi("Salon Booking & Management System","نظام إدارة وحجز الصالون"),
    date:bi("Apr 2026","أبريل 2026"),sort:"2026-04-01",status:"completed",category:["software","academic"],tone:"academic",
    description:bi("A Java Swing desktop application for bookings, payments, customer search, and loyalty features, using OOP, custom data structures, file I/O, and validation.","تطبيق سطح مكتب بلغة Java وواجهة Swing لإدارة الحجوزات والمدفوعات والبحث عن العملاء وميزات الولاء، باستخدام OOP وهياكل البيانات والتعامل مع الملفات والتحقق من المدخلات."),
    tags:["Java","OOP","Java Swing","Data Structures","File I/O"],kind:bi("Academic project","مشروع جامعي")
  }
].sort((a,b)=>b.sort.localeCompare(a.sort));

const programs = [
  {
    title:bi("Cybersecurity Specialization Program","برنامج تخصص الأمن السيبراني"),org:bi("KAUST Academy","أكاديمية كاوست"),
    date:bi("Dec 2026 – Present","ديسمبر 2026 – الآن"),status:"ongoing",
    description:bi("Currently enrolled in the cybersecurity specialization, beginning with information security fundamentals and practical awareness labs.","ملتحقة حاليًا ببرنامج تخصص الأمن السيبراني، بدايةً بأساسيات أمن المعلومات ومختبرات التوعية العملية.")
  },
  {
    title:bi("Software Engineering Program","برنامج هندسة البرمجيات"),org:bi("Holberton School × Tuwaiq Academy","هولبرتون سكول × أكاديمية طويق"),
    date:bi("Oct 2026 – Present","أكتوبر 2026 – الآن"),status:"ongoing",expected:bi("Expected completion: Jul 2027","الانتهاء المتوقع: يوليو 2027"),
    description:bi("A nine-month technical program focused on building software engineering foundations through hands-on programming and practical projects.","برنامج تقني يمتد تسعة أشهر لتعزيز أساسيات هندسة البرمجيات من خلال البرمجة التطبيقية والمشاريع العملية.")
  },
  {
    title:bi("Cloud Computing Program","برنامج الحوسبة السحابية"),org:bi("Tuwaiq Academy × Google","أكاديمية طويق × Google"),date:bi("Aug 2026","أغسطس 2026"),status:"completed",
    description:bi("Practical cloud computing training that concluded with ATHAR, a collaborative AI-powered heritage guide.","تدريب عملي في الحوسبة السحابية اختُتم بمشروع أثر، وهو دليل تراثي ذكي جماعي.")
  },
  {
    title:bi("IBM Bob Solution-Building Program","برنامج بناء الحلول باستخدام IBM Bob"),org:bi("Beyond AI × IBM","Beyond AI × IBM"),date:bi("Aug 2026","أغسطس 2026"),status:"completed",
    description:bi("Practical training in AI-assisted solution development using IBM Bob.","تدريب عملي على تطوير الحلول بمساعدة الذكاء الاصطناعي باستخدام IBM Bob.")
  },
  {
    title:bi("QSeries Quantum Computing Bootcamp","معسكر QSeries للحوسبة الكمومية"),org:bi("KACST / QSaudi Arabia","مدينة الملك عبدالعزيز للعلوم والتقنية / QSaudi Arabia"),date:bi("Aug 2026","أغسطس 2026"),status:"completed",
    description:bi("Training in quantum computing fundamentals and introductory quantum algorithms.","تدريب في أساسيات الحوسبة الكمومية ومبادئ الخوارزميات الكمومية.")
  },
  {
    title:bi("Agentic AI Training Program","برنامج الذكاء الاصطناعي الوكيلي"),org:bi("Saudi Digital Academy","الأكاديمية السعودية الرقمية"),date:bi("Jul 2026","يوليو 2026"),status:"completed",
    description:bi("Five-day intensive training culminating in a team hackathon, where Ain achieved second place.","تدريب مكثف لمدة خمسة أيام اختُتم بهاكاثون جماعي حقق فيه مشروع عين المركز الثاني.")
  },
  {
    title:bi("Vibe Coding","Vibe Coding"),org:bi("Saudi Data & AI Authority (SDAIA)","الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)"),date:bi("Jul 2026","يوليو 2026"),status:"completed",
    description:bi("Practical training focused on AI-assisted application development and modern software development.","تدريب عملي يركز على تطوير التطبيقات بمساعدة الذكاء الاصطناعي وأساليب تطوير البرمجيات الحديثة.")
  }
];

const clubs = [
  {
    title:bi("Google Developer Groups (GDG)","نادي Google Developer Groups (GDG)"),org:bi("King Saud University","جامعة الملك سعود"),
    role:bi("Technical Committee · Growth Track Supervisor · Integrations Developer","اللجنة التقنية · مشرفة مسار النمو · مطورة تكاملات"),
    date:bi("Sep – Dec 2026","سبتمبر – ديسمبر 2026"),
    contributions:[
      bi("Supervised members, assigned tasks, and tracked their progress.","أشرفت على الأعضاء ووزعت المهام وتابعت تقدمهم."),
      bi("Contributed to the development of the club website and membership integration.","شاركت في تطوير الموقع الإلكتروني للنادي وتكامل العضويات.")
    ]
  },
  {
    title:bi("Cybersecurity Club","نادي الأمن السيبراني"),org:bi("Tuwaiq Academy","أكاديمية طويق"),
    role:bi("Technical Committee Member","عضوة اللجنة التقنية"),
    date:bi("Sep – Dec 2026","سبتمبر – ديسمبر 2026"),
    contributions:[
      bi("Led cybersecurity workshops as part of technical committee activities.","قدت ورش عمل في الأمن السيبراني ضمن أنشطة اللجنة التقنية."),
      bi("Contributed to the club's technical and volunteer activities.","ساهمت في الأنشطة التقنية والتطوعية للنادي.")
    ]
  }
];

const coursework = [
  bi("Object-Oriented Programming","البرمجة كائنية التوجه"),
  bi("Data Structures","هياكل البيانات"),bi("Software Engineering","هندسة البرمجيات"),
  bi("Computer Networks","شبكات الحاسب"),bi("Software Requirements Engineering","هندسة متطلبات البرمجيات"),
  bi("Software Engineering Security","أمن هندسة البرمجيات"),bi("Information Organization","تنظيم المعلومات")
];

function t(key){ return translations[language][key] ?? translations.en[key] ?? key; }
function localized(value){ return typeof value==="string"? value : value[language] ?? value.en; }
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
const text = value => escapeHTML(localized(value));
const status = (key, ongoing=false) => `<span class="status ${ongoing?"ongoing":"completed"}">${escapeHTML(t(key))}</span>`;
function renderCoursework(){
  document.getElementById("coursework-list").innerHTML = coursework.map(c=>`<span class="course-tag">${text(c)}</span>`).join("");
}
function renderProjects(){
  const list = projectFilter==="all"?projects:projects.filter(project=>project.category.includes(projectFilter));
  document.getElementById("project-list").innerHTML = list.map((p,i)=>`
    <article class="project-card card-enter" data-tone="${p.tone}" style="animation-delay:${Math.min(i*35,180)}ms">
      <div class="project-meta">${status(p.status)}<span class="project-date">${text(p.date)}</span></div>
      <h3>${text(p.title)}</h3>
      ${p.highlight?`<p class="project-highlight">${text(p.highlight)}</p>`:""}
      <p class="project-description">${text(p.description)}</p>
      <div class="tags">${p.tags.map(tag=>`<span class="tag" dir="ltr">${escapeHTML(tag)}</span>`).join("")}</div>
      <div class="project-bottom">
        ${p.url?`<a class="project-link" href="${escapeHTML(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("repository"))} <span class="direction-arrow" aria-hidden="true">↗</span></a>`:
        `<span class="project-kind">${text(p.kind)}</span>`}
      </div>
    </article>`).join("");
  const formattedCount = new Intl.NumberFormat(language === "ar" ? "ar-SA" : "en").format(list.length);
  document.getElementById("project-count").textContent = language === "ar" ? `${formattedCount} مشروع` : `${formattedCount} ${list.length===1?"project":"projects"}`;
}
function renderPrograms(){
  const list = trainingFilter==="all"?programs:programs.filter(program=>program.status===trainingFilter);
  document.getElementById("program-list").innerHTML = list.map((p,i)=>`
    <article class="program-card card-enter" data-status="${p.status}" style="animation-delay:${Math.min(i*30,150)}ms">
      <div class="program-icon" aria-hidden="true">${p.status==="ongoing"?"↗":"✓"}</div>
      <div><h3>${text(p.title)}</h3><p class="program-org">${text(p.org)}</p><p class="program-description">${text(p.description)}</p></div>
      <div class="program-meta">${status(p.status==="ongoing"?"inProgress":"completed",p.status==="ongoing")}<span class="program-date">${text(p.date)}</span>${p.expected?`<span class="expected">${text(p.expected)}</span>`:""}</div>
    </article>`).join("");
  const number=new Intl.NumberFormat(language==="ar"?"ar-SA":"en");
  document.getElementById("training-ongoing").textContent=number.format(programs.filter(p=>p.status==="ongoing").length);
  document.getElementById("training-completed").textContent=number.format(programs.filter(p=>p.status==="completed").length);
}
function renderClubs(){
  document.getElementById("club-list").innerHTML = clubs.map(c=>`
    <article class="club-card">
      <div class="project-meta">${status("contributionCompleted")}<span class="project-date">${text(c.date)}</span></div>
      <h3>${text(c.title)}</h3><p class="club-org">${text(c.org)}</p>
      <p class="club-role">${text(c.role)}</p>
      <ul class="club-list">${c.contributions.map(item=>`<li>${text(item)}</li>`).join("")}</ul>
      <p class="volunteer-type"><span class="state-dot done-dot" aria-hidden="true"></span>${escapeHTML(t("volunteerWork"))}</p>
    </article>`).join("");
}

function updateFilters(groupId, active){
  document.querySelectorAll(`#${groupId} .filter`).forEach(btn => {
    const selected=btn.dataset.filter===active;
    btn.classList.toggle("active",selected);
    btn.setAttribute("aria-pressed",String(selected));
  });
}
function applyLanguage(){
  document.documentElement.lang=language;
  document.documentElement.dir=language==="ar"?"rtl":"ltr";
  document.title = language==="ar"?"جود بن غدير | الملف المهني لهندسة البرمجيات":"Jude Bin Ghadir | Software Engineering Portfolio";
  document.querySelectorAll("[data-i18n]").forEach(el => {el.textContent=t(el.dataset.i18n);});
  const toggle = document.getElementById("language-toggle");
  toggle.textContent=language==="ar"?"English":"العربية";
  toggle.lang=language==="ar"?"en":"ar";
  toggle.setAttribute("aria-label",language==="ar"?"Switch to English":"التبديل إلى العربية");
  document.getElementById("navigation").setAttribute("aria-label",t("mainNavigation"));
  document.getElementById("project-filter").setAttribute("aria-label",t("projectFilterLabel"));
  document.getElementById("training-filter").setAttribute("aria-label",t("trainingFilterLabel"));
  document.querySelector(".academic-panel").setAttribute("aria-label",t("academicProfileLabel"));
  const menu=document.getElementById("menu-toggle");
  menu.setAttribute("aria-label",t(menu.getAttribute("aria-expanded")==="true"?"closeMenu":"openMenu"));
  renderCoursework();renderProjects();renderPrograms();renderClubs();
  updateFilters("project-filter",projectFilter);updateFilters("training-filter",trainingFilter);
}

document.getElementById("language-toggle").addEventListener("click",()=>{
  // Keep the user's place when switching language, even if translated text wraps differently.
  const section = Array.from(document.querySelectorAll("main section")).reverse().find(x=>x.getBoundingClientRect().top < 160);
  const offset = section ? window.scrollY - section.offsetTop : 0;
  language=language==="en"?"ar":"en";
  try { localStorage.setItem("judePortfolioLanguage",language); } catch (_) {}
  applyLanguage();
  if(section){ window.scrollTo({top: Math.max(0,section.offsetTop+offset),behavior:"instant"}); }
});

document.getElementById("project-filter").addEventListener("click",event=>{
  const btn=event.target.closest("button[data-filter]");if(!btn)return;
  projectFilter=btn.dataset.filter;updateFilters("project-filter",projectFilter);renderProjects();
});
document.getElementById("training-filter").addEventListener("click",event=>{
  const btn=event.target.closest("button[data-filter]");if(!btn)return;
  trainingFilter=btn.dataset.filter;updateFilters("training-filter",trainingFilter);renderPrograms();
});

const menuToggle=document.getElementById("menu-toggle");
const navigation=document.getElementById("navigation");
function closeMenu(){
  navigation.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label",t("openMenu"));
}
menuToggle.addEventListener("click",()=>{
  const open=navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",t(open?"closeMenu":"openMenu"));
});
navigation.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeMenu();}});
document.addEventListener("click",event=>{
  if(navigation.classList.contains("open")&&!event.target.closest("#navigation,#menu-toggle")) closeMenu();
});

let toastTimer;
function showToast(message){
  const toast=document.getElementById("toast");
  toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("show"),2300);
}
async function copyValue(value){
  if(navigator.clipboard && window.isSecureContext){
    try{await navigator.clipboard.writeText(value);return true;}catch(_){}
  }
  const el=document.createElement("textarea");el.value=value;el.setAttribute("readonly","");
  el.style.position="fixed";el.style.opacity="0";document.body.append(el);el.select();
  let ok=false;
  try{ok=document.execCommand("copy");}catch(_){}
  el.remove();return ok;
}
document.querySelectorAll("[data-copy]").forEach(btn=>btn.addEventListener("click",async()=>{
  const ok=await copyValue(btn.dataset.copy);
  showToast(t(ok?"copied":"copyFailed"));
}));

const sections=[...document.querySelectorAll("main section")];
let scrollQueued=false;
function updateScroll(){
  const doc=document.documentElement,max=doc.scrollHeight-window.innerHeight;
  const progress=max>0?Math.max(0,Math.min(1,window.scrollY/max)):0;
  document.getElementById("reading-progress").style.width=(progress*100)+"%";
  let active="about";
  const offset=document.getElementById("site-header").offsetHeight+130;
  for(const s of sections){if(s.getBoundingClientRect().top<=offset) active=s.id==="education"?"about":s.id;}
  if(max-window.scrollY<6)active="contact";
  document.querySelectorAll(".nav-link").forEach(a=>{
    const isActive=a.getAttribute("href")==="#"+active;a.classList.toggle("active",isActive);
    if(isActive)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");
  });
  scrollQueued=false;
}
window.addEventListener("scroll",()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll);}},{passive:true});
window.addEventListener("resize",()=>{if(window.innerWidth>820)closeMenu();updateScroll();});

applyLanguage();
updateScroll();
if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
    });
  },{threshold:.06});
  document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));
}
