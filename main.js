/* ============================================
   ELECKCODE — main.js
   Dynamic Interactions & Premium Motion
   ============================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    setupNavbar();
    setupScrollProgress();
    setupCursorGlow();
    setupScrollReveal();
    setupActiveLinks();
    setupCounters();
    setupPortfolioFilters();
    setupTiltCards();
    setupContactForm();
  }

  /* =========================
     NAVBAR
  ========================= */
  function setupNavbar() {
    const navbar = document.querySelector('.navbar');
    const toggle = document.getElementById('navbar-toggle');
    const wrapper = document.querySelector('.navbar-menu-wrapper');
    const links = document.querySelectorAll('.navbar-link');
    let isOpen = false;

    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function openMenu() {
      isOpen = true;
      toggle.classList.add('is-active');
      wrapper.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      isOpen = false;
      toggle.classList.remove('is-active');
      wrapper.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', () => {
      isOpen ? closeMenu() : openMenu();
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        if (isOpen) closeMenu();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeMenu();
    });
  }

  /* =========================
     SCROLL PROGRESS
  ========================= */
  function setupScrollProgress() {
    const progress = document.getElementById('scrollProgress');

    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const width = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progress.style.width = `${width}%`;
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* =========================
     CURSOR GLOW
  ========================= */
  function setupCursorGlow() {
    const glow = document.getElementById('cursorGlow');

    if (!glow || window.matchMedia('(pointer: coarse)').matches) return;

    window.addEventListener('mousemove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    });

    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      glow.style.opacity = '1';
    });
  }

  /* =========================
     REVEAL ON SCROLL
  ========================= */
  function setupScrollReveal() {
    const targets = [
      '.section-header',
      '.service-card',
      '.process-card',
      '.about-content',
      '.about-image',
      '.value-card',
      '.cta-band-inner',
      '.portfolio-card',
      '.contact-form-wrapper',
      '.info-card'
    ];

    targets.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el, index) => {
        el.classList.add('reveal');

        const delay = Math.min(index % 6, 5);
        if (delay > 0) {
          el.classList.add(`reveal-delay-${delay}`);
        }
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  /* =========================
     ACTIVE NAV LINKS
  ========================= */
  function setupActiveLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-link');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            link.classList.remove('active');

            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.classList.add('active');
            }
          });
        });
      },
      {
        threshold: 0.4
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* =========================
     COUNTERS
  ========================= */
  function setupCounters() {
    const counters = document.querySelectorAll('.counter');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const counter = entry.target;
          const target = Number(counter.dataset.target);
          const duration = 1400;
          const start = performance.now();

          function animateCounter(timestamp) {
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(eased * target);

            if (progress < 1) {
              requestAnimationFrame(animateCounter);
            } else {
              counter.textContent = target;
            }
          }

          requestAnimationFrame(animateCounter);
          observer.unobserve(counter);
        });
      },
      {
        threshold: 0.6
      }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  /* =========================
     PORTFOLIO FILTERS
  ========================= */
  function setupPortfolioFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.portfolio-card');

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;

        buttons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        cards.forEach((card) => {
          const category = card.dataset.category;
          const shouldShow = filter === 'all' || category === filter;
          card.classList.toggle('hidden', !shouldShow);
        });
      });
    });
  }

  /* =========================
     TILT EFFECT
  ========================= */
  function setupTiltCards() {
    const cards = document.querySelectorAll('.tilt-card');

    if (window.matchMedia('(pointer: coarse)').matches) return;

    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -6;
        const rotateY = ((x / rect.width) - 0.5) * 6;

        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* =========================
     CONTACT FORM
  ========================= */
  function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = {
      name: {
        el: document.getElementById('name'),
        err: document.getElementById('nameError'),
        msg: 'Por favor ingresa tu nombre completo.'
      },
      email: {
        el: document.getElementById('email'),
        err: document.getElementById('emailError'),
        msg: 'Ingresa un correo electrónico válido.'
      },
      phone: {
        el: document.getElementById('phone'),
        err: document.getElementById('phoneError'),
        msg: 'Ingresa un número de teléfono válido.'
      },
      service: {
        el: document.getElementById('service'),
        err: document.getElementById('serviceError'),
        msg: 'Selecciona un tipo de servicio.'
      },
      message: {
        el: document.getElementById('message'),
        err: document.getElementById('messageError'),
        msg: 'El mensaje debe tener al menos 20 caracteres.'
      }
    };

    const successMsg = document.getElementById('successMessage');
    const submitBtn = form.querySelector('button[type="submit"]');

    function validateField(key) {
      const { el, err, msg } = fields[key];
      let valid = true;

      if (key === 'email') {
        valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
      } else if (key === 'phone') {
        valid = /^[\d\s+\-()]{7,}$/.test(el.value.trim());
      } else if (key === 'message') {
        valid = el.value.trim().length >= 20;
      } else {
        valid = el.value.trim().length > 0;
      }

      err.textContent = valid ? '' : msg;
      err.classList.toggle('visible', !valid);
      el.style.borderColor = valid ? '' : 'var(--danger)';

      return valid;
    }

    Object.keys(fields).forEach((key) => {
      const field = fields[key].el;

      field.addEventListener('blur', () => validateField(key));

      field.addEventListener('input', () => {
        if (fields[key].err.classList.contains('visible')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      let allValid = true;

      Object.keys(fields).forEach((key) => {
        if (!validateField(key)) {
          allValid = false;
        }
      });

      if (!allValid) return;

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Enviando...';

      try {
        const data = new FormData(form);

        const response = await fetch(form.action, {
          method: 'POST',
          body: data,
          headers: {
            Accept: 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error('Error al enviar');
        }

        form.reset();
        successMsg.style.color = 'var(--success)';
        successMsg.textContent = '✓ Mensaje enviado. Te contactaremos pronto.';
        successMsg.classList.add('visible');
        submitBtn.innerHTML = 'Enviado';

        setTimeout(() => {
          successMsg.classList.remove('visible');
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Enviar mensaje <i class="fas fa-paper-plane"></i>';
        }, 5000);

      } catch (error) {
        successMsg.style.color = 'var(--danger)';
        successMsg.textContent = '✗ Ocurrió un error. Intenta de nuevo o escríbenos directamente.';
        successMsg.classList.add('visible');
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Enviar mensaje <i class="fas fa-paper-plane"></i>';
      }
    });
  }
})();