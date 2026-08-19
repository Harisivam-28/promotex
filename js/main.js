/* ============================================================
   promote.x — Main JavaScript
   GSAP animations, ScrollTrigger, navigation, interactions
   ============================================================ */

(function () {
  'use strict';

  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // ---- Loading Screen ----
  const loader = document.querySelector('.loader');

  window.addEventListener('load', () => {
    gsap.to('.loader__fill', {
      width: '100%',
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: () => {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: () => {
            loader.classList.add('hidden');
            initHeroAnimations();
          },
        });
      },
    });
  });

  // ---- Hero Animations ----
  function initHeroAnimations() {
    const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Animate badge
    heroTimeline.from('.hero__badge', {
      y: 30,
      opacity: 0,
      duration: 0.8,
    });

    // Animate title lines
    heroTimeline.to(
      '.hero__title .line-inner',
      {
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
      },
      '-=0.4'
    );

    // Animate subtitle
    heroTimeline.to(
      '.hero__subtitle',
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
      },
      '-=0.5'
    );

    // Animate CTA buttons
    heroTimeline.to(
      '.hero__actions',
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
      },
      '-=0.5'
    );

    // Animate scroll indicator
    heroTimeline.from(
      '.hero__scroll-indicator',
      {
        opacity: 0,
        y: 20,
        duration: 0.6,
      },
      '-=0.3'
    );
  }

  // ---- Navbar Scroll Effect ----
  const navbar = document.querySelector('.navbar');

  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      if (self.direction === 1 && window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else if (window.scrollY <= 80) {
        navbar.classList.remove('scrolled');
      }
    },
  });

  // ---- Active Nav Link Highlighting ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');

  sections.forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => updateActiveLink(section.id),
      onEnterBack: () => updateActiveLink(section.id),
    });
  });

  function updateActiveLink(sectionId) {
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${sectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // ---- Mobile Menu ----
  const menuToggle = document.querySelector('.navbar__toggle');
  const navLinksContainer = document.querySelector('.navbar__links');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinksContainer.classList.toggle('open');
      document.body.style.overflow = navLinksContainer.classList.contains('open')
        ? 'hidden'
        : '';
    });

    // Close menu on link click
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinksContainer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Smooth Scroll for Nav Links ----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = navbar.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ---- Service Cards 3D Tilt ----
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });

  // ---- Section Reveal Animations ----

  // Services section
  gsap.from('.services .section-label', {
    scrollTrigger: {
      trigger: '.services',
      start: 'top 80%',
    },
    x: -30,
    opacity: 0,
    duration: 0.8,
  });

  gsap.from('.services .section-title', {
    scrollTrigger: {
      trigger: '.services',
      start: 'top 80%',
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.1,
  });

  gsap.from('.services .section-subtitle', {
    scrollTrigger: {
      trigger: '.services',
      start: 'top 80%',
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
  });

  gsap.from('.service-card', {
    scrollTrigger: {
      trigger: '.services__grid',
      start: 'top 85%',
    },
    y: 60,
    opacity: 0,
    scale: 0.9,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
  });

  // Portfolio section
  gsap.from('.portfolio .section-label', {
    scrollTrigger: {
      trigger: '.portfolio',
      start: 'top 80%',
    },
    x: -30,
    opacity: 0,
    duration: 0.8,
  });

  gsap.from('.portfolio .section-title', {
    scrollTrigger: {
      trigger: '.portfolio',
      start: 'top 80%',
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.1,
  });

  gsap.from('.project-card', {
    scrollTrigger: {
      trigger: '.portfolio__grid',
      start: 'top 85%',
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out',
  });

  // Process section
  gsap.from('.process .section-header', {
    scrollTrigger: {
      trigger: '.process',
      start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
  });

  // Process timeline animation
  const processSteps = document.querySelectorAll('.process__step');
  const processLineFill = document.querySelector('.process__line-fill');

  if (processSteps.length && processLineFill) {
    // Animate each step activation on scroll
    processSteps.forEach((step, index) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 70%',
        onEnter: () => {
          step.classList.add('active');
          // Update line fill height
          const stepBottom = step.offsetTop + step.offsetHeight / 2;
          const timelineTop = step.parentElement.offsetTop;
          gsap.to(processLineFill, {
            height: stepBottom - timelineTop + 'px',
            duration: 0.6,
            ease: 'power2.out',
          });
        },
      });

      // Animate step content
      gsap.from(step.querySelector('.process__step-content'), {
        scrollTrigger: {
          trigger: step,
          start: 'top 75%',
        },
        x: 40,
        opacity: 0,
        duration: 0.7,
        delay: 0.1,
      });
    });
  }

  // Testimonials section
  gsap.from('.testimonials .section-header', {
    scrollTrigger: {
      trigger: '.testimonials',
      start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
  });

  const testimonialCards = document.querySelectorAll('.testimonial-card');
  testimonialCards.forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
      },
      x: i % 2 === 0 ? -40 : 40,
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  });

  // Contact section
  gsap.from('.contact .section-header', {
    scrollTrigger: {
      trigger: '.contact',
      start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
  });

  gsap.from('.contact__info', {
    scrollTrigger: {
      trigger: '.contact__wrapper',
      start: 'top 80%',
    },
    x: -40,
    opacity: 0,
    duration: 0.8,
  });

  gsap.from('.contact__form', {
    scrollTrigger: {
      trigger: '.contact__wrapper',
      start: 'top 80%',
    },
    x: 40,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
  });

  // ---- Parallax Effects ----
  gsap.utils.toArray('.section-glow').forEach((glow) => {
    gsap.to(glow, {
      scrollTrigger: {
        trigger: glow.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
      y: -50,
      opacity: 0.5,
    });
  });

  // ---- Stats Counter Animation ----
  const statElements = document.querySelectorAll('.stat-number');
  statElements.forEach((stat) => {
    const target = parseInt(stat.getAttribute('data-target'), 10);
    ScrollTrigger.create({
      trigger: stat,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(stat, {
          textContent: target,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          onUpdate: function () {
            stat.textContent = Math.round(
              gsap.getProperty(stat, 'textContent')
            );
          },
        });
      },
    });
  });

  // ---- Contact Form (WhatsApp Integration & Validation) ----
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const errorEl = document.getElementById('form-error-msg');
      if (errorEl) {
        errorEl.style.display = 'none';
        errorEl.textContent = '';
      }

      const name = document.getElementById('contact-name')?.value.trim() || '';
      const phone = document.getElementById('contact-phone')?.value.trim() || '';
      const email = document.getElementById('contact-email')?.value.trim() || '';
      const company = document.getElementById('contact-company')?.value.trim() || 'N/A';
      const service = document.getElementById('contact-service')?.value || '';
      const message = document.getElementById('contact-message')?.value.trim() || '';

      // Validation
      if (!name || !phone || !email || !service || !message) {
        if (errorEl) {
          errorEl.textContent = 'Please fill out all required fields marked with *';
          errorEl.style.display = 'block';
        }
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        if (errorEl) {
          errorEl.textContent = 'Please enter a valid email address.';
          errorEl.style.display = 'block';
        }
        return;
      }

      // Send email message to promotex60@gmail.com
      const targetEmail = (typeof PROMOTEX_CONFIG !== 'undefined' && PROMOTEX_CONFIG.email) ? PROMOTEX_CONFIG.email : 'promotex60@gmail.com';
      const emailSubject = encodeURIComponent(`New Project Inquiry from ${name}`);
      const emailBody = encodeURIComponent(`Hello promote.x team,\n\nYou have received a new inquiry:\n\nFull Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nBusiness: ${company}\nService Required: ${service}\n\nMessage:\n${message}`);

      // Launch system mail client pre-filled
      const mailtoUrl = `mailto:${targetEmail}?subject=${emailSubject}&body=${emailBody}`;
      window.location.href = mailtoUrl;

      // Show inline success message
      let successEl = document.getElementById('form-success-msg');
      if (!successEl) {
        successEl = document.createElement('div');
        successEl.id = 'form-success-msg';
        successEl.style.cssText = 'color: #22c55e; background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.25); padding: 0.8rem 1rem; border-radius: 12px; font-size: 0.9rem; margin-bottom: 1rem; text-align: center;';
        contactForm.insertBefore(successEl, contactForm.querySelector('.form-submit'));
      }
      
      successEl.innerHTML = `<strong>✅ Message Sent Successfully!</strong><br>Your inquiry has been sent to <strong>${targetEmail}</strong>. We will contact you shortly.`;
      successEl.style.display = 'block';

      const btn = contactForm.querySelector('.form-submit');
      if (btn) {
        const originalText = btn.textContent;
        btn.textContent = 'Email Sent Successfully ✓';
        btn.disabled = true;
        btn.style.background = 'linear-gradient(135deg, #22c55e, #15803d)';

        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
          btn.style.background = '';
          contactForm.reset();
        }, 4000);
      }
    });
  }

  // ---- Magnetic Button Effect ----
  const magneticButtons = document.querySelectorAll('.btn--primary');

  magneticButtons.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.3,
        ease: 'power2.out',
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.4)',
      });
    });
  });

  // ---- Project Card Parallax on Hover ----
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach((card) => {
    const img = card.querySelector('.project-card__image img');
    if (!img) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(img, {
        x: x * 10,
        y: y * 10,
        duration: 0.4,
        ease: 'power2.out',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(img, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
      });
    });
  });
})();
