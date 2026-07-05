/**
 * ARAEST W.L.L. — Main Script
 * Navigation, animations, form handling, FAQ accordion
 */

document.addEventListener('DOMContentLoaded', () => {

  // ----- Elements -----
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('[data-nav]');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const faqItems = document.querySelectorAll('.faq-item');
  const faqTabs = document.querySelectorAll('[data-faq-category]');
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const revealEls = document.querySelectorAll('.reveal');

  let currentPage = 'home';
  let isAnimating = false;

  // ----- SPA Navigation -----
  function navigateTo(pageId) {
    if (isAnimating || pageId === currentPage) return;

    isAnimating = true;

    // Hide current page
    const currentEl = document.getElementById(`page-${currentPage}`);
    if (currentEl) {
      currentEl.classList.remove('active');
    }

    // Show target page
    const targetEl = document.getElementById(`page-${pageId}`);
    if (targetEl) {
      targetEl.classList.add('active');
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Re-trigger reveal animations
      targetEl.querySelectorAll('.reveal').forEach(el => {
        el.classList.remove('visible');
      });
      setTimeout(() => {
        observeReveals();
      }, 100);
    }

    // Update nav active state
    navLinks.forEach(link => link.classList.remove('active'));
    document.querySelectorAll(`[data-nav="${pageId}"]`).forEach(link => {
      link.classList.add('active');
    });

    // Close mobile menu
    closeMobileMenu();

    currentPage = pageId;

    setTimeout(() => {
      isAnimating = false;
    }, 400);
  }

  // Nav link click handlers
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-nav');
      if (page) navigateTo(page);
    });
  });

  // ----- Mobile Menu -----
  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open');
    mobileToggle.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', !isOpen);
    document.body.style.overflow = isOpen ? '' : 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    mobileToggle.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  mobileToggle.addEventListener('click', toggleMobileMenu);

  // Close mobile menu on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 960) {
      closeMobileMenu();
    }
  });

  // ----- Scroll Reveal Animations -----
  let revealObserver;

  function observeReveals() {
    if (revealObserver) revealObserver.disconnect();

    const currentPageEl = document.getElementById(`page-${currentPage}`);
    const targets = currentPageEl ? currentPageEl.querySelectorAll('.reveal:not(.visible)') : [];

    if (targets.length === 0) return;

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    targets.forEach(el => revealObserver.observe(el));
  }

  // Initial observe
  observeReveals();

  // Re-observe on scroll (catches late-loading elements)
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(observeReveals, 200);
  }, { passive: true });

  // ----- FAQ Accordion -----
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all other items
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle this item
      item.classList.toggle('open');
      question.setAttribute('aria-expanded', !isOpen);
    });
  });

  // ----- FAQ Category Filtering -----
  faqTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      faqTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-faq-category');

      faqItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
          item.classList.remove('open');
        }
      });
    });
  });

  // ----- Contact Form -----
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const firstName = document.getElementById('firstName').value.trim();
      const lastName = document.getElementById('lastName').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value.trim();

      if (!firstName || !lastName || !email || !subject || !message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
      }

      // Simulate submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.classList.add('form-loading');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending…';

      setTimeout(() => {
        submitBtn.classList.remove('form-loading');
        submitBtn.textContent = originalText;
        showFormMessage('Thank you! Your message has been sent successfully. We will get back to you within 24 hours.', 'success');
        contactForm.reset();
      }, 1500);
    });
  }

  function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = 'form-message';
    formMessage.classList.add(`form-message--${type}`);
    formMessage.style.display = 'block';

    // Auto-hide success after 5 seconds
    if (type === 'success') {
      setTimeout(() => {
        formMessage.style.display = 'none';
      }, 5000);
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ----- URL Hash Routing (bonus) -----
  function handleHash() {
    const hash = window.location.hash.replace('#', '');
    const validPages = ['home', 'about', 'services', 'contact', 'faq'];
    if (hash && validPages.includes(hash)) {
      navigateTo(hash);
    }
  }

  window.addEventListener('hashchange', handleHash);

  // Check initial hash
  handleHash();

  // Smooth anchor link behavior (fallback)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      // Only handle if it's a page hash
      const page = href.replace('#', '');
      const validPages = ['home', 'about', 'services', 'contact', 'faq'];
      if (validPages.includes(page)) {
        e.preventDefault();
        navigateTo(page);
        window.location.hash = page;
      }
    });
  });

  console.log('ARAEST W.L.L. — Site initialized.');
});
