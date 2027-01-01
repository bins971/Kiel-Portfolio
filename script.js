/* ==========================================================================
   Kiel Vincent Alpapara — Portfolio Interactions & Smart Portfolio Guide
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Warm Editorial Light <-> Warm Obsidian Dark)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  function syncThemeUI() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (themeIcon) {
      themeIcon.className = isDark ? 'fa-regular fa-sun' : 'fa-regular fa-moon';
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  syncThemeUI();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('kiel-portfolio-theme', 'light'); } catch (e) {}
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('kiel-portfolio-theme', 'dark'); } catch (e) {}
      }
      syncThemeUI();
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById('mobile-drawer');
  const menuOpen = document.getElementById('menu-open');
  const menuClose = document.getElementById('menu-close');
  const menuBackdrop = document.getElementById('menu-backdrop');

  function setMobileMenu(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (menuOpen) menuOpen.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuOpen) menuOpen.addEventListener('click', () => setMobileMenu(true));
  if (menuClose) menuClose.addEventListener('click', () => setMobileMenu(false));
  if (menuBackdrop) menuBackdrop.addEventListener('click', () => setMobileMenu(false));

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* ------------------------------------------------------------------------
     3. Scroll Reveals & Active Nav Indicator
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Project Category Filter (Segmented Control)
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('#project-filters .seg-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const featuredContainer = document.getElementById('featured-projects');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      let visibleFeatured = 0;
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match && card.classList.contains('project-card--featured')) {
          visibleFeatured++;
        }
      });

      if (featuredContainer) {
        featuredContainer.style.display = visibleFeatured > 0 ? '' : 'none';
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Honest Fit Data (Served inside "Ask about Kiel" Guide when asked)
     ------------------------------------------------------------------------ */
  const FIT_DATA = {
    general: {
      proSub: 'What you get from day one',
      conSub: 'Honest limitations to know',
      verdict:
        '<strong>Bottom line:</strong> A strong pick if you want a hands-on junior developer who already builds and deploys real web and mobile apps, rather than a senior systems architect.',
      pros: [
        {
          title: 'Builds and deploys real apps, not just mockups',
          body: 'Already built and deployed live apps (X-Icon Garage and Smart Expense Tracker) using React, Node.js, PostgreSQL, MongoDB, JWT login, and role-based access control.'
        },
        {
          title: 'Comfortable on both backend and UI',
          body: 'Can take a feature from database tables and REST routes all the way to clean, responsive pages without needing separate handoffs.'
        },
        {
          title: 'Picks up different stacks quickly',
          body: 'Has built projects with JavaScript, TypeScript, Kotlin, Jetpack Compose, Python, SQL, and Bluetooth Low Energy instead of sticking to one tutorial stack.'
        },
        {
          title: 'Clear communication and ownership',
          body: 'Asks direct questions early instead of guessing, and pays attention to whether real users find the app easy to use.'
        }
      ],
      cons: [
        {
          title: 'Still early in his career',
          body: 'Currently finishing his BS in Computer Science at Cavite State University (Bacoor) and has not yet maintained large enterprise systems with millions of users.',
          mitigation: 'Makes up for it with solid CS fundamentals, live self-deployed apps, and fast learning from senior code reviews.'
        },
        {
          title: 'Still growing in automated testing and DevOps',
          body: 'Most of his experience is in building features and checking APIs with Postman rather than managing Kubernetes clusters or large automated test suites.',
          mitigation: 'Ready to follow your team’s existing CI and testing workflow from day one.'
        },
        {
          title: 'Works best with clear goals',
          body: 'Moves fastest when expectations and priorities are clear, and slows down when requirements stay vague.',
          mitigation: 'Writes down scope and milestones early before starting to code.'
        },
        {
          title: 'Balancing final school commitments if full-time',
          body: 'If a role requires strict on-site hours during university exam weeks, some schedule coordination is needed.',
          mitigation: 'Communicates his schedule ahead of time and stays reliable on deadlines.'
        }
      ]
    },
    fullstack: {
      proSub: 'Engineering team strengths',
      conSub: 'Where mentoring helps most',
      verdict:
        '<strong>For engineering leads:</strong> Great junior hire for a product team using React, TypeScript, Node.js, and SQL or NoSQL databases.',
      pros: [
        {
          title: 'Real experience with Auth, RBAC, and relational data',
          body: 'Has already implemented JWT authentication, user roles, and PostgreSQL/MongoDB storage in live business systems.'
        },
        {
          title: 'Less friction between design and backend',
          body: 'Can refine UI states, error messages, and responsive layouts while also debugging Express routes and SQL queries.'
        },
        {
          title: 'Writes clean TypeScript and modular code',
          body: 'Built a reusable TypeScript BLE service library, showing a solid grasp of clean interfaces and maintainable structure.'
        },
        {
          title: 'Open to feedback and code reviews',
          body: 'Treats PR reviews as the best way to improve rather than taking feedback personally.'
        }
      ],
      cons: [
        {
          title: 'Not a solo senior architect yet',
          body: 'Should not be the only person designing high-scale distributed microservices or strict enterprise compliance from scratch.',
          mitigation: 'Does his best work alongside a mid or senior engineer who sets the overall architecture.'
        },
        {
          title: 'Limited heavy cloud infrastructure experience',
          body: 'Hands-on deployment has mainly been Railway, Git workflows, and managed databases rather than AWS clusters or Terraform.',
          mitigation: 'Understands deployment basics well and learns new tooling quickly.'
        },
        {
          title: 'Can spend extra time polishing UI details',
          body: 'Likes making interfaces look right, so tight sprints on internal tools benefit from clear timeboxing.',
          mitigation: 'Checks upfront whether a task needs quick MVP speed or full customer-facing polish.'
        },
        {
          title: 'Automated test depth is still developing',
          body: 'Strong with manual checks and Postman API testing, and still building deeper habits with Jest or Playwright suites.',
          mitigation: 'Happily follows team testing standards on every pull request.'
        }
      ]
    },
    freelance: {
      proSub: 'Value for founders &amp; clients',
      conSub: 'Good to know before starting',
      verdict:
        '<strong>For clients &amp; founders:</strong> A solid fit for MVPs, booking or management apps, online stores, and clean websites on a practical budget.',
      pros: [
        {
          title: 'Takes an idea all the way to a live site',
          body: 'Handles layout, frontend, backend API, database setup, and Railway hosting so you do not have to juggle multiple developers.'
        },
        {
          title: 'Thinks in real business workflows',
          body: 'Has built booking systems, product catalogs, and budget tools, so he understands admin views, customer flows, and day-to-day operations.'
        },
        {
          title: 'Straightforward scope and regular updates',
          body: 'Points out trade-offs early and shares live previews along the way so there are no surprises at launch.'
        },
        {
          title: 'Modern, mobile-friendly design included',
          body: 'Skips generic templates and builds interfaces that feel trustworthy and easy to use on both phones and desktops.'
        }
      ],
      cons: [
        {
          title: 'Solo developer, not a 24/7 agency',
          body: 'Cannot take on massive multi-month enterprise rebuilds with overnight turnaround alone.',
          mitigation: 'Splits projects into realistic 1 to 4 week milestones with clear deliverables.'
        },
        {
          title: 'Not a dedicated brand strategist or copywriter',
          body: 'Can write clean interface labels and layout structure, though projects move fastest when you already have your core business copy and branding.',
          mitigation: 'Helps organize your existing content clearly during kickoff.'
        },
        {
          title: 'Needs clear scope before coding starts',
          body: 'Constant changes mid-build slow down delivery and complicate the codebase.',
          mitigation: 'Agrees on a simple written feature list before starting each milestone.'
        },
        {
          title: 'Based in Philippine time (UTC+8)',
          body: 'Live calls with US or EU clients require a bit of schedule planning.',
          mitigation: 'Responsive over async messages and flexible for scheduled check-ins.'
        }
      ]
    }
  };

  function renderGuideFitContent(lensKey) {
    const data = FIT_DATA[lensKey] || FIT_DATA.general;
    const prosHtml = data.pros
      .map(
        (item) => `<li><strong>${item.title}:</strong> ${item.body}</li>`
      )
      .join('');
    const consHtml = data.cons
      .map(
        (item) =>
          `<li><strong>${item.title}:</strong> ${item.body}<span class="guide-mitigation">How I handle it: ${item.mitigation.replace(/^Mitigation:\s*/i, '')}</span></li>`
      )
      .join('');

    return `
      <div class="guide-pro-con-grid">
        <div class="guide-box guide-box--pro">
          <div class="guide-box-title">+ Pros (${data.proSub})</div>
          <ul class="guide-bullets">${prosHtml}</ul>
        </div>
        <div class="guide-box guide-box--con">
          <div class="guide-box-title">− Cons (${data.conSub})</div>
          <ul class="guide-bullets">${consHtml}</ul>
        </div>
      </div>
      <p style="margin-top: 0.75rem;">${data.verdict}</p>
    `;
  }

  /* ------------------------------------------------------------------------
     6. About Section Tabs
     ------------------------------------------------------------------------ */
  const aboutTabs = document.querySelectorAll('#about-tabs .seg-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  aboutTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      aboutTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      tabPanes.forEach((pane) => {
        pane.classList.toggle('is-active', pane.id === `pane-${target}`);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Contact Utilities (Copy Email, Topic Chips, Mailto Form)
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 1800);
      } catch (e) {
        copyEmailBtn.textContent = 'Copied';
      }
    });
  }

  const topicChips = document.querySelectorAll('#topic-chips .topic-chip');
  const topicInput = document.getElementById('contact-topic');

  function setTopic(topicName) {
    if (topicInput) topicInput.value = topicName;
    topicChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.topic === topicName);
    });
  }

  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => setTopic(chip.dataset.topic));
  });

  document.querySelectorAll('[data-select-topic]').forEach((link) => {
    link.addEventListener('click', () => {
      setTopic(link.dataset.selectTopic);
    });
  });

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const topic = topicInput ? topicInput.value : 'Portfolio Inquiry';
      const message = document.getElementById('contact-message').value.trim();

      const subject = encodeURIComponent(`[${topic}] Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`
      );

      if (formStatus) {
        formStatus.textContent = 'Opening your email app with this message ready to send…';
      }
      window.location.href = `mailto:kielvincentalpapara003@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* ------------------------------------------------------------------------
     8. Smart Portfolio Guide ("Ask About Kiel") — Clean, Grounded Local Engine
     ------------------------------------------------------------------------ */
  const guideDrawer = document.getElementById('guide-drawer');
  const guideBackdrop = document.getElementById('guide-backdrop');
  const guideClose = document.getElementById('guide-close');
  const guideMessages = document.getElementById('guide-messages');
  const guideForm = document.getElementById('guide-form');
  const guideInput = document.getElementById('guide-input');

  const PROJECT_BRIEFS = {
    'x-icon': {
      title: 'X-Icon Garage',
      summary:
        'Kiel’s flagship live business system. It is an automotive garage management and customer booking platform built with React, Node.js, and PostgreSQL on Railway.',
      highlights: [
        'Implements authentication and role-based access control (RBAC) for staff vs. customers.',
        'Relational PostgreSQL data model handling bookings, services, and operational workflows.',
        'Live and testable right now in production on Railway.'
      ],
      links: [
        { label: 'Open Live App ↗', href: 'https://x-icon-garage.up.railway.app', external: true },
        { label: 'GitHub Repo ↗', href: 'https://github.com/bins971/X-Icon-Garage.git', external: true }
      ]
    },
    expense: {
      title: 'Smart Expense Tracker & Budget Advisor',
      summary:
        'A deployed MERN-stack personal finance web app that logs expenses, categorizes spending, and gives practical budget recommendations.',
      highlights: [
        'Built with React, Node.js, Express, and MongoDB with RESTful API architecture.',
        'Focuses on turning raw transaction logs into clear, digestible spending insights.',
        'Live production deployment hosted on Railway.'
      ],
      links: [
        {
          label: 'Open Live App ↗',
          href: 'https://smart-expense-tracker-and-budget-advisor-system-production.up.railway.app',
          external: true
        },
        {
          label: 'GitHub Repo ↗',
          href: 'https://github.com/bins971/Smart-Expense-Tracker-and-Budget-Advisor-System.git',
          external: true
        }
      ]
    },
    translator: {
      title: 'Hybrid Android Translator',
      summary:
        'Native Android translation app combining speech-to-text, text-to-speech, and automatic online/offline fallback.',
      highlights: [
        'Written in Kotlin using Jetpack Compose for modern declarative Android UI.',
        'Integrates OpenAI API when online while gracefully handling offline translation scenarios.'
      ],
      links: [{ label: 'GitHub Repo ↗', href: 'https://github.com/bins971/Translator.git', external: true }]
    },
    ble: {
      title: 'BLE (Bluetooth Low Energy) Service Library',
      summary:
        'A reusable TypeScript service library built to simplify Bluetooth Low Energy scanning, device connections, and GATT communication across Native and Web BLE.',
      highlights: [
        'Demonstrates clean TypeScript architecture beyond standard CRUD web apps.',
        'Handles connection states and device communication cleanly for hardware-connected features.'
      ],
      links: [{ label: 'View GitHub Profile ↗', href: 'https://github.com/bins971', external: true }]
    },
    sh4rp: {
      title: 'SH4RP Streetwear',
      summary:
        'Streetwear e-commerce platform built with React, Node.js, and MongoDB featuring dynamic product filtering and cart management.',
      highlights: [
        'Combines bold streetwear merchandising UI with full-stack catalog and cart state.',
        'Shows Kiel’s eye for brand presentation alongside functional e-commerce logic.'
      ],
      links: [{ label: 'View GitHub Profile ↗', href: 'https://github.com/bins971', external: true }]
    },
    coffee: {
      title: 'Aurum Coffee Shop',
      summary:
        'Responsive brand website for a coffee shop focusing on warm visual craft, layout pacing, and clean vanilla HTML/CSS/JS.',
      highlights: ['Built with clean vanilla HTML, CSS, and JavaScript so it loads fast and works smoothly on mobile.'],
      links: [{ label: 'GitHub Repo ↗', href: 'https://github.com/bins971/Coffee__Shop.git', external: true }]
    },
    speedtype: {
      title: 'Speed Type',
      summary:
        'Browser-based typing speed game calculating real-time WPM and accuracy metrics.',
      highlights: ['Clean DOM event handling, live timing math, and responsive user feedback in vanilla JS.'],
      links: [{ label: 'GitHub Repo ↗', href: 'https://github.com/bins971/Speed-Type.git', external: true }]
    },
    dodge: {
      title: 'Dodge the Creeps',
      summary:
        '2D arcade survival game built with Godot Engine and GDScript featuring wave spawning, movement physics, and score tracking.',
      highlights: ['Demonstrates game loop fundamentals, signals, and interactive state outside web apps.'],
      links: [{ label: 'GitHub Repo ↗', href: 'https://github.com/bins971/Dodge-the-Creeps-.git', external: true }]
    }
  };

  function buildResponse(rawQuery) {
    const q = rawQuery.toLowerCase().trim();

    // Direct project trigger or keyword match
    if (q.startsWith('project:')) {
      const key = q.replace('project:', '').trim();
      return formatProjectReply(PROJECT_BRIEFS[key]);
    }
    if (q.includes('x-icon') || q.includes('xicon') || q.includes('garage')) {
      return formatProjectReply(PROJECT_BRIEFS['x-icon']);
    }
    if (q.includes('expense') || q.includes('budget')) {
      return formatProjectReply(PROJECT_BRIEFS.expense);
    }
    if (q.includes('translator') || q.includes('kotlin') || q.includes('android')) {
      return formatProjectReply(PROJECT_BRIEFS.translator);
    }
    if (q.includes('ble') || q.includes('bluetooth')) {
      return formatProjectReply(PROJECT_BRIEFS.ble);
    }
    if (q.includes('sh4rp') || q.includes('sharp') || q.includes('streetwear')) {
      return formatProjectReply(PROJECT_BRIEFS.sh4rp);
    }
    if (q.includes('coffee') || q.includes('aurum')) {
      return formatProjectReply(PROJECT_BRIEFS.coffee);
    }
    if (q.includes('speed') || q.includes('typing')) {
      return formatProjectReply(PROJECT_BRIEFS.speedtype);
    }
    if (q.includes('dodge') || q.includes('godot') || q.includes('game')) {
      return formatProjectReply(PROJECT_BRIEFS.dodge);
    }

    // Pros & Cons / Hiring Fit / Weaknesses
    if (
      q.includes('pro') ||
      q.includes('con') ||
      q.includes('weak') ||
      q.includes('hire') ||
      q.includes('fit') ||
      q.includes('risk') ||
      q.includes('honest') ||
      q.includes('downside') ||
      q.includes('strength')
    ) {
      const initialLens = q.includes('freelance') || q.includes('client')
        ? 'freelance'
        : q.includes('full-stack') || q.includes('fullstack') || q.includes('team')
          ? 'fullstack'
          : 'general';

      return {
        label: 'Honest Hiring Assessment',
        html: `
          <p>Here is an honest breakdown of hiring <strong>Kiel Vincent Alpapara</strong>. Switch tabs below depending on the role:</p>
          <div class="guide-lens-tabs" role="tablist" aria-label="Hiring perspective">
            <button type="button" class="guide-lens-btn ${initialLens === 'general' ? 'is-active' : ''}" data-guide-lens="general">Overall</button>
            <button type="button" class="guide-lens-btn ${initialLens === 'fullstack' ? 'is-active' : ''}" data-guide-lens="fullstack">Full-Stack Team</button>
            <button type="button" class="guide-lens-btn ${initialLens === 'freelance' ? 'is-active' : ''}" data-guide-lens="freelance">Freelance / Client</button>
          </div>
          <div class="guide-fit-body">${renderGuideFitContent(initialLens)}</div>
        `,
        links: [
          { label: 'Contact Kiel', href: '#contact' },
          { label: 'Download Resume (PDF)', href: 'Kiel Cv.pdf', download: true }
        ]
      };
    }

    // Portfolio Tour / Projects Overview
    if (
      q.includes('portfolio') ||
      q.includes('project') ||
      q.includes('tour') ||
      q.includes('work') ||
      q.includes('best') ||
      q.includes('demo')
    ) {
      return {
        label: 'Portfolio Walkthrough',
        html: `
          <p>If you only have <strong>2 minutes</strong>, check these three builds first:</p>
          <ul class="guide-bullets">
            <li><strong>X-Icon Garage (Live):</strong> Best example of full-stack business logic, built with React, Node.js, PostgreSQL, JWT auth, and RBAC on Railway.</li>
            <li><strong>Smart Expense Tracker (Live):</strong> Shows data modeling and budget insights built with React, Node.js, and MongoDB.</li>
            <li><strong>Hybrid Android Translator &amp; BLE Library:</strong> Shows Kiel goes beyond web pages by writing Kotlin/Jetpack Compose apps and TypeScript BLE layers too.</li>
          </ul>
          <p>Click <strong>Brief →</strong> on any card in Selected Work for a deeper breakdown.</p>
        `,
        links: [
          { label: 'Jump to Selected Work', href: '#work' },
          { label: 'Open X-Icon Garage ↗', href: 'https://x-icon-garage.up.railway.app', external: true }
        ]
      };
    }

    // About Kiel / Background / Education / Experience
    if (
      q.includes('about') ||
      q.includes('who') ||
      q.includes('bio') ||
      q.includes('background') ||
      q.includes('education') ||
      q.includes('school') ||
      q.includes('college') ||
      q.includes('cvsu') ||
      q.includes('where') ||
      q.includes('location') ||
      q.includes('experience') ||
      q.includes('ojt') ||
      q.includes('intern') ||
      q.includes('dv consulting')
    ) {
      return {
        label: 'About Kiel',
        html: `
          <p><strong>Kiel Vincent B. Alpapara</strong> is a junior web and systems developer based in <strong>Las Piñas City, Philippines</strong>.</p>
          <ul class="guide-bullets">
            <li><strong>Internship (OJT):</strong> IT Intern at DV Consulting Inc., Muntinlupa City (August 2025 to October 2025).</li>
            <li><strong>Education:</strong> BS in Computer Science at Cavite State University, Bacoor (2022 to Present), and ICT Track graduate at Saint Francis of Assisi College, Las Piñas (2020 to 2022).</li>
            <li><strong>Focus:</strong> IT roles and software development, building clean and practical business apps with React, Node.js, PostgreSQL, REST APIs, login flows, and role-based permissions, plus Android/Kotlin and BLE projects.</li>
          </ul>
        `,
        links: [
          { label: 'Read About Section', href: '#about' },
          { label: 'Ask Pros & Cons', prompt: 'What are the pros and cons of hiring Kiel?' }
        ]
      };
    }

    // Tech Stack / Skills
    if (
      q.includes('skill') ||
      q.includes('stack') ||
      q.includes('tech') ||
      q.includes('react') ||
      q.includes('node') ||
      q.includes('database') ||
      q.includes('postgres') ||
      q.includes('mongo') ||
      q.includes('typescript') ||
      q.includes('python') ||
      q.includes('backend') ||
      q.includes('frontend')
    ) {
      return {
        label: 'Technical Stack',
        html: `
          <p>Kiel’s day-to-day stack centers on modern JavaScript/TypeScript full-stack development:</p>
          <ul class="guide-bullets">
            <li><strong>Languages:</strong> JavaScript, TypeScript, Kotlin, Python, SQL</li>
            <li><strong>Frontend:</strong> React, HTML5, CSS3, responsive UI/UX systems</li>
            <li><strong>Backend:</strong> Node.js, Express, REST APIs, JWT Authentication, Role-Based Access Control (RBAC)</li>
            <li><strong>Databases &amp; Cloud:</strong> PostgreSQL, MongoDB, Railway, Git, Postman</li>
            <li><strong>Mobile / Hardware:</strong> Android (Kotlin, Jetpack Compose), Native &amp; Web BLE</li>
          </ul>
        `,
        links: [{ label: 'View Stack Breakdown', href: '#about' }]
      };
    }

    // Contact / Resume / Availability / Freelance
    if (
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('phone') ||
      q.includes('resume') ||
      q.includes('cv') ||
      q.includes('available') ||
      q.includes('availability') ||
      q.includes('freelance') ||
      q.includes('reach')
    ) {
      return {
        label: 'Contact & Availability',
        html: `
          <p>Kiel is currently open to <strong>junior full-stack roles, IT roles, and scoped freelance projects</strong>.</p>
          <ul class="guide-bullets">
            <li><strong>Email:</strong> kielvincentalpapara003@gmail.com</li>
            <li><strong>Phone:</strong> +63 999 711 2876</li>
            <li><strong>Location:</strong> Las Piñas City, Philippines (UTC+8, remote-friendly)</li>
          </ul>
        `,
        links: [
          { label: 'Go to Contact Form', href: '#contact' },
          { label: 'Download Resume (PDF)', href: 'Kiel Cv.pdf', download: true }
        ]
      };
    }

    // Default / Overview
    return {
      label: 'Portfolio Guide',
      html: `
        <p>Ask anything about <strong>Kiel Vincent Alpapara</strong> and get straightforward answers based on his real projects and CV.</p>
        <ul class="guide-bullets">
          <li><strong>Pros &amp; cons of hiring Kiel</strong> (including honest trade-offs)</li>
          <li><strong>Portfolio walkthrough</strong> (live apps like X-Icon Garage &amp; Expense Tracker)</li>
          <li><strong>Technical stack &amp; background</strong> (React, Node.js, PostgreSQL, Kotlin, BLE)</li>
          <li><strong>Availability, CV &amp; contact</strong></li>
        </ul>
      `,
      links: [
        { label: 'Ask Pros & Cons', prompt: 'What are the pros and cons of hiring Kiel?' },
        { label: 'Selected Work', href: '#work' }
      ]
    };
  }

  function formatProjectReply(proj) {
    if (!proj) return buildResponse('portfolio');
    return {
      label: `Project Brief · ${proj.title}`,
      html: `
        <p><strong>${proj.title}:</strong> ${proj.summary}</p>
        <ul class="guide-bullets">
          ${proj.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      `,
      links: proj.links
    };
  }

  function appendUserMessage(text) {
    if (!guideMessages) return;
    const div = document.createElement('div');
    div.className = 'guide-msg guide-msg--user';
    div.textContent = text;
    guideMessages.appendChild(div);
    guideMessages.scrollTop = guideMessages.scrollHeight;
  }

  function appendGuideMessage(reply) {
    if (!guideMessages) return;
    const div = document.createElement('div');
    div.className = 'guide-msg guide-msg--guide';

    let linksHtml = '';
    if (reply.links && reply.links.length) {
      linksHtml = `<div class="guide-links">${reply.links
        .map((l) => {
          if (l.prompt) {
            return `<button type="button" class="btn btn-secondary btn-sm" data-guide-prompt="${l.prompt}">${l.label}</button>`;
          }
          const attrs = l.external
            ? 'target="_blank" rel="noopener noreferrer"'
            : l.download
              ? 'download'
              : 'data-guide-jump="true"';
          return `<a href="${l.href}" class="btn btn-secondary btn-sm" ${attrs}>${l.label}</a>`;
        })
        .join('')}</div>`;
    }

    div.innerHTML = `<span class="guide-msg-label">${reply.label}</span>${reply.html}${linksHtml}`;
    guideMessages.appendChild(div);

    div.querySelectorAll('[data-guide-jump]').forEach((anchor) => {
      anchor.addEventListener('click', () => closeGuide());
    });

    div.querySelectorAll('[data-guide-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.guidePrompt;
        appendUserMessage(p);
        setTimeout(() => appendGuideMessage(buildResponse(p)), 120);
      });
    });

    const lensBtns = div.querySelectorAll('[data-guide-lens]');
    const fitBody = div.querySelector('.guide-fit-body');
    if (lensBtns.length && fitBody) {
      lensBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          lensBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
          fitBody.innerHTML = renderGuideFitContent(btn.dataset.guideLens);
        });
      });
    }

    guideMessages.scrollTop = guideMessages.scrollHeight;
  }

  let guideInitialized = false;

  function openGuide(contextKey) {
    if (!guideDrawer) return;
    setMobileMenu(false);
    guideDrawer.classList.add('is-open');
    guideDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (!guideInitialized) {
      guideInitialized = true;
      appendGuideMessage(buildResponse('overview'));
    }

    if (contextKey && contextKey !== 'overview') {
      const promptMap = {
        'pros-cons': 'What are the pros and cons of hiring Kiel?',
        about: 'Tell me about Kiel'
      };
      if (contextKey.startsWith('project:')) {
        const key = contextKey.replace('project:', '');
        const title = PROJECT_BRIEFS[key] ? PROJECT_BRIEFS[key].title : key;
        appendUserMessage(`Tell me about ${title}`);
        appendGuideMessage(buildResponse(contextKey));
      } else if (promptMap[contextKey]) {
        appendUserMessage(promptMap[contextKey]);
        appendGuideMessage(buildResponse(promptMap[contextKey]));
      }
    }

    setTimeout(() => {
      if (guideInput) guideInput.focus();
    }, 150);
  }

  function closeGuide() {
    if (!guideDrawer) return;
    guideDrawer.classList.remove('is-open');
    guideDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-guide]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openGuide(trigger.dataset.openGuide || 'overview');
    });
  });

  if (guideClose) guideClose.addEventListener('click', closeGuide);
  if (guideBackdrop) guideBackdrop.addEventListener('click', closeGuide);

  document.querySelectorAll('.guide-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.dataset.prompt;
      appendUserMessage(prompt);
      setTimeout(() => appendGuideMessage(buildResponse(prompt)), 120);
    });
  });

  if (guideForm) {
    guideForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = guideInput.value.trim();
      if (!val) return;
      guideInput.value = '';
      appendUserMessage(val);
      setTimeout(() => appendGuideMessage(buildResponse(val)), 140);
    });
  }

  // Global keyboard shortcuts: 'K' opens guide (when not typing in a field), 'Escape' closes drawers
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if (e.key === 'Escape') {
      if (guideDrawer && guideDrawer.classList.contains('is-open')) closeGuide();
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) setMobileMenu(false);
    } else if ((e.key === 'k' || e.key === 'K') && !isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openGuide('overview');
    }
  });
})();

