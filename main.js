// ============ SWADAM CAFE — shared behaviour ============

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Mobile slide-in menu (left to right) ---- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileClose = document.getElementById('mobile-close');

  function openMenu() {
    mobileMenu.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.classList.add('menu-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.querySelector('.icon-open').classList.add('hidden');
    menuBtn.querySelector('.icon-close').classList.remove('hidden');
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.querySelector('.icon-open').classList.remove('hidden');
    menuBtn.querySelector('.icon-close').classList.add('hidden');
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      if (mobileMenu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', closeMenu);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMenu);
  }

  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  // Close menu when clicking a nav link inside mobile menu
  if (mobileMenu) {
    mobileMenu.querySelectorAll('nav a').forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });
  }

  /* ---- Active nav link (based on current page) ---- */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.getAttribute('data-nav') === path) link.classList.add('active');
  });

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---- Menu tabs (menu.html) ---- */
  const tabButtons = document.querySelectorAll('[data-tab-target]');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');
  if (tabButtons.length) {
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        tabButtons.forEach(b => {
          const active = b === btn;
          b.classList.toggle('bg-espresso', active);
          b.classList.toggle('text-cream', active);
          b.classList.toggle('bg-transparent', !active);
          b.classList.toggle('border', !active);
          b.classList.toggle('border-espresso/30', !active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        tabPanels.forEach(p => {
          p.classList.toggle('hidden', p.getAttribute('data-tab-panel') !== target);
        });
      });
    });
  }

  /* ---- Accordion (FAQ) ---- */
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const isOpen = panel.classList.contains('open');
      const group = btn.closest('[data-accordion-group]');
      if (group) {
        group.querySelectorAll('.accordion-panel.open').forEach(p => {
          p.classList.remove('open');
          p.previousElementSibling.setAttribute('aria-expanded', 'false');
        });
      }
      if (!isOpen) {
        panel.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        panel.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ---- Testimonial rotator ---- */
  const track = document.getElementById('testimonial-track');
  const dotsWrap = document.getElementById('testimonial-dots');
  if (track) {
    const slides = track.children.length;
    let current = 0;
    const dots = [];
    if (dotsWrap) {
      for (let i = 0; i < slides; i++) {
        const d = document.createElement('button');
        d.className = 'w-2.5 h-2.5 rounded-full bg-espresso/25 transition-colors';
        d.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
        d.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(d);
        dots.push(d);
      }
    }
    function goTo(i) {
      current = (i + slides) % slides;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dots.forEach((d, idx) => d.classList.toggle('bg-espresso', idx === current));
      dots.forEach((d, idx) => d.classList.toggle('bg-espresso/25', idx !== current));
    }
    goTo(0);
    setInterval(() => goTo(current + 1), 5500);
  }

  /* ---- Generic front-end form validation ---- */
  document.querySelectorAll('form[data-validate]').forEach(form => {
    const successEl = form.parentElement.querySelector('[data-form-success]');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        const errorEl = field.parentElement.querySelector('.field-error');
        const filled = field.type === 'checkbox' ? field.checked : field.value.trim() !== '';
        const emailOk = field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        const phoneOk = field.type !== 'tel' || /^[0-9+\s()-]{7,}$/.test(field.value);
        const ok = filled && emailOk && phoneOk;
        field.classList.toggle('border-plum', !ok);
        field.classList.toggle('ring-2', !ok);
        field.classList.toggle('ring-plum/40', !ok);
        if (errorEl) errorEl.classList.toggle('hidden', ok);
        if (!ok) valid = false;
      });
      if (valid) {
        form.reset();
        form.classList.add('hidden');
        if (successEl) successEl.classList.remove('hidden');
      }
    });
  });

});
