/* =====================================================================
 * 星鹊软件 SYNKUE · 中英文切换（ZH ⇄ EN）
 * - HTML 中默认内嵌中文；此处仅维护英文词典
 * - 支持 data-i18n（文本）、data-i18n-html（富文本）、data-i18n-attr（属性）
 * - 首次切换前自动采集中文原文，切回中文时无损恢复
 * ===================================================================== */
(function () {
  'use strict';

  var EN = {
    /* ---------- Meta ---------- */
    'meta.title': 'SYNKUE | Synergy Creates Value, Connection Unlocks Possibilities · Custom Software & Digital Innovation',
    'meta.description': 'Built on Synergy and Connection, SYNKUE drives digital innovation through software technology. We deliver custom websites and brand portals, WeChat mini programs/H5, enterprise management systems, AI applications and Agents, and software outsourcing & code iteration — bridging technology and business, improving collaboration, and making every connection create value.',
    'meta.ogTitle': 'SYNKUE | Synergy Creates Value, Connection Unlocks Possibilities',
    'meta.ogDesc': 'Built on Synergy and Connection. Bridging technology and business with custom websites, mini programs/H5, enterprise systems, AI applications, and software outsourcing. Better Together. Beyond Possibilities.',
    'meta.locale': 'en_US',
    'meta.ogImageAlt': 'SYNKUE — Synergy Creates Value, Connection Unlocks Possibilities',

    /* ---------- Navigation ---------- */
    'nav.mainAria': 'Main navigation',
    'nav.homeAria': 'SYNKUE — Home',
    'nav.brandZh': '星鹊软件',
    'nav.about': 'Philosophy',
    'nav.values': 'Values',
    'nav.services': 'Services',
    'nav.process': 'Process',
    'nav.cases': 'Cases',
    'nav.stack': 'Tech Stack',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.langAria': 'Switch to Chinese',
    'nav.themeAria': 'Toggle dark / light theme',
    'nav.themeTitle': 'Switch theme',
    'nav.cta': 'Start a Project',
    'nav.menuAria': 'Open menu',
    'nav.topAria': 'Back to top',

    /* ---------- Hero ---------- */
    'hero.status1': 'Open for New Projects in 2026',
    'hero.status2': 'Remote Collaboration Nationwide',
    'hero.status3': 'Reply within 24 Hours',
    'hero.titleHtml': 'Making synergy simpler,<br />creating <em>more possibilities</em> through connection.',
    'hero.subtitleHtml': 'SYNKUE is built on <strong>Synergy and Connection</strong>. Through software technology and digital innovation, we help businesses connect their operations, improve collaboration efficiency, and make technology truly serve the business — so every connection creates value.',
    'hero.slogan': 'Synergy Creates Value · Connection Unlocks Possibilities',
    'hero.btn1': 'Explore Our Services',
    'hero.btn2': 'Contact Us',
    'hero.stat1': 'Projects Delivered',
    'hero.stat2': 'Years of Experience',
    'hero.stat3': 'Milestone Acceptance',
    'hero.stat4': 'Business-Hour Response',
    'hero.tag1Html': '<b>SYNERGY</b>',
    'hero.tag2Html': '<b>CONNECTION</b>',
    'hero.tag3Html': '<b>INNOVATION</b>',
    'hero.markAlt': 'SYNKUE brand mark: a blue magpie with orbiting rings and Synergy, Connection and Innovation tags',

    /* ---------- About ---------- */
    'about.label': 'About SYNKUE · Our Philosophy',
    'about.titleHtml': 'Connection creates <em>value</em>.',
    'about.p1Html': '<strong>In an age where everything is connected, real value comes from synergy.</strong>',
    'about.p2': 'Synergy between people makes ideas possible; connection between business and systems keeps efficiency rising; the fusion of technology and real scenarios brings innovation to life.',
    'about.p3Html': '<strong>SYNKUE</strong> is built on Synergy and Connection. With technology as our bridge and innovation as our driver, we make complex collaboration simple and help scattered resources work as one.',
    'about.p4': 'Through continuous technological exploration and software innovation, we connect more possibilities and create greater value.',
    'about.check1Html': '<strong>A senior full-stack engineer leads every project</strong> — no relayed requirements, no communication loss',
    'about.check2Html': '<strong>Milestone-based staged acceptance</strong> — progress, budget, and scope stay clear and controllable',
    'about.check3Html': '<strong>Standardized launch docs and deployment materials</strong> — orderly operations down the road',
    'about.check4Html': '<strong>Long-term technical support</strong> — ongoing fixes, iterations, and operations support after launch',
    'about.badgeTop': 'Online · Accepting New Inquiries',
    'about.badgeBottom': 'Years of Full-Stack R&D',

    /* ---------- Core Values ---------- */
    'values.label': 'Core Values',
    'values.titleHtml': 'Creating real value through <em>synergy and connection</em>',
    'values.sub': 'Synergy × Connection is how we understand technology, collaboration, and value.',
    'values.v1Title': 'Synergy <small>协同</small>',
    'values.v1Lead': 'Making collaboration more efficient.',
    'values.v1Desc': 'Breaking down communication and collaboration barriers so people, resources, and business work as one — unlocking the value of synergy.',
    'values.v2Title': 'Connection <small>连接</small>',
    'values.v2Lead': 'Letting information flow freely.',
    'values.v2Desc': 'Using technology to build effective connections between people, systems, and business processes.',
    'values.v3Title': 'Innovation <small>创新</small>',
    'values.v3Lead': 'Turning technology into value.',
    'values.v3Desc': 'Continuously exploring how technology innovation meets real business scenarios, so software genuinely solves real problems.',
    'values.v4Title': 'Value <small>价值</small>',
    'values.v4Lead': 'Making every effort meaningful.',
    'values.v4Desc': 'Staying grounded in real needs and user value, so technological outcomes translate into tangible results.',

    /* ---------- Vision & Story ---------- */
    'vision.label': 'Our Vision',
    'vision.titleHtml': 'Connections without borders,<br />synergy <em>shaping the future</em>.',
    'vision.p1': 'SYNKUE aspires to be a trusted partner in software and digital innovation.',
    'vision.p2': 'We believe future competitiveness comes not only from technology itself, but from the ability to connect and collaborate.',
    'vision.p3': 'With an open technical mindset, we connect diverse resources; with continuous innovation, we drive business growth; with a co-creation philosophy, we explore the digital future together with our clients and partners.',
    'story.tag': 'Our Story',
    'story.titleHtml': 'Stars guide the way,<br />magpies bridge the distance.',
    'story.p1': 'Xingque — Star and Magpie — stands for connection and hope.',
    'story.p2': 'The star represents exploration, direction, and infinite possibility; the magpie draws on the cultural imagery of the magpie bridge, representing connection, communication, and delivery.',
    'story.p3': 'SYNKUE weaves Synergy and Connection into its brand DNA. We aspire to be a magpie bridge of the digital age — connecting people with technology, business with systems, and the present with the future.',
    'story.p4': 'Let every collaboration flow more smoothly, and every connection be worth more.',

    /* ---------- Services ---------- */
    'services.label': 'Services',
    'services.titleHtml': 'Bridging technology and business, turning connection into <em>value</em>',
    'services.sub': 'Centered on synergy and connection, we cover the full product lifecycle and combine capabilities around your business goals — nothing superfluous.',
    'services.s1Title': 'Custom Websites & Brand Portals',
    'services.s1Desc': 'Corporate websites, brand portals, marketing sites, and web apps: strategy, visual design, responsive development, content management, and SEO/GEO optimization — all in one place. We connect brands with users so they are accurately seen in the search and AI era.',
    'services.s1Tag1': 'Responsive Design',
    'services.s1Tag2': 'CMS',
    'services.s1Tag3': 'High Performance',
    'services.s2Title': 'Mini Programs / H5 / Interactive Marketing',
    'services.s2Desc': 'WeChat, Douyin, and Alipay mini programs, marketing H5 pages, interactive games, and QR tools that connect users, payments, and private-domain operations.',
    'services.s2Tag1': 'WeChat Ecosystem',
    'services.s2Tag2': 'Payment Integration',
    'services.s2Tag3': 'Data Dashboard',
    'services.s3Title': 'Enterprise Management Systems & Digitalization',
    'services.s3Desc': 'CRM, inventory, OA, analytics dashboards, and automation tools that connect business and data, turning repetitive processes into measurable, reusable system capabilities.',
    'services.s3Tag1': 'Access Control',
    'services.s3Tag2': 'Analytics Dashboard',
    'services.s3Tag3': 'Workflow Automation',
    'services.s4Title': 'AI Applications & Agent Customization',
    'services.s4Desc': 'Intelligent customer service, Agent workflows, enterprise RAG knowledge bases, and business system integration built on OpenAI / Claude / Gemini — connecting knowledge with real business scenarios.',
    'services.s4Tag1': 'RAG Knowledge Base',
    'services.s4Tag2': 'Private Deployment',
    'services.s5Title': 'Software Outsourcing & Code Iteration',
    'services.s5Desc': 'Feature iteration, refactoring, bug fixing, and performance optimization for existing projects — making legacy systems stable and maintainable again.',
    'services.s5Tag1': 'Refactoring',
    'services.s5Tag2': 'Performance Optimization',
    'services.s5Tag3': 'Tech Debt Management',
    'services.s6Title': 'Tech Consulting & Architecture Advisory',
    'services.s6Desc': 'Technology selection, architecture review, MVP planning, and R&D process consulting for startups and transforming enterprises — fewer detours.',
    'services.s6Tag1': 'Architecture Review',
    'services.s6Tag2': 'Tech Selection',
    'services.s6Tag3': 'MVP Validation',
    'services.ctaTitle': 'Not sure where to start?',
    'services.ctaSub': 'Tell us your goals and scenarios. We will share a preliminary technical path and a free assessment within 24 hours.',
    'services.ctaBtn': 'Free Needs Assessment',

    /* ---------- Process ---------- */
    'process.label': 'Process',
    'process.titleHtml': 'Five steps, a delivery process that stays <em>clear and visible</em>',
    'process.sub': 'Every stage has clear deliverables and acceptance criteria, keeping budget and progress under control.',
    'process.p1Title': 'Discovery',
    'process.p1Desc': '1-on-1 conversations on business goals, use cases, and boundaries; prioritize scope and identify feasibility and potential risks.',
    'process.p1Out': 'Requirements · Feasibility Assessment',
    'process.p2Title': 'Proposal & Quote',
    'process.p2Desc': 'Define the technical architecture, page and feature prototypes, and a milestone plan to establish transparent pricing and collaboration cadence.',
    'process.p2Out': 'Technical Proposal · Milestone Plan',
    'process.p3Title': 'Agile Development',
    'process.p3Desc': 'Break tasks down by milestone and move fast in small steps, syncing progress weekly and keeping a testable environment available at all times.',
    'process.p3Out': 'Iterations · Weekly Sync',
    'process.p4Title': 'Testing & Acceptance',
    'process.p4Desc': 'Functional, compatibility, and performance testing with staged acceptance to ensure stable, controllable launch quality.',
    'process.p4Out': 'Test Reports · Staged Acceptance',
    'process.p5Title': 'Launch & Support',
    'process.p5Desc': 'Standardized launch documentation and deployment materials, with ongoing bug fixes, version iterations, and operations support.',
    'process.p5Out': 'Launch Delivery · Long-Term Support',

    /* ---------- Tech Stack ---------- */
    'stack.label': 'Tech Stack',
    'stack.titleHtml': 'Proven and stable<br /><em>technology choices</em>',
    'stack.sub': "We don't chase obscure concepts — only active, maintainable, battle-tested technologies.",
    'stack.quote': 'From front-end interaction to back-end architecture, from data storage to cloud deployment, one core engineer connects the entire stack — reducing collaboration overhead.',
    'stack.card1Title': 'Frontend & Interaction',
    'stack.card2Title': 'Backend & Services',
    'stack.card3Title': 'Data & Storage',
    'stack.card4Title': 'Deployment & Operations',
    'stack.tagVanilla': 'Vanilla JS',
    'stack.tagVector': 'Vector Database',
    'stack.tagPrivate': 'Private Deployment',
    'stack.tagCloud': 'Cloud Services',
    'stack.eco1': 'WeChat Ecosystem',
    'stack.eco2': 'Douyin Open Platform',
    'stack.eco3': 'Alipay Mini Program',
    'stack.eco4': 'WeCom',
    'stack.eco5': 'DingTalk',
    'stack.eco6': 'Feishu',
    'stack.eco7': 'Alibaba Cloud / Tencent Cloud',
    'stack.eco8': 'API Integration',

    /* ---------- Cases ---------- */
    'cases.label': 'Cases',
    'cases.titleHtml': 'Selected <em>Projects</em>',
    'cases.sub': 'Real projects delivered from 0 to 1; information involving client privacy has been anonymized.',
    'cases.c1Tag': 'Web · Brand Website',
    'cases.c1Title': 'Corporate Brand Website Redesign',
    'cases.c1Desc': 'A bilingual corporate website with a rebuilt information architecture and visual system, CMS, performance optimization, and SEO/GEO foundations.',
    'cases.c2Tag': 'Mini Program',
    'cases.c2Title': 'Restaurant Chain Membership Mini Program',
    'cases.c2Desc': 'In-store ordering, member stored value, points mall, and order verification, integrated with WeChat Pay and WeCom notifications.',
    'cases.c2Tag1': 'WeChat Mini Program',
    'cases.c3Tag': 'SaaS · Management System',
    'cases.c3Title': 'Small-Business SaaS Inventory System',
    'cases.c3Desc': 'Integrated inventory, order, customer, and finance management, with a real-time dashboard supporting business decisions and process efficiency.',
    'cases.c4Title': 'Enterprise Knowledge Base AI Q&A Assistant',
    'cases.c4Desc': 'RAG-based private knowledge Q&A with document parsing, vector retrieval, multi-turn dialogue, and WeChat access.',
    'cases.c4Tag1': 'Vector Database',
    'cases.c5Tag': 'Tool · Automation',
    'cases.c5Title': 'Data Collection & Automated Reporting Tool',
    'cases.c5Desc': 'Scheduled collection from multiple sources, cleaned and aggregated into automated daily reports pushed to WeCom groups.',
    'cases.c5Tag1': 'Scheduled Tasks',
    'cases.c6Tag': 'H5 · Interactive Marketing',
    'cases.c6Title': 'Interactive Brand Campaign H5',
    'cases.c6Desc': 'QR-code lucky draws, referral leaderboards, and quiz challenges, with backend analytics and participant list export.',
    'cases.c6Tag1': 'Vanilla JS',
    'cases.note': '* Due to client confidentiality agreements, some project information has been anonymized. Contact us directly to learn more about project delivery details.',

    /* ---------- Why SYNKUE ---------- */
    'why.label': 'Why SYNKUE',
    'why.titleHtml': 'Co-creating through synergy — <em>a partner you can trust long-term</em>',
    'why.sub': 'Engineering discipline in every detail, putting your budget where it creates real value.',
    'why.w1Metric': 'Intermediate Layers',
    'why.w1Title': 'Direct Access to a Senior Engineer',
    'why.w1Desc': 'A core full-stack engineer is responsible for everything from solution design to implementation — no relayed requirements, faster decisions.',
    'why.w2Metric': 'Business-Hour Response',
    'why.w2Title': 'Agile, Transparent Collaboration',
    'why.w2Desc': 'Weekly progress updates, always-accessible test environments, and issues surfaced and resolved early — no black-box delivery.',
    'why.w3Metric': '% Milestone Acceptance',
    'why.w3Title': 'Transparent Delivery & Support',
    'why.w3Desc': 'Staged acceptance with launch docs, deployment materials, and operations support delivered on time — full visibility into progress and quality.',
    'why.w4Metric': '% Cost Optimization',
    'why.w4Title': 'Cost-Effective Partnership',
    'why.w4Desc': 'A lean collaboration chain with transparent pricing and no hidden fees — more cost-effective than traditional outsourcing for the same scope.',
    'why.modesTitle': 'Engagement Models',
    'why.modesNote': 'Choose the collaboration model that best fits your project stage and team.',
    'why.m1Title': 'Turnkey Project',
    'why.m1Desc': 'For new products from 0 to 1 or complete redesigns — full ownership from requirements to launch.',
    'why.m1b1': 'Requirements & solution design',
    'why.m1b2': 'Design, development, testing & launch',
    'why.m1b3': 'Milestone-based staged delivery',
    'why.m2Title': 'Agile Iteration',
    'why.m2Desc': 'For existing products that keep evolving — scheduled iterations with flexible response to business changes.',
    'why.m2b1': 'Feature iteration & UX optimization',
    'why.m2b2': 'Refactoring, bug fixing & performance tuning',
    'why.m2b3': 'Flexible engagement by cycle or on demand',
    'why.m3Title': 'Technical Advisor',
    'why.m3Desc': 'For teams that need long-term technical support — architecture review, technology selection, and R&D collaboration.',
    'why.m3b1': 'Architecture review & tech selection',
    'why.m3b2': 'Code review & quality assurance',
    'why.m3b3': 'Monthly or on-demand long-term collaboration',

    /* ---------- FAQ ---------- */
    'faq.label': 'FAQ',
    'faq.titleHtml': 'Before we start,<br /><em>you may want to know</em>',
    'faq.sub': 'Transparent answers about service scope, timeline and cost, delivery quality, and after-sales support.',
    'faq.hintHtml': 'Still have questions? <a href="#contact">Contact us directly</a> — we usually reply within 1 business hour.',
    'faq.q1': 'What software development services does SYNKUE provide?',
    'faq.a1Html': 'SYNKUE provides <strong>custom websites and brand portals</strong>, <strong>WeChat / Douyin / Alipay mini programs and H5</strong>, <strong>enterprise management systems</strong> (CRM, inventory, OA, dashboards), <strong>AI applications, Agents, and RAG knowledge bases</strong>, existing-project iteration, refactoring and performance optimization, plus technology selection and architecture consulting.',
    'faq.q2': 'What are the typical timeline and cost of a custom project?',
    'faq.a2': 'Timeline and cost depend on scope: a marketing website usually takes 1–2 weeks, a mini program or management system 2–6 weeks, and complex platforms are delivered in phases. Pricing is quoted transparently from a requirements list, typically optimizing 30%–60% of the investment compared with traditional outsourcing for the same scope. Start with a free needs discussion to get an assessment and quote.',
    'faq.q3': 'How do you ensure delivery quality and transparent progress?',
    'faq.a3Html': 'SYNKUE uses <strong>milestone-based delivery</strong>: after requirements and solution sign-off, work is broken into acceptable stage goals, with a testable environment and progress sync at every stage; after functional, compatibility, and performance testing, we accept stage by stage before launching.',
    'faq.q4': 'How are launch documentation and ongoing operations supported?',
    'faq.a4Html': 'After acceptance and settlement, we deliver the required <strong>deployment documentation, user guides, and operations guidelines</strong>, and assist with launch deployment and account setup. After launch, we continue to provide bug fixes, version iterations, and operations support to keep your project running smoothly.',
    'faq.q5': 'What collaboration models do you support? Can we work remotely?',
    'faq.a5Html': 'We support <strong>turnkey projects, agile iteration, and long-term technical advisory</strong>. SYNKUE provides remote collaboration to clients nationwide, handling communication, demos, and delivery via WeChat, phone, video calls, and online project management tools.',
    'faq.q6': 'What after-sales and operations support do you provide after delivery?',
    'faq.a6': 'Long-term technical support including bug fixes, version iterations, server deployment and operations, and security and performance inspections; responses within 1 business hour, with 24/7 communication available for urgent issues.',
    'faq.q7': 'How do we get started?',
    'faq.a7Html': 'Contact SYNKUE via the WeChat QR code on this page, phone <a href="tel:18051738385">180 5173 8385</a>, or email <a href="mailto:yuxink@126.com">yuxink@126.com</a>, or fill in the inquiry form. We will reply within 24 hours (usually within 1 business hour) with a free solution assessment and pricing suggestion — no obligation to commit.',

    /* ---------- Contact ---------- */
    'contact.label': 'Contact',
    'contact.titleHtml': "Let's <em>connect more possibilities</em>.",
    'contact.sub': "Whether it's business collaboration, technical exchange, or exploring digital innovation, we look forward to connecting with you. Let good ideas meet, let expertise work in synergy, and let more possibilities become reality.",
    'contact.qrLabel': 'Scan to Add',
    'contact.wxAlt': 'SYNKUE WeChat QR code',
    'contact.qrTitle': 'Please mention "Project Inquiry" when adding us',
    'contact.qrSub': '1-on-1 communication · Free needs assessment · No obligation',
    'contact.qrBadge1': 'Reply within 1 business hour',
    'contact.qrBadge2': 'Remote collaboration nationwide',
    'contact.tilePhoneLabel': 'Phone · Same as WeChat',
    'contact.tileEmailLabel': 'Email',
    'contact.tileScopeLabel': 'Service Area',
    'contact.tileScopeValue': 'Nationwide · Remote',
    'contact.tileScopeSub': 'Online communication & delivery',
    'contact.tileHoursLabel': 'Hours',
    'contact.tileHoursValue': '09:00 — 22:00',
    'contact.tileHoursSub': 'Including weekends · Reply within 1 hour',
    'contact.tileCardValue': 'View Digital Card',
    'contact.tileCardSub': 'Includes WeChat & website QR codes · Save to gallery',
    'contact.formTitle': 'Quick Project Inquiry',
    'contact.formDesc': "Briefly describe your idea and goals — we'll get back to you soon with an initial assessment.",
    'contact.fName': 'Your Name',
    'contact.fNamePh': 'e.g. Mr. Zhang / Ms. Li',
    'contact.fContact': 'Contact Info',
    'contact.fContactPh': 'Phone / WeChat / Email',
    'contact.fType': 'Project Type',
    'contact.fType1': 'Custom Website / Brand Portal',
    'contact.fType2': 'Mini Program / H5 / Interactive Marketing',
    'contact.fType3': 'Enterprise System / Digitalization',
    'contact.fType4': 'AI Application / Agent',
    'contact.fType5': 'Software Outsourcing / Code Iteration',
    'contact.fType6': 'Tech Consulting / Architecture',
    'contact.fType7': 'Other',
    'contact.fMessage': 'Project Details',
    'contact.fMessagePh': 'e.g. We need a corporate website with product showcase, news, and online inquiries, launching within one month...',
    'contact.fSubmit': 'Submit · Get a Free Assessment',
    'contact.fNoteHtml': 'Submitting opens your email client to send to <b>yuxink@126.com</b><br />You can also scan the QR code or call us directly.',

    /* ---------- Footer ---------- */
    'footer.heroZh': 'SYNKUE',
    'footer.heroEn': '星鹊软件',
    'footer.slogan': 'Creating value through synergy, unlocking possibilities through connection.',
    'footer.desc': 'Built on Synergy and Connection, with technology as our bridge. Through software and digital innovation, we connect your business operations, improve collaboration efficiency, and make every connection create value.',
    'footer.logoAlt': 'SYNKUE brand mark',
    'footer.status': '2026 · Open for Collaboration',
    'footer.colServicesHtml': 'Services<small>What We Do</small>',
    'footer.colExploreHtml': 'Explore<small>Quick Links</small>',
    'footer.colContactHtml': 'Contact<small>Get in Touch</small>',
    'footer.explore1': 'Our Philosophy',
    'footer.explore2': 'Core Values',
    'footer.explore3': 'Vision & Story',
    'footer.scope': 'Remote collaboration nationwide',
    'footer.hours': '09:00 — 22:00 (Incl. weekends)',

    /* ---------- Digital Card ---------- */
    'card.title': 'SYNKUE · Digital Business Card',
    'card.sub': 'Scan to visit www.synkue.com · Download the high-resolution card',
    'card.closeAria': 'Close',
    'card.front': 'Front',
    'card.back': 'Back',
    'card.visionHtml': 'Synergy Creates Value<br />Connection Unlocks Possibilities',
    'card.siteQrAlt': 'SYNKUE website QR code',
    'card.qrFront': 'Website · Scan to Visit',
    'card.services': 'Websites / Mini Programs / Systems / AI / Outsourcing',
    'card.person': 'Yu Xin',
    'card.role': 'Founder · Full-Stack Engineer',
    'card.wechatSame': 'Same as WeChat',
    'card.scope': 'Nationwide · Remote',
    'card.qrBack': 'WeChat · Scan to Add',
    'card.stripLabel': 'SYNKUE · DIGITAL CARD',
    'card.dlBoth': 'Download Both Sides (PNG)',
    'card.dlFront': 'Front (PNG)',
    'card.dlBack': 'Back (PNG)',
    'card.hint': 'Click the buttons above to save the high-resolution card (PNG) locally',

    /* ---------- Scripts / Toasts / Mail ---------- */
    'toast.required': 'Please fill in your name, contact info, and project details.',
    'toast.success': 'Your email client has opened — send the message to reach us.',
    'toast.cardSaved': 'Business card image downloaded',
    'toast.cardFailed': 'Failed to generate the image. Please try again.',
    'mail.subjectPrefix': '[SYNKUE Website Inquiry] ',
    'mail.name': 'Name: ',
    'mail.contact': 'Contact: ',
    'mail.type': 'Project Type: ',
    'mail.desc': 'Project Details:\n',
    'mail.source': '(Sent from the SYNKUE website form)',
    'mail.defaultType': 'Project Inquiry'
  };

  var current = 'zh';
  var cache = new WeakMap();

  function getCache(el) {
    var c = cache.get(el);
    if (!c) {
      c = { text: el.textContent, html: el.innerHTML, attrs: {} };
      cache.set(el, c);
    }
    return c;
  }

  function applyTextNodes(isEn) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var c = getCache(el);
      var key = el.getAttribute('data-i18n');
      var val = isEn && Object.prototype.hasOwnProperty.call(EN, key) ? EN[key] : c.text;
      if (el.textContent !== val) el.textContent = val;
    });
  }

  function applyHtmlNodes(isEn) {
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var c = getCache(el);
      var key = el.getAttribute('data-i18n-html');
      var val = isEn && Object.prototype.hasOwnProperty.call(EN, key) ? EN[key] : c.html;
      if (el.innerHTML !== val) el.innerHTML = val;
    });
  }

  function applyAttrs(isEn) {
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      var c = getCache(el);
      var spec = el.getAttribute('data-i18n-attr') || '';
      spec.split(';').forEach(function (part) {
        var idx = part.indexOf(':');
        if (idx === -1) return;
        var attr = part.slice(0, idx).trim();
        var key = part.slice(idx + 1).trim();
        if (!attr || !key) return;
        if (!(attr in c.attrs)) c.attrs[attr] = el.getAttribute(attr);
        var val = isEn && Object.prototype.hasOwnProperty.call(EN, key) ? EN[key] : c.attrs[attr];
        if (val == null) el.removeAttribute(attr);
        else el.setAttribute(attr, val);
      });
    });
  }

  var initialized = false;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setLang(lang) {
    current = lang === 'en' ? 'en' : 'zh';
    var isEn = current === 'en';
    document.documentElement.setAttribute('lang', isEn ? 'en' : 'zh-CN');
    applyTextNodes(isEn);
    applyHtmlNodes(isEn);
    applyAttrs(isEn);
    try { localStorage.setItem('synkue-lang', current); } catch (e) { /* ignore */ }
    document.dispatchEvent(new CustomEvent('synkue:langchange', { detail: { lang: current } }));
    if (initialized && toggleBtn && !reducedMotion) {
      toggleBtn.classList.remove('is-pulsing');
      void toggleBtn.offsetWidth;
      toggleBtn.classList.add('is-pulsing');
    }
  }

  function t(key, fallback) {
    if (current === 'en' && Object.prototype.hasOwnProperty.call(EN, key)) return EN[key];
    return fallback;
  }

  window.SYNKUE_I18N = {
    getLang: function () { return current; },
    setLang: setLang,
    toggle: function () { setLang(current === 'en' ? 'zh' : 'en'); },
    t: t,
    en: EN
  };

  var toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () { window.SYNKUE_I18N.toggle(); });
    toggleBtn.addEventListener('animationend', function (e) { if (e.target === toggleBtn) toggleBtn.classList.remove('is-pulsing'); });
  }

  var saved = null;
  try { saved = localStorage.getItem('synkue-lang'); } catch (e) { /* ignore */ }
  setLang(saved === 'en' ? 'en' : 'zh');
  initialized = true;
})();
