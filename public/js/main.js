/**
 * Sinarsip Platform - Modern School Learning System
 * Global Utilities & Common Helpers (js/main.js)
 */

// Toast Notification System (Modern & Self-Contained SVG Icons)
function showToast(message, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = 'position:fixed;top:20px;right:20px;z-index:99999;display:flex;flex-direction:column;gap:10px;max-width:380px;width:calc(100vw - 40px);pointer-events:none;';
    document.body.appendChild(container);
  }

  const palette = {
    success: {
      bg: '#ecfdf5',
      border: '#a7f3d0',
      iconBg: '#10b981',
      text: '#065f46',
      svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
    },
    error: {
      bg: '#fff1f2',
      border: '#fecdd3',
      iconBg: '#f43f5e',
      text: '#9f1239',
      svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
    },
    warning: {
      bg: '#fffbeb',
      border: '#fde68a',
      iconBg: '#f59e0b',
      text: '#92400e',
      svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
    },
    info: {
      bg: '#eff6ff',
      border: '#bfdbfe',
      iconBg: '#2563eb',
      text: '#1e40af',
      svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    }
  };
  const theme = palette[type] || palette.info;

  const toast = document.createElement('div');
  toast.style.cssText = `pointer-events:auto;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:${theme.bg};border:1px solid ${theme.border};color:${theme.text};box-shadow:0 12px 28px -8px rgba(15,23,42,0.16);font-family:Inter,system-ui,sans-serif;font-size:13px;font-weight:600;line-height:1.4;opacity:0;transform:translateY(-10px) scale(0.97);transition:all 0.25s cubic-bezier(0.22,1,0.36,1);`;

  toast.innerHTML = `
    <span style="flex-shrink:0;width:28px;height:28px;border-radius:9px;background:${theme.iconBg};display:inline-flex;align-items:center;justify-content:center;">${theme.svg}</span>
    <div style="flex:1;min-width:0;">${message}</div>
    <button type="button" aria-label="Tutup" style="flex-shrink:0;background:transparent;border:none;color:${theme.text};opacity:0.55;cursor:pointer;padding:4px;display:inline-flex;align-items:center;justify-content:center;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  `;

  const closeBtn = toast.querySelector('button');
  const dismiss = () => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px) scale(0.97)';
    setTimeout(() => toast.remove(), 220);
  };
  closeBtn.addEventListener('click', dismiss);

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0) scale(1)';
  });

  setTimeout(dismiss, duration);
}

// Modern Custom Confirm Modal (Replaces native browser confirm)
function showConfirm(options) {
  const {
    title = 'Konfirmasi',
    message = 'Apakah Anda yakin ingin melanjutkan?',
    confirmText = 'Ya, Lanjutkan',
    cancelText = 'Batal',
    variant = 'primary' // 'primary' | 'danger'
  } = typeof options === 'string' ? { message: options } : (options || {});

  return new Promise((resolve) => {
    const existing = document.getElementById('sinarsip-confirm-modal');
    if (existing) existing.remove();

    const isDanger = variant === 'danger';
    const accentBg = isDanger ? '#e11d48' : '#2563eb';
    const accentHover = isDanger ? '#be123c' : '#1d4ed8';
    const iconBg = isDanger ? '#ffe4e6' : '#dbeafe';
    const iconColor = isDanger ? '#e11d48' : '#2563eb';
    const iconSvg = isDanger
      ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>'
      : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';

    const overlay = document.createElement('div');
    overlay.id = 'sinarsip-confirm-modal';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,0.45);backdrop-filter:blur(4px);opacity:0;transition:opacity 0.2s ease;';

    const card = document.createElement('div');
    card.style.cssText = 'width:100%;max-width:380px;background:#ffffff;border:1px solid #e2e8f0;border-radius:20px;padding:24px;box-shadow:0 24px 48px -12px rgba(15,23,42,0.22);font-family:Inter,system-ui,sans-serif;transform:scale(0.95) translateY(8px);transition:transform 0.22s cubic-bezier(0.22,1,0.36,1);';

    card.innerHTML = `
      <div style="display:flex;align-items:flex-start;gap:14px;">
        <div style="flex-shrink:0;width:44px;height:44px;border-radius:12px;background:${iconBg};color:${iconColor};display:flex;align-items:center;justify-content:center;">
          ${iconSvg}
        </div>
        <div style="flex:1;min-width:0;">
          <h3 style="margin:0;font-size:16px;font-weight:800;color:#0f172a;line-height:1.3;">${title}</h3>
          <p style="margin:6px 0 0;font-size:13px;color:#475569;line-height:1.5;">${message}</p>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:22px;">
        <button type="button" data-action="cancel" style="padding:9px 16px;border-radius:11px;border:1px solid #cbd5e1;background:#ffffff;color:#334155;font-size:13px;font-weight:600;cursor:pointer;">${cancelText}</button>
        <button type="button" data-action="confirm" style="padding:9px 18px;border-radius:11px;border:none;background:${accentBg};color:#ffffff;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 6px 14px -4px rgba(15,23,42,0.2);">${confirmText}</button>
      </div>
    `;

    overlay.appendChild(card);
    document.body.appendChild(overlay);

    const confirmBtn = card.querySelector('[data-action="confirm"]');
    const cancelBtn = card.querySelector('[data-action="cancel"]');
    confirmBtn.addEventListener('mouseenter', () => { confirmBtn.style.background = accentHover; });
    confirmBtn.addEventListener('mouseleave', () => { confirmBtn.style.background = accentBg; });

    const cleanup = (result) => {
      document.removeEventListener('keydown', onKeyDown);
      overlay.style.opacity = '0';
      card.style.transform = 'scale(0.95) translateY(8px)';
      setTimeout(() => {
        overlay.remove();
        resolve(result);
      }, 180);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') cleanup(false);
    };
    document.addEventListener('keydown', onKeyDown);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cleanup(false);
    });
    cancelBtn.addEventListener('click', () => cleanup(false));
    confirmBtn.addEventListener('click', () => cleanup(true));

    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
      card.style.transform = 'scale(1) translateY(0)';
    });
  });
}

// Mobile Menu Toggle for Landing Page
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

// FAQ Accordion Handler
function toggleFaq(element) {
  const item = element.closest('.faq-item');
  if (!item) return;

  const isOpen = item.classList.contains('open');

  // Close other open faqs
  document.querySelectorAll('.faq-item').forEach(el => {
    if (el !== item) el.classList.remove('open');
  });

  if (isOpen) {
    item.classList.remove('open');
  } else {
    item.classList.add('open');
  }
}

// Active link highlighting & progress bar on scroll (rAF throttled + passive)
let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;

  requestAnimationFrame(() => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('text-primary-600', 'font-bold'));
        navLink.classList.add('text-primary-600', 'font-bold');
      }
    });

    // Update Top Scroll Progress Bar
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    const bar = document.getElementById('scroll-progress-bar');
    if (bar) bar.style.width = scrolled + '%';

    scrollTicking = false;
  });
}, { passive: true });

// Fast & Smooth Scroll Reveal (IntersectionObserver)
document.addEventListener('DOMContentLoaded', () => {
  const revealEls = document.querySelectorAll('[data-aos]');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -24px 0px'
  });

  revealEls.forEach(el => observer.observe(el));
});

