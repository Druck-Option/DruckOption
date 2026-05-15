/**
 * FORMPEAK — Main JS (Global Utilities)
 */
const UI = (() => {

  // ---- Toast Notifications ----
  function toast(msg, type = 'info', duration = 3500) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const icons = { success: '✓', error: '✕', info: '◆', warning: '⚠' };
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `
      <span class="toast-icon">${icons[type] || '◆'}</span>
      <span class="toast-msg">${msg}</span>
      <span class="toast-close" onclick="this.parentElement.remove()">✕</span>
    `;
    container.appendChild(t);
    setTimeout(() => t.remove(), duration);
  }

  // ---- Nav Scroll Behavior ----
  function initNav() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Active link
    const links = document.querySelectorAll('.nav-links a');
    const path = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(a => {
      const href = a.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }

  // ---- Mobile Menu ----
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.querySelectorAll('span').forEach((s, i) => {
        if (isOpen) {
          if (i === 0) s.style.transform = 'rotate(45deg) translate(5px,5px)';
          if (i === 1) s.style.opacity = '0';
          if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px,-5px)';
        } else {
          s.style.transform = '';
          s.style.opacity = '';
        }
      });
    });

    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  // ---- Scroll Reveal ----
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    els.forEach(el => observer.observe(el));
  }

  // ---- Cookie Banner ----
  function initCookieBanner() {
    if (localStorage.getItem('fp_cookies_accepted')) return;

    const banner = document.getElementById('cookie-banner');
    if (!banner) return;

    banner.style.display = 'block';

    banner.querySelector('[data-action=accept-cookies]')?.addEventListener('click', () => {
      localStorage.setItem('fp_cookies_accepted', '1');
      banner.remove();
    });

    banner.querySelector('[data-action=decline-cookies]')?.addEventListener('click', () => {
      localStorage.setItem('fp_cookies_accepted', '0');
      banner.remove();
    });
  }

  // ---- Counter Animation ----
  function animateCounter(el, target, duration = 1500) {
    const start = performance.now();
    const suffix = el.dataset.suffix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;

    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const val = (target * ease).toFixed(decimals);
      el.textContent = val + suffix;
      if (t < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const target = parseFloat(e.target.dataset.counter);
          animateCounter(e.target, target);
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  // ---- FAQ Accordion ----
  function initFAQ() {
    document.querySelectorAll('.faq-item').forEach(item => {
      const btn = item.querySelector('.faq-question');
      const body = item.querySelector('.faq-answer');
      if (!btn || !body) return;

      btn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('open');
        body.style.maxHeight = isOpen ? body.scrollHeight + 'px' : '0';
        btn.querySelector('.faq-icon').textContent = isOpen ? '−' : '+';
      });
    });
  }

  // ---- Smooth Tabs ----
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(tabGroup => {
      const tabs = tabGroup.querySelectorAll('[data-tab]');
      const panels = document.querySelectorAll('[data-panel]');

      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          const target = tab.dataset.tab;
          panels.forEach(p => {
            p.classList.toggle('active', p.dataset.panel === target);
          });
        });
      });
    });
  }

  // ---- Cart Count ----
  function updateCartCount(n) {
    const el = document.getElementById('cart-count');
    if (!el) return;
    el.textContent = n;
    el.style.display = n > 0 ? 'flex' : 'none';
  }

  function getCartCount() {
    const cart = JSON.parse(localStorage.getItem('fp_cart') || '[]');
    return cart.length;
  }

  // ---- Modals ----
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function initModals() {
    document.querySelectorAll('[data-modal-open]').forEach(btn => {
      btn.addEventListener('click', () => openModal(btn.dataset.modalOpen));
    });
    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.dataset.modalClose));
    });
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('open');
      });
    });
  }

  // ---- Init ----
  function init() {
    initNav();
    initMobileMenu();
    initReveal();
    initCookieBanner();
    initCounters();
    initFAQ();
    initTabs();
    initModals();
    updateCartCount(getCartCount());
  }

  return { init, toast, openModal, closeModal, updateCartCount, getCartCount };
})();

window.UI = UI;
document.addEventListener('DOMContentLoaded', () => UI.init());
