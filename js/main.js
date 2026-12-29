/* ==========================================================================
   The Leverage Coast Group Co., LTD. — Interactions
   ========================================================================== */
(function () {
  'use strict';

  /* 1. Top Scroll Progress Bar */
  const progressFill = document.querySelector('.scroll-progress__fill');
  function updateProgress() {
    if (!progressFill) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressFill.style.width = pct.toFixed(2) + '%';
  }

  /* 2. Word-by-word Scroll Reveal (Manifesto) */
  const revealBlocks = Array.from(document.querySelectorAll('[data-word-reveal]'));
  const blockWordMap = revealBlocks.map((el) => {
    const raw = (el.textContent || '').trim().replace(/\s+/g, ' ');
    const words = raw.split(' ');
    el.innerHTML = words
      .map((w) => '<span class="reveal-word">' + w + '</span>')
      .join('');
    return {
      el,
      spans: Array.from(el.querySelectorAll('.reveal-word')),
    };
  });

  function updateWordReveals() {
    const vh = window.innerHeight || 900;
    for (const item of blockWordMap) {
      const rect = item.el.getBoundingClientRect();
      // Start revealing as section enters lower 85% of viewport; fully revealed by upper 22%
      const startY = vh * 0.88;
      const endY = vh * 0.22;
      const progress = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY)));
      const total = item.spans.length;
      for (let i = 0; i < total; i++) {
        const threshold = i / Math.max(1, total);
        const wordProg = Math.min(1, Math.max(0, (progress - threshold * 0.85) / 0.15));
        item.spans[i].style.opacity = (0.2 + wordProg * 0.8).toFixed(3);
      }
    }
  }

  let ticking = false;
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(() => {
        updateProgress();
        updateWordReveals();
        ticking = false;
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateProgress();
  updateWordReveals();

  /* 3. Mobile Hamburger Menu */
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      mobileMenu.classList.toggle('is-open', !open);
    });
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('is-open');
      });
    });
  }

  /* 4. Responsive CTA Video Source */
  document.querySelectorAll('video[data-src-desktop]').forEach((vid) => {
    const isMobile = window.innerWidth <= 809;
    const src = isMobile ? vid.dataset.srcMobile : vid.dataset.srcDesktop;
    const poster = isMobile ? vid.dataset.posterMobile : vid.dataset.posterDesktop;
    if (poster) vid.setAttribute('poster', poster);
    if (src && vid.getAttribute('src') !== src) {
      vid.setAttribute('src', src);
      vid.load();
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  });

  /* 5. Gallery Sliders (Subpages) */
  document.querySelectorAll('[data-slider]').forEach((slider) => {
    const track = slider.querySelector('.slider__track');
    const slides = Array.from(slider.querySelectorAll('.slider__slide'));
    const counter = slider.querySelector('.slider__counter');
    const prevBtn = slider.querySelector('[data-slider-prev]');
    const nextBtn = slider.querySelector('[data-slider-next]');
    if (!track || slides.length === 0) return;

    let index = 0;

    function perView() {
      return window.innerWidth <= 809 ? 1 : 3;
    }

    function maxIndex() {
      return Math.max(0, slides.length - perView());
    }

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function render() {
      const max = maxIndex();
      if (index > max) index = max;
      if (index < 0) index = 0;
      const slideWidth = slides[0].getBoundingClientRect().width;
      const gap = 20;
      track.style.transform = 'translateX(-' + (index * (slideWidth + gap)) + 'px)';
      if (counter) {
        counter.textContent = pad(index + 1) + ' / ' + pad(slides.length);
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        index = index <= 0 ? maxIndex() : index - 1;
        render();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        index = index >= maxIndex() ? 0 : index + 1;
        render();
      });
    }

    window.addEventListener('resize', render, { passive: true });
    render();
  });

  /* 6. Newsletter Form (Client-side confirmation) */
  document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const status = form.querySelector('.newsletter-form__status');
      if (!input || !input.value.trim()) return;
      if (status) {
        status.textContent = 'Thank you — our concierge team will keep you informed.';
      }
      input.value = '';
    });
  });

  /* 7. Contact Form (Client-side confirmation) */
  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const inquiry = (params.get('inquiry') || '').trim();
    const message = contactForm.querySelector('[name="message"]');
    if (inquiry && message && !message.value) {
      message.value = 'I would like to inquire about ' + inquiry + '. Please send a quote.';
    }
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = contactForm.querySelector('.contact-form__status');
      const first = (contactForm.querySelector('[name="first_name"]')?.value || '').trim();
      if (status) {
        status.textContent =
          (first ? 'Thank you, ' + first + '. ' : 'Thank you. ') +
          'Your private enquiry has been received. For immediate arrangements, message our concierge directly on WhatsApp.';
        status.classList.add('is-visible');
      }
      contactForm.reset();
    });
  }
})();
