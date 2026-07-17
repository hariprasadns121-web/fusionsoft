// Wait until DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. LIGHT / DARK THEME MANAGER
  // ==========================================
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    htmlElement.classList.toggle('dark', savedTheme === 'dark');
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    htmlElement.classList.toggle('dark', prefersDark);
  }

  // Toggle theme click binding
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = htmlElement.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // ==========================================
  // 2. STICKY NAVBAR SCROLL TRIGGER
  // ==========================================
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  // ==========================================
  // 3. MOBILE MENU DRAWER PANEL
  // ==========================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu?.querySelectorAll('a');

  const toggleMobileMenu = () => {
    mobileMenu?.classList.toggle('open');
  };

  mobileToggle?.addEventListener('click', toggleMobileMenu);

  // Close drawer on link clicks
  mobileLinks?.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu?.classList.remove('open');
    });
  });

  // ==========================================
  // 4. SCROLL REVEAL OBSERVER
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================
  // 5. PORTFOLIO FILTERING
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card-wrapper');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (filterVal === 'all' || cardCat === filterVal) {
          card.style.display = 'block';
          setTimeout(() => { card.style.opacity = '1'; }, 50);
        } else {
          card.style.opacity = '0';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });

  // ==========================================
  // 6. PORTFOLIO DETAILS MODAL OVERLAY
  // ==========================================
  const modalOverlay = document.getElementById('portfolio-modal');
  const modalClose = document.getElementById('modal-close');
  const detailBtns = document.querySelectorAll('.project-detail-btn');

  // Modal nodes
  const mTitle = document.getElementById('modal-title');
  const mCat = document.getElementById('modal-category');
  const mDesc = document.getElementById('modal-desc');
  const mClient = document.getElementById('modal-client');
  const mMetrics = document.getElementById('modal-metrics');
  const mTechs = document.getElementById('modal-techs');

  detailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      if (!card) return;

      // Read metadata properties
      const title = card.querySelector('.project-title')?.textContent || '';
      const category = card.querySelector('.project-cat')?.textContent || '';
      const desc = card.getAttribute('data-desc') || '';
      const client = card.getAttribute('data-client') || '';
      const metrics = card.querySelector('.project-metrics')?.textContent || '';
      const techs = card.getAttribute('data-techs')?.split(',') || [];

      // Populating modal fields
      if (mTitle) mTitle.textContent = title;
      if (mCat) mCat.textContent = category;
      if (mDesc) mDesc.textContent = desc;
      if (mClient) mClient.textContent = client;
      if (mMetrics) mMetrics.textContent = metrics;

      if (mTechs) {
        mTechs.innerHTML = '';
        techs.forEach(t => {
          const span = document.createElement('span');
          span.className = 'service-badge';
          span.textContent = t.trim();
          mTechs.appendChild(span);
        });
      }

      modalOverlay?.classList.add('open');
    });
  });

  const closeModal = () => {
    modalOverlay?.classList.remove('open');
  };

  modalClose?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ==========================================
  // 7. TESTIMONIALS SLIDER
  // ==========================================
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  let activeSlideIdx = 0;

  const showSlide = (idx) => {
    slides.forEach(s => s.style.display = 'none');
    dots.forEach(d => d.classList.remove('active'));

    activeSlideIdx = idx;
    if (activeSlideIdx < 0) activeSlideIdx = slides.length - 1;
    if (activeSlideIdx >= slides.length) activeSlideIdx = 0;

    slides[activeSlideIdx].style.display = 'block';
    dots[activeSlideIdx].classList.add('active');
  };

  prevBtn?.addEventListener('click', () => showSlide(activeSlideIdx - 1));
  nextBtn?.addEventListener('click', () => showSlide(activeSlideIdx + 1));

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetIdx = parseInt(dot.getAttribute('data-index') || '0', 10);
      showSlide(targetIdx);
    });
  });

  // Initialize first slide
  if (slides.length > 0) showSlide(0);

  // ==========================================
  // 8. CONTACT FORM STORAGE PERSISTENCE
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const successBanner = document.getElementById('success-banner');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Extract values
    const name = document.getElementById('form-name')?.value;
    const email = document.getElementById('form-email')?.value;
    const subject = document.getElementById('form-subject')?.value;
    const message = document.getElementById('form-message')?.value;

    const entry = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString()
    };

    // Load existing messages or initialize
    const existing = JSON.parse(localStorage.getItem('contact_messages') || '[]');
    existing.push(entry);
    localStorage.setItem('contact_messages', JSON.stringify(existing));

    // Show visual banner feedback
    if (successBanner) {
      successBanner.classList.add('visible');
      setTimeout(() => {
        successBanner.classList.remove('visible');
      }, 5000);
    }

    // Reset inputs
    contactForm.reset();
  });

  // ==========================================
  // 9. DYNAMIC CURRENT COPYRIGHT YEAR
  // ==========================================
  const copyrightYear = document.getElementById('copyright-year');
  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

  // ==========================================
  // 10. BACK TO TOP SCROLL
  // ==========================================
  const backToTopBtn = document.getElementById('back-to-top');
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
