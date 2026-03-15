/* ═══════════════════════════════════════════
   SĒRA BOTANICS — Interactions & Animations
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Preloader ─── */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
      initRevealAnimations();
    }, 800);
  });

  // Fallback if load event already fired
  if (document.readyState === 'complete') {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
      initRevealAnimations();
    }, 800);
  }

  /* ─── Navigation Scroll ─── */
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  /* ─── Mobile Menu ─── */
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ─── Smooth Scroll for anchor links ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─── Reveal Animations (Intersection Observer) ─── */
  function initRevealAnimations() {
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  }

  /* ─── Hero Particles ─── */
  const particlesContainer = document.getElementById('hero-particles');
  
  function createParticles() {
    const count = window.innerWidth < 768 ? 8 : 15;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.classList.add('hero-particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.setProperty('--float-dur', (12 + Math.random() * 15) + 's');
      particle.style.setProperty('--float-delay', (Math.random() * 10) + 's');
      particle.style.setProperty('--float-x', (Math.random() * 100 - 50) + 'px');
      particle.style.setProperty('--float-y', (-100 - Math.random() * 200) + 'px');
      particle.style.width = (2 + Math.random() * 3) + 'px';
      particle.style.height = particle.style.width;
      particlesContainer.appendChild(particle);
    }
  }

  createParticles();

  /* ─── Counter Animation ─── */
  const statNums = document.querySelectorAll('.stat-num[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));

  function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(ease * target);
      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  /* ─── Ritual Line Fill ─── */
  const ritualSection = document.getElementById('ritual');
  const ritualLineFill = document.getElementById('ritual-line-fill');

  if (ritualSection && ritualLineFill) {
    window.addEventListener('scroll', () => {
      const rect = ritualSection.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;

      if (sectionTop < windowHeight && sectionTop + sectionHeight > 0) {
        const progress = Math.max(0, Math.min(1,
          (windowHeight - sectionTop) / (sectionHeight + windowHeight)
        ));
        ritualLineFill.style.height = (progress * 100) + '%';
      }
    }, { passive: true });
  }

  /* ─── Testimonials ─── */
  const testimonials = [
    {
      text: "SĒRA changed the way I think about skincare. It's not just products — it's a moment of peace I give myself every morning. My skin has never felt so balanced and alive.",
      name: "Aisyah R.",
      location: "Kuala Lumpur"
    },
    {
      text: "I love that everything is sourced from our Malaysian flora. The turmeric serum is incredible — my skin glows naturally without any heavy makeup. Pure confidence.",
      name: "Mei Ling C.",
      location: "Penang"
    },
    {
      text: "Finally, a skincare brand that understands minimalism. No overwhelming routines, no excess — just three beautiful steps that feel like a daily wellness retreat.",
      name: "Priya S.",
      location: "Johor Bahru"
    },
    {
      text: "The pandan micellar water has such a delicate natural scent. It's become my favourite part of the evening — that quiet moment before sleep where everything is calm.",
      name: "Nadia T.",
      location: "Shah Alam"
    }
  ];

  let currentTestimonial = 0;
  const testimonialText = document.getElementById('testimonial-text');
  const testimonialAuthor = document.getElementById('testimonial-author');
  const testimonialLocation = document.getElementById('testimonial-location');
  const dotsContainer = document.getElementById('testimonial-dots');
  const prevBtn = document.getElementById('test-prev');
  const nextBtn = document.getElementById('test-next');

  // Create dots
  testimonials.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('testimonial-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(i));
    dotsContainer.appendChild(dot);
  });

  function goToTestimonial(index) {
    currentTestimonial = index;
    
    // Fade out
    testimonialText.style.opacity = '0';
    testimonialAuthor.style.opacity = '0';
    testimonialLocation.style.opacity = '0';

    setTimeout(() => {
      testimonialText.textContent = testimonials[index].text;
      testimonialAuthor.textContent = testimonials[index].name;
      testimonialLocation.textContent = testimonials[index].location;

      // Fade in
      testimonialText.style.opacity = '1';
      testimonialAuthor.style.opacity = '1';
      testimonialLocation.style.opacity = '1';
    }, 300);

    // Update dots
    dotsContainer.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  prevBtn.addEventListener('click', () => {
    const index = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    goToTestimonial(index);
  });

  nextBtn.addEventListener('click', () => {
    const index = (currentTestimonial + 1) % testimonials.length;
    goToTestimonial(index);
  });

  // Auto-advance testimonials
  let testimonialInterval = setInterval(() => {
    const index = (currentTestimonial + 1) % testimonials.length;
    goToTestimonial(index);
  }, 6000);

  // Pause on hover
  const testimonialWrapper = document.querySelector('.testimonial-wrapper');
  testimonialWrapper.addEventListener('mouseenter', () => clearInterval(testimonialInterval));
  testimonialWrapper.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(() => {
      const index = (currentTestimonial + 1) % testimonials.length;
      goToTestimonial(index);
    }, 6000);
  });

  /* ─── Form Submission ─── */
  const form = document.getElementById('discover-form');
  const formSuccess = document.getElementById('form-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.style.display = 'none';
    formSuccess.classList.add('show');
  });

  /* ─── Parallax-lite on Hero Image ─── */
  const heroImageFloat = document.querySelector('.hero-image-float');

  if (window.innerWidth > 768 && heroImageFloat) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const speed = 0.15;
      heroImageFloat.style.transform = `translateY(calc(-50% + ${scrollY * speed}px))`;
    }, { passive: true });
  }

  /* ─── Hover tilt on product cards ─── */
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform = `translateY(-10px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ─── Cursor glow follower (subtle) ─── */
  if (window.innerWidth > 1024) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(139,158,107,0.04) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
      transform: translate(-50%, -50%);
      transition: left 0.5s ease-out, top 0.5s ease-out;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

});
