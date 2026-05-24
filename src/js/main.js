// ============================================================
//  E&A MEDIA — main.js
//  Core interactions: nav, menu, scroll, form, footer year
//  Replace [CLIENT NAME] in console log below
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  console.log('%cE&A Media — Built with ❤ in Bern', 'font-family: sans-serif; font-size: 14px; color: #FF3C00;');

  // ============================================================
  //  1. SMOOTH SCROLL — anchor links
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = document.querySelector('nav')?.offsetHeight || 80;
      const targetY = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetY, behavior: 'smooth' });

      // Close mobile menu if open
      closeMobileMenu();
    });
  });


  // ============================================================
  //  2. STICKY NAV — background appears after scroll
  // ============================================================
  const nav = document.querySelector('.nav');

  const handleNavScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 80);
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // Run on load


  // ============================================================
  //  3. MOBILE HAMBURGER MENU
  // ============================================================
  const burger = document.querySelector('.nav__burger');
  const navMenu = document.querySelector('.nav__menu');

  function openMobileMenu() {
    burger?.setAttribute('aria-expanded', 'true');
    burger?.classList.add('is-open');
    navMenu?.classList.add('is-open');
    document.body.classList.add('menu-open');
  }

  function closeMobileMenu() {
    burger?.setAttribute('aria-expanded', 'false');
    burger?.classList.remove('is-open');
    navMenu?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }

  burger?.addEventListener('click', () => {
    const isOpen = burger.classList.contains('is-open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });


  // ============================================================
  //  4. FOOTER COPYRIGHT YEAR
  // ============================================================
  const yearEls = document.querySelectorAll('.current-year');
  const year = new Date().getFullYear();
  yearEls.forEach(el => el.textContent = year);


  // ============================================================
  //  5. CONTACT FORM — Formspree handling
  // ============================================================
  const form = document.querySelector('.contact__form');
  const successMsg = document.querySelector('.form-message--success');
  const errorMsg = document.querySelector('.form-message--error');
  const submitBtn = form?.querySelector('[type="submit"]');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Show loading state
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Wird gesendet…';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          // Success
          form.reset();
          if (successMsg) {
            successMsg.hidden = false;
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          if (errorMsg) errorMsg.hidden = true;
        } else {
          throw new Error('Server error');
        }
      } catch {
        if (errorMsg) {
          errorMsg.hidden = false;
        }
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
      }
    });
  }


  // ============================================================
  //  6. LIGHTBOX — gallery images
  // ============================================================
  const galleryItems = document.querySelectorAll('.gallery__item');

  // Create lightbox elements
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Bild-Vorschau');
  lightbox.innerHTML = `
    <div class="lightbox__overlay"></div>
    <div class="lightbox__content">
      <button class="lightbox__close" aria-label="Schließen">&times;</button>
      <button class="lightbox__prev" aria-label="Vorheriges Bild">&#8249;</button>
      <button class="lightbox__next" aria-label="Nächstes Bild">&#8250;</button>
      <figure class="lightbox__figure">
        <img class="lightbox__img" src="" alt="">
        <figcaption class="lightbox__caption"></figcaption>
      </figure>
    </div>
  `;

  // Inject lightbox CSS
  const lbStyle = document.createElement('style');
  lbStyle.textContent = `
    .lightbox { position: fixed; inset: 0; z-index: 9999; display: flex; align-items: center; justify-content: center; opacity: 0; pointer-events: none; transition: opacity 0.3s ease; }
    .lightbox.is-open { opacity: 1; pointer-events: all; }
    .lightbox__overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.92); }
    .lightbox__content { position: relative; max-width: 90vw; max-height: 90vh; z-index: 1; }
    .lightbox__img { max-width: 90vw; max-height: 85vh; object-fit: contain; border-radius: 8px; display: block; }
    .lightbox__close { position: fixed; top: 1.5rem; right: 1.5rem; font-size: 2.5rem; color: #fff; background: none; border: none; cursor: pointer; line-height: 1; opacity: 0.7; transition: opacity 0.2s; }
    .lightbox__close:hover { opacity: 1; }
    .lightbox__prev, .lightbox__next { position: fixed; top: 50%; transform: translateY(-50%); font-size: 3rem; color: #fff; background: none; border: none; cursor: pointer; opacity: 0.5; transition: opacity 0.2s; padding: 1rem; }
    .lightbox__prev { left: 1rem; }
    .lightbox__next { right: 1rem; }
    .lightbox__prev:hover, .lightbox__next:hover { opacity: 1; }
    .lightbox__caption { color: rgba(255,255,255,0.6); font-size: 0.85rem; text-align: center; margin-top: 0.75rem; }
  `;
  document.head.appendChild(lbStyle);
  document.body.appendChild(lightbox);

  const lbImg = lightbox.querySelector('.lightbox__img');
  const lbCaption = lightbox.querySelector('.lightbox__caption');
  let currentIndex = 0;
  const images = Array.from(galleryItems).map(item => ({
    src: item.querySelector('img')?.src || '',
    alt: item.querySelector('img')?.alt || '',
    caption: item.querySelector('.gallery__caption span')?.textContent || ''
  }));

  function openLightbox(index) {
    currentIndex = index;
    const img = images[index];
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = img.caption;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    openLightbox(currentIndex);
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    openLightbox(currentIndex);
  }

  if (galleryItems.length > 0) {
    galleryItems.forEach((item, index) => {
      item.style.cursor = 'pointer';
      item.addEventListener('click', () => openLightbox(index));
    });

    lightbox.querySelector('.lightbox__overlay').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox__prev').addEventListener('click', prevImage);
    lightbox.querySelector('.lightbox__next').addEventListener('click', nextImage);

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    });
  }

});
