/* =========================================================
   Lappy Media — interactions
   ========================================================= */
(function () {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SUPABASE_URL = 'https://niyblpbiexmfaabwambi.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Fa9kyk2SHik47KJwbguA2w_o8ZgJcqO';

  /* ---------- Current year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header state ---------- */
  const header = $('#siteHeader');
  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  /* ---------- Mobile drawer ---------- */
  const drawer = $('#mobileDrawer');
  const navToggle = $('.nav-toggle');
  const drawerClose = $('.drawer-close');
  if (drawer && navToggle) {
    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.setAttribute('aria-label', 'Close menu');
      document.body.classList.add('drawer-open');
      if (drawerClose) drawerClose.focus();
    };
    const closeDrawer = (returnFocus = true) => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('drawer-open');
      if (returnFocus) navToggle.focus();
    };
    navToggle.addEventListener('click', () => {
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
    if (drawerClose) drawerClose.addEventListener('click', () => closeDrawer());
    $$('.drawer-nav a, .drawer-foot a', drawer).forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1120 && drawer.classList.contains('is-open')) closeDrawer(false);
    });
  }

  /* ---------- Scroll reveals ---------- */
  const revealItems = $$('[data-reveal]');
  if (revealItems.length) {
    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
      revealItems.forEach((item) => revealObserver.observe(item));
    }
  }

  /* ---------- Service filters ---------- */
  const filterButtons = $$('.filter');
  const serviceCards = $$('.service-card');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      serviceCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.pillar === filter;
        card.hidden = !show;
        if (show) card.classList.add('is-visible');
      });
    });
  });

  /* ---------- Service detail dialog ---------- */
  const serviceData = {
    web: {
      pillar: 'Digital Systems',
      title: 'Website Development',
      tagline: 'Your hardest-working salesperson.',
      list: ['Conversion-first UX and messaging', 'Fast, responsive, SEO-ready build', 'Analytics and lead tracking wired in'],
      fit: 'Your site looks fine but doesn’t pull its weight — or you’re launching and want to get it right the first time.',
      select: 'Website Development'
    },
    uiux: {
      pillar: 'Digital Systems',
      title: 'UI & UX Design Service',
      tagline: 'Interfaces that feel obvious.',
      list: ['User flows, wireframes and prototypes', 'High-fidelity UI and design systems', 'Developer-ready handoff and QA'],
      fit: 'You have a product people depend on, and every unnecessary click costs you time, trust or revenue.',
      select: 'UI & UX Design'
    },
    app: {
      pillar: 'Digital Systems',
      title: 'Android & iOS App Development',
      tagline: 'Apps people keep.',
      list: ['iOS and Android product strategy', 'Native-quality UX and build', 'Testing, launch and post-launch iteration'],
      fit: 'Your customers live on their phones, and you want an app that feels first-class from the first tap.',
      select: 'Android & iOS App Development'
    },
    software: {
      pillar: 'Digital Systems',
      title: 'Custom Software Development',
      tagline: 'Software shaped around your business.',
      list: ['Discovery and systems mapping', 'Custom web apps, portals and dashboards', 'Integrations, automation and ongoing support'],
      fit: 'Off-the-shelf tools are slowing your team down, and the real workflow lives in spreadsheets and workarounds.',
      select: 'Custom Software Development'
    },
    ai: {
      pillar: 'Digital Systems',
      title: 'AI & Automation',
      tagline: 'Put the busywork on autopilot.',
      list: ['Workflow and opportunity audit', 'AI assistants, automations and integrations', 'Guardrails, training and handover'],
      fit: 'Your team spends too many hours on repetitive work that a well-designed system could handle.',
      select: 'AI & Automation'
    },
    ads: {
      pillar: 'Social & Growth',
      title: 'Meta Ads & Google Ads',
      tagline: 'Campaigns built around profit, not clicks.',
      list: ['Meta and Google Ads strategy and structure', 'Creative testing and full-funnel optimisation', 'Weekly reporting on CAC, ROAS and pipeline'],
      fit: 'You’re spending on ads but can’t clearly see which campaigns, creatives and pages actually make money.',
      select: 'Meta Ads & Google Ads'
    },
    cro: {
      pillar: 'Social & Growth',
      title: 'Landing Page CRO Focused',
      tagline: 'Turn more visitors into customers.',
      list: ['Conversion audit and visitor research', 'Landing page design, copy and build', 'A/B testing and a cycle of improvement'],
      fit: 'Traffic is fine. Conversion is the bottleneck — and the fastest win is often the page people already land on.',
      select: 'Landing Page CRO'
    },
    copy: {
      pillar: 'Content Studio',
      title: 'Copywriting',
      tagline: 'Words that make the right buyer move.',
      list: ['Positioning and message hierarchy', 'Website, ad, email and sales copy', 'Calls to action that earn the click'],
      fit: 'You have a great offer, but it isn’t landing in words — and your copy isn’t doing the selling for you.',
      select: 'Copywriting'
    },
    content: {
      pillar: 'Content Studio',
      title: 'Content Writing',
      tagline: 'Content that earns trust before the sale.',
      list: ['Editorial strategy and content calendar', 'Search-aware articles, guides and emails', 'Repurposing for every channel you use'],
      fit: 'You want to be found, remembered and trusted — not just posting for the sake of posting.',
      select: 'Content Writing'
    },
    video: {
      pillar: 'Content Studio',
      title: 'Video Editing',
      tagline: 'Edits people actually finish.',
      list: ['Short-form edits for Reels, Shorts and TikTok', 'Long-form and YouTube editing', 'Motion graphics, captions and sound design'],
      fit: 'Your ideas are strong and the raw footage exists; the edit is the only thing slowing you down.',
      select: 'Video Editing'
    },
    social: {
      pillar: 'Social & Growth',
      title: 'Social Media Management',
      tagline: 'A feed that looks alive — and stays that way.',
      list: ['Strategy, calendar and community management', 'Design, copy, publishing and scheduling', 'Monthly reporting and continuous iteration'],
      fit: 'You need consistency across channels without hiring and managing a full content team.',
      select: 'Social Media Management'
    }
  };

  const dialog = $('#serviceDialog');
  if (dialog && typeof dialog.showModal === 'function') {
    const dialogPillar = $('#dialogPillar');
    const dialogTitle = $('#dialogTitle');
    const dialogTagline = $('#dialogTagline');
    const dialogList = $('#dialogList');
    const dialogFit = $('#dialogFit');
    const dialogCta = $('#dialogCta');
    const dialogCloseBtn = $('.dialog-close', dialog);
    const dialogDismissBtn = $('.dialog-dismiss', dialog);
    const serviceSelect = $('#service');
    let lastTrigger = null;
    let skipFocusRestore = false;

    const openServiceDialog = (key, trigger) => {
      const data = serviceData[key];
      if (!data) return;
      lastTrigger = trigger || null;
      dialogPillar.textContent = data.pillar;
      dialogTitle.textContent = data.title;
      dialogTagline.textContent = data.tagline;
      dialogFit.textContent = data.fit;
      dialogList.innerHTML = data.list.map((item) => `<li>${item}</li>`).join('');
      dialogCta.dataset.service = data.select;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    };

    const closeServiceDialog = () => {
      if (dialog.open) dialog.close();
    };

    serviceCards.forEach((card) => {
      card.addEventListener('click', () => openServiceDialog(card.dataset.service, card));
    });

    if (dialogCloseBtn) dialogCloseBtn.addEventListener('click', closeServiceDialog);
    if (dialogDismissBtn) dialogDismissBtn.addEventListener('click', closeServiceDialog);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeServiceDialog();
    });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = '';
      if (skipFocusRestore) {
        skipFocusRestore = false;
        lastTrigger = null;
        return;
      }
      if (lastTrigger) lastTrigger.focus();
    });
    if (dialogCta) {
      dialogCta.addEventListener('click', (event) => {
        event.preventDefault();
        if (serviceSelect && dialogCta.dataset.service) {
          serviceSelect.value = dialogCta.dataset.service;
          serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
        }
        // Close first (which releases the scroll lock), skip the opener-focus
        // jump, then move the visitor down to the brief.
        skipFocusRestore = true;
        closeServiceDialog();
        window.setTimeout(() => {
          const contact = document.getElementById('contact');
          if (contact) contact.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        }, 60);
      });
    }
  }

  /* ---------- Approach tabs ---------- */
  const approachTabs = $$('.approach-tab');
  const approachPanels = $$('.approach-panel');
  const orbitStage = $('#orbitStage');
  if (approachTabs.length) {
    const activateStage = (stage, focusTab = false) => {
      approachTabs.forEach((tab) => {
        const active = tab.dataset.stage === stage;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.setAttribute('tabindex', active ? '0' : '-1');
        if (active && focusTab) tab.focus();
      });
      approachPanels.forEach((panel) => {
        const active = panel.id === `panel-${stage}`;
        panel.hidden = !active;
        panel.classList.remove('is-active');
        if (active) {
          // Restart the entrance animation cleanly.
          void panel.offsetWidth;
          panel.classList.add('is-active');
        }
      });
      if (orbitStage) orbitStage.dataset.active = stage;
    };

    approachTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateStage(tab.dataset.stage));
      tab.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % approachTabs.length;
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + approachTabs.length) % approachTabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = approachTabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          activateStage(approachTabs[next].dataset.stage, true);
        }
      });
    });
  }

  /* ---------- FAQ (single-open accordion) ---------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ---------- Contact form ---------- */
  const contactForm = $('#contactForm');
  if (contactForm) {
    const fields = {
      name: $('#name'),
      email: $('#email'),
      service: $('#service'),
      message: $('#message')
    };
    const formStatus = $('#formStatus');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const setError = (field, message) => {
      const wrapper = field.closest('.field');
      if (!wrapper) return;
      wrapper.classList.toggle('has-error', Boolean(message));
      const errorEl = $('.field-error', wrapper);
      if (errorEl) errorEl.textContent = message || '';
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
    };

    const validateField = (key) => {
      const field = fields[key];
      if (!field) return true;
      const value = field.value.trim();
      let message = '';
      if (key === 'name' && value.length < 2) message = 'Please tell us your name.';
      if (key === 'email' && !emailPattern.test(value)) message = 'Enter a valid email address.';
      if (key === 'service' && !value) message = 'Choose the service you’re interested in.';
      if (key === 'message' && value.length < 12) message = 'A line or two about the project helps us reply usefully.';
      setError(field, message);
      return !message;
    };

    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      if (!field) return;
      field.addEventListener('input', () => {
        if (field.closest('.field').classList.contains('has-error')) validateField(key);
      });
      field.addEventListener('change', () => {
        if (field.closest('.field').classList.contains('has-error')) validateField(key);
      });
    });

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const results = Object.keys(fields).map((key) => validateField(key));
      const firstInvalid = Object.keys(fields).find((key) => fields[key] && fields[key].getAttribute('aria-invalid') === 'true');

      if (firstInvalid) {
        if (formStatus) {
          formStatus.className = 'form-status is-visible is-error';
          formStatus.textContent = 'Almost there — please check the highlighted fields.';
        }
        fields[firstInvalid].focus();
        return;
      }

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const company = $('#company').value.trim();
      const service = fields.service.value;
      const budget = $('#budget').value || 'Not specified';
      const message = fields.message.value.trim();

      if (formStatus) {
        formStatus.className = 'form-status is-visible';
        formStatus.textContent = 'Saving your project brief…';
      }
      const submitButton = $('button[type="submit"]', contactForm);
      if (submitButton) submitButton.disabled = true;

      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/enquiries`, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal'
          },
          body: JSON.stringify({
            name,
            email,
            company: company || null,
            service,
            budget,
            message,
            source: 'lappymedia.com'
          })
        });

        if (!response.ok) throw new Error(`Supabase returned ${response.status}`);
        contactForm.reset();
        if (formStatus) {
          formStatus.className = 'form-status is-visible';
          formStatus.textContent = 'Thanks — your brief has been received. We’ll get back to you within one business day.';
        }
      } catch (error) {
        console.error('Unable to save enquiry:', error);
        if (formStatus) {
          formStatus.className = 'form-status is-visible is-error';
          formStatus.textContent = 'We couldn’t save your brief right now. Please email contact@lappymedia.com directly.';
        }
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }
})();
