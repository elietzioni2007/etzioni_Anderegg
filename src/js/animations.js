// ============================================================
//  E&A MEDIA — animations.js
//  Scroll-triggered reveals + stat counter animation
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  //  1. SCROLL REVEAL — Intersection Observer
  //  Applies 'is-visible' class to .reveal elements on scroll
  // ============================================================

  const revealElements = document.querySelectorAll(
    '.reveal, .reveal--left, .reveal--right, .reveal--scale, .reveal-children, .gallery__grid, .services__grid'
  );

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target); // Only animate once
          }
        });
      },
      {
        threshold: 0.12,          // Trigger when 12% visible
        rootMargin: '0px 0px -60px 0px' // Trigger slightly before element enters viewport
      }
    );

    revealElements.forEach(el => revealObserver.observe(el));
  }


  // ============================================================
  //  2. STAT NUMBER COUNT-UP ANIMATION
  //  Counts up from 0 to the number in .stat__number
  //  Supports values like "25+", "500+", "3"
  // ============================================================

  const statNumbers = document.querySelectorAll('.stat__number');

  if (statNumbers.length > 0) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const rawText = el.textContent.trim();
          const suffix = rawText.replace(/[0-9]/g, '');  // e.g. "+" or "k" or ""
          const target = parseFloat(rawText.replace(/[^0-9.]/g, ''));

          if (isNaN(target)) return;

          const duration = 1800; // ms
          const startTime = performance.now();

          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            el.textContent = current + suffix;

            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(el => countObserver.observe(el));
  }


  // ============================================================
  //  3. PARALLAX — subtle depth on hero image/video
  //  Moves hero media slightly slower than scroll for depth
  // ============================================================

  const heroMedia = document.querySelector('.hero__media img, .hero__media video');

  if (heroMedia) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const heroHeight = document.querySelector('.section--hero')?.offsetHeight || window.innerHeight;

          // Only apply parallax while hero is in view
          if (scrollY < heroHeight) {
            const translateY = scrollY * 0.3; // 30% speed — subtle
            heroMedia.style.transform = `translateY(${translateY}px)`;
          }

          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }


  // ============================================================
  //  4. ACTIVE NAV LINK — highlights current section
  //  Adds 'is-active' class to nav link matching visible section
  // ============================================================

  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id]');

  if (navLinks.length > 0 && sections.length > 0) {
    // Add active styles via a quick <style> injection
    const activeStyle = document.createElement('style');
    activeStyle.textContent = `
      .nav__link.is-active {
        color: var(--color-primary) !important;
      }
      .nav__link.is-active::after {
        width: 100% !important;
      }
    `;
    document.head.appendChild(activeStyle);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          const id = entry.target.id;
          navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', isActive);
          });
        });
      },
      {
        threshold: 0.4,
        rootMargin: `-${document.querySelector('.nav')?.offsetHeight || 80}px 0px 0px 0px`
      }
    );

    sections.forEach(section => sectionObserver.observe(section));
  }

});
