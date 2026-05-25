/* ============================================
   AGEN SCENT — main.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initMobileMenu();
  initScrollReveal();
  initHeroStagger();
  initToggleGroups();
  initFormSubmit();
  setActiveNav();
});

/* ---- Navbar: transparent → solid on scroll ---- */
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---- Mobile Menu Overlay ---- */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu   = document.getElementById('mobileMenu');
  const close  = document.getElementById('menuClose');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const closeMenu = () => {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (close) close.addEventListener('click', closeMenu);

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  menu.addEventListener('click', (e) => {
    if (e.target === menu) closeMenu();
  });
}

/* ---- Scroll Reveal via IntersectionObserver ---- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ---- Hero Stagger Animation ---- */
function initHeroStagger() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const items = hero.querySelectorAll('.stagger-item');
  items.forEach((item, i) => {
    if (!item.style.animationDelay) {
      item.style.animationDelay = `${i * 0.25}s`;
    }
  });
}

/* ---- Toggle Button Groups (time, people, occasion) ---- */
function initToggleGroups() {
  const groups = document.querySelectorAll('.toggle-group');

  groups.forEach(group => {
    const buttons = group.querySelectorAll('.toggle-btn');
    const isMulti = group.dataset.multi === 'true';

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (isMulti) {
          btn.classList.toggle('active');
        } else {
          buttons.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        }
      });
    });
  });
}

/* ---- Form Submission ---- */
function initFormSubmit() {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('.btn--submit');
    const originalText = btn.textContent;

    btn.textContent = 'BOOKING RECEIVED';
    btn.style.backgroundColor = '#4a7c59';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.backgroundColor = '';
    }, 4000);
  });
}

/* ---- Active Nav Link ---- */
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__links a, .mobile-menu__nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('active');
  });
}
