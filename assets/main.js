// Small, dependency-free behaviour: theme, language, year, nav highlight.
(function () {
  var html = document.documentElement;
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var COPY = {
    en: {
      'skip': 'Skip to work',
      'nav.work': 'Work', 'nav.skills': 'Skills', 'nav.about': 'About', 'nav.contact': 'Contact',
      'hero.eyebrow': 'Giza, Egypt · Open to internships',
      'hero.title': 'I turn designs into<br><em>working front ends.</em>',
      'hero.lede': "Second-year computer science student at Cairo University. I build interfaces with HTML, CSS, JavaScript and Tailwind, and I'm working my way toward full stack.",
      'hero.ctaWork': 'See my work', 'hero.ctaEmail': 'Email me', 'hero.ctaCv': 'Download CV',
      'card.studying': 'Studying', 'card.studyingValue': 'Computer Science, Cairo University',
      'card.focus': 'Focus', 'card.focusValue': 'Front-end development',
      'card.now': 'Right now', 'card.nowValue': 'C++ fundamentals, then a full-stack project',
      'card.also': 'Also', 'card.alsoValue': 'Vice Head, Front-End Committee at MSP',
      'work.title': 'Selected work',
      'work.note': 'Projects from coursework, student activities and practice. Every link here opens something real.',
      'p1.badge': 'Live demo',
      'p1.desc': 'A doctor directory and booking front end, built as an MSP committee task. Doctors listed by specialty, profile pages with fees and working hours, a booking flow, and register/login with duplicate-email checks. Arabic-first with full RTL support. Booking runs on dummy data, with no backend behind it yet.',
      'p1.linkDemo': 'Open live demo', 'p1.linkSource': 'Source',
      'p2.badge': 'Team project',
      'p2.desc': 'A C++ simulator for the Vole machine: it loads machine-language programs into memory, runs them instruction by instruction, and shows registers and memory as they change. Built with Qt for the interface.',
      'p2.link': 'View source',
      'p3.badge': 'Coursework',
      'p3.desc': 'An object-oriented C++ framework with separate Board, Player, UI and GameEngine layers, with several board games built on top of the same engine. Written for the CS213 object-oriented programming course at FCAI.',
      'p3.note': 'Repository is private. Happy to walk through the code if it helps.',
      'p4.badge': 'Team of four',
      'p4.desc': 'A C++ image editor with sixteen filters and an interactive menu. I implemented four of the sixteen filters and worked on the menu flow.',
      'p5.badge': 'Ongoing',
      'p5.desc': 'Small C++ and Python programs I write while working through the programming roadmap: problem solving, data structures and object-oriented practice.',
      'skills.title': 'What I work with',
      'skills.note': "Honest levels: what I use comfortably, and what I'm still learning.",
      'skills.langs': 'Languages', 'skills.front': 'Front end', 'skills.tools': 'Tools',
      'level.comfortable': 'Comfortable', 'level.basics': 'Basics', 'level.learning': 'Learning',
      'level.usedin': 'Used in projects', 'level.deploying': 'Deploying',
      'about.title': 'About',
      'about.p1': "I'm Khaled, a second-year computer science student at the Faculty of Computers and Artificial Intelligence, Cairo University. Most of what I know I picked up by building: a doctor-booking site for my student activity, a couple of C++ projects for coursework, and a lot of small programs on the side.",
      'about.p2': "Front-end is the part I enjoy most: taking a layout and getting the spacing, the responsive behaviour and the small interactions right. Right now I'm finishing the fundamentals of a programming roadmap I follow, then I want to build one complete full-stack project with a real API and database behind it.",
      'about.p3': "Outside class I'm on the tech team at E-Club and Vice Head of the front-end committee at MSP, where I help other students get their projects shipped.",
      'tl.since': 'Since 2024', 'tl.bsc': 'BSc Computer Science', 'tl.bscSub': 'Cairo University, FCAI',
      'tl.vice': 'Vice Head, Front-End Committee', 'tl.viceSub': 'MSP student activity',
      'tl.tech': 'Tech team member', 'tl.techSub': 'E-Club student activity',
      'tl.road': 'Programming roadmap', 'tl.roadSub': 'Courses 1–7, Mohamed Abu-Hadhoud',
      'contact.title': "Let's build something.",
      'contact.note': "I'm looking for a front-end or full-stack internship where I can work on real interfaces with people who care about the details.",
      'contact.based': 'Based in', 'contact.basedValue': 'Giza, Egypt · GMT+2',
      'contact.open': 'Open to', 'contact.openValue': 'Front-end and full-stack internships',
      'contact.langs': 'Languages', 'contact.langsValue': 'Arabic (native), English (working)',
      'footer.left': 'Khaled Amr Mohamed Mahmoud', 'footer.right': 'Hand-coded, no templates.'
    },
    ar: {
      'skip': 'روح للأعمال',
      'nav.work': 'أعمالي', 'nav.skills': 'مهاراتي', 'nav.about': 'عني', 'nav.contact': 'تواصل',
      'hero.eyebrow': 'الجيزة، مصر · متاح لفرص تدريب',
      'hero.title': 'بحوّل التصاميم إلى<br><em>واجهات تعمل فعلاً.</em>',
      'hero.lede': 'طالب في السنة الثانية بكلية الحاسبات والذكاء الاصطناعي، جامعة القاهرة. أبني الواجهات بـ HTML وCSS وJavaScript وTailwind، وفي طريقي للفول ستاك.',
      'hero.ctaWork': 'شوف شغلي', 'hero.ctaEmail': 'كلّمني', 'hero.ctaCv': 'حمّل الـ CV',
      'card.studying': 'بيدرس', 'card.studyingValue': 'علوم الحاسب، جامعة القاهرة',
      'card.focus': 'التركيز', 'card.focusValue': 'تطوير الواجهات الأمامية',
      'card.now': 'دلوقتي', 'card.nowValue': 'أساسيات C++ وبعدها مشروع فول ستاك',
      'card.also': 'كمان', 'card.alsoValue': 'نائب رئيس لجنة الفرونت إند في MSP',
      'work.title': 'أعمال مختارة',
      'work.note': 'مشاريع من الكلية والأنشطة الطلابية والتمرين. كل لينك هنا بيفتح حاجة حقيقية.',
      'p1.badge': 'ديمو مباشر',
      'p1.desc': 'واجهة موقع لدليل أطباء وحجز مواعيد، اتعملت كمهمة في لجنة MSP. أطباء حسب التخصص، صفحة لكل طبيب فيها الكشف والمواعيد، خطوات حجز، وتسجيل ودخول مع التحقق من تكرار الإيميل. عربي أولاً بدعم كامل للاتجاه من اليمين لليسار. الحجز على بيانات تجريبية، ومن غير باك إند لسه.',
      'p1.linkDemo': 'افتح الديمو', 'p1.linkSource': 'الكود',
      'p2.badge': 'مشروع فريق',
      'p2.desc': 'محاكي بلغة C++ لآلة Vole: يحمّل برامج لغة الآلة في الذاكرة، ينفّذها تعليمة تعليمة، ويعرض المسجلات والذاكرة وهي بتتغير. الواجهة بـ Qt.',
      'p2.link': 'شوف الكود',
      'p3.badge': 'مشروع كلية',
      'p3.desc': 'إطار عمل بـ C++ قائم على الـ OOP، مقسّم إلى Board وPlayer وUI وGameEngine، وعليه أكثر من لعبة لوحية بتستخدم نفس المحرك. اتعمل لكورس CS213 في كلية الحاسبات.',
      'p3.note': 'المستودع خاص. أقدر أشرح الكود لو حبيت.',
      'p4.badge': 'فريق من أربعة',
      'p4.desc': 'برنامج معالجة صور بـ C++ فيه ١٦ فلتر وقائمة تفاعلية. نفّذت أربع فلترات من الستة عشر واشتغلت على تدفق القائمة.',
      'p5.badge': 'مستمر',
      'p5.desc': 'برامج صغيرة بـ C++ وبايثون بكتبها وأنا ماشي في خريطة الطريق البرمجية: حل مشكلات، هياكل بيانات، وتدريب على الـ OOP.',
      'skills.title': 'أشتغل بإيه',
      'skills.note': 'مستويات بصراحة: اللي بستخدمه بثقة، واللي لسه بتعلمه.',
      'skills.langs': 'لغات البرمجة', 'skills.front': 'الواجهات', 'skills.tools': 'أدوات',
      'level.comfortable': 'بثقة', 'level.basics': 'أساسيات', 'level.learning': 'بتعلم',
      'level.usedin': 'استخدمته في مشاريع', 'level.deploying': 'بنشر بيه',
      'about.title': 'عني',
      'about.p1': 'أنا خالد، طالب في السنة الثانية بكلية الحاسبات والذكاء الاصطناعي، جامعة القاهرة. معظم اللي أعرفه اتعلمته وأنا ببني: موقع حجز أطباء لنشاطي الطلابي، وكام مشروع C++ للكلية، وبرامج صغيرة كتير على الجانب.',
      'about.p2': 'الفرونت إند هو الجزء اللي بستمتع بيه أكتر: تاخد تصميم وتظبط المسافات والاستجابة والتفاعلات الصغيرة صح. دلوقتي بخلّص أساسيات خريطة طريق برمجية بمشي عليها، وبعدها عايز أبني مشروع فول ستاك كامل بـ API وقاعدة بيانات حقيقية.',
      'about.p3': 'برّه الكلية أنا في فريق التقنية بنشاط E-Club، ونائب رئيس لجنة الفرونت إند في MSP، وبساعد طلبة تانية تطلّع مشاريعها للنور.',
      'tl.since': 'من 2024', 'tl.bsc': 'بكالوريوس علوم الحاسب', 'tl.bscSub': 'جامعة القاهرة، كلية الحاسبات',
      'tl.vice': 'نائب رئيس لجنة الفرونت إند', 'tl.viceSub': 'نشاط MSP الطلابي',
      'tl.tech': 'عضو فريق التقنية', 'tl.techSub': 'نشاط E-Club الطلابي',
      'tl.road': 'خريطة الطريق البرمجية', 'tl.roadSub': 'الكورسات 1–7، محمد أبو هدهود',
      'contact.title': 'خلّينا نبني حاجة.',
      'contact.note': 'بدور على تدريب في الفرونت إند أو الفول ستاك، أشتغل فيه على واجهات حقيقية مع ناس بتهتم بالتفاصيل.',
      'contact.based': 'مكاني', 'contact.basedValue': 'الجيزة، مصر · GMT+2',
      'contact.open': 'متاح لـ', 'contact.openValue': 'تدريب فرونت إند وفول ستاك',
      'contact.langs': 'اللغات', 'contact.langsValue': 'العربية (أم)، الإنجليزية (جيد)',
      'footer.left': 'خالد عمرو محمد محمود', 'footer.right': 'مكتوب بإيدي، من غير قوالب.'
    }
  };

  var TITLES = {
    en: 'Khaled Amr · Front-End Developer',
    ar: 'خالد عمرو · مطوّر واجهات أمامية'
  };

  function applyLang(lang) {
    var dict = COPY[lang] || COPY.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key === 'footer.left') {
        el.innerHTML = '© ' + new Date().getFullYear() + ' ' + dict[key];
        return;
      }
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    document.title = TITLES[lang] || TITLES.en;
    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = lang === 'ar' ? 'EN' : 'ع';
      langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch language to English' : 'Switch language to Arabic');
    }
  }

  function setLang(lang) {
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    try { localStorage.setItem('ka-lang', lang); } catch (e) {}
    applyLang(lang);
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    try { localStorage.setItem('ka-theme', theme); } catch (e) {}
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0F0F12' : '#FBF9F4');
  }

  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.addEventListener('click', function () {
    setLang(html.getAttribute('lang') === 'ar' ? 'en' : 'ar');
  });

  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // apply saved language on load and set the toggle label
  setTheme(html.getAttribute('data-theme') || 'light');
  applyLang(html.getAttribute('lang') === 'ar' ? 'ar' : 'en');

  // Highlight the nav link for the section in view.
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + entry.target.id;
          a.style.borderBottomColor = on ? 'currentColor' : 'transparent';
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
