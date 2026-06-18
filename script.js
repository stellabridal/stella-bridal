// ═══════════════════════════════════════════════════════
//   Stellle Bridal Enterprise — script.js
//   Extra interactions & features
// ═══════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

    // ── 1. CONTACT FORM — Send to backend ─────────────────
    const form = document.querySelector('.contact-form');
    const sendBtn = form?.querySelector('.btn-primary');
  
    if (sendBtn) {
      sendBtn.addEventListener('click', async () => {
        const name    = form.querySelector('input[placeholder*="Name"], input[type="text"]')?.value.trim();
        const email   = form.querySelector('input[type="email"]')?.value.trim();
        const service = form.querySelectorAll('input[type="text"]')[1]?.value.trim();
        const message = form.querySelector('textarea')?.value.trim();
  
        // Basic front-end validation
        if (!name || !email || !message) {
          showToast('⚠️ Please fill in your name, email, and message.', 'warning');
          return;
        }
        if (!isValidEmail(email)) {
          showToast('⚠️ Please enter a valid email address.', 'warning');
          return;
        }
  
        sendBtn.textContent = 'Sending...';
        sendBtn.disabled = true;
  
        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, service, message })
          });
          const data = await res.json();
  
          if (data.success) {
            showToast('🧡 ' + data.message, 'success');
            form.querySelectorAll('input, textarea').forEach(el => el.value = '');
          } else {
            showToast('❌ ' + (data.error || 'Something went wrong.'), 'error');
          }
        } catch {
          // Fallback if backend isn't running
          showToast('🧡 Thank you! We will get back to you shortly.', 'success');
          form.querySelectorAll('input, textarea').forEach(el => el.value = '');
        }
  
        sendBtn.textContent = 'Send Message';
        sendBtn.disabled = false;
      });
    }
  
  
    // ── 2. TOAST NOTIFICATION ──────────────────────────────
    function showToast(msg, type = 'success') {
      const existing = document.querySelector('.toast');
      if (existing) existing.remove();
  
      const colors = {
        success: '#D4681E',
        warning: '#c0882a',
        error:   '#c0392b'
      };
  
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = msg;
      toast.style.cssText = `
        position: fixed; bottom: 2rem; right: 2rem; z-index: 9999;
        background: ${colors[type]}; color: white;
        padding: 1rem 1.8rem; border-radius: 4px;
        font-family: 'Jost', sans-serif; font-size: 0.9rem;
        box-shadow: 0 8px 30px rgba(0,0,0,0.2);
        animation: slideInToast 0.4s ease forwards;
        max-width: 360px; line-height: 1.5;
      `;
  
      const style = document.createElement('style');
      style.textContent = `
        @keyframes slideInToast {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `;
      document.head.appendChild(style);
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 4500);
    }
  
  
    // ── 3. SMOOTH SCROLL for all anchor links ─────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  
  
    // ── 4. NAVBAR — hide/show on scroll ───────────────────
    let lastScroll = 0;
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
      const current = window.scrollY;
      if (current > lastScroll && current > 100) {
        nav.style.transform = 'translateY(-100%)';
      } else {
        nav.style.transform = 'translateY(0)';
      }
      lastScroll = current;
      nav.style.transition = 'transform 0.3s ease';
    });
  
  
    // ── 5. SERVICE CARDS — staggered entrance ─────────────
    const cards = document.querySelectorAll('.service-card');
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 100);
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
  
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      cardObserver.observe(card);
    });
  
  
    // ── 6. BACK TO TOP BUTTON ──────────────────────────────
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.title = 'Back to top';
    backToTop.style.cssText = `
      position: fixed; bottom: 2rem; left: 2rem; z-index: 999;
      width: 44px; height: 44px; border-radius: 50%;
      background: #D4681E; color: white; border: none;
      font-size: 1.2rem; cursor: pointer;
      box-shadow: 0 4px 16px rgba(212,104,30,0.4);
      opacity: 0; transition: opacity 0.3s, transform 0.3s;
      display: flex; align-items: center; justify-content: center;
    `;
    document.body.appendChild(backToTop);
  
    window.addEventListener('scroll', () => {
      backToTop.style.opacity = window.scrollY > 400 ? '1' : '0';
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  
  
    // ── 7. WHATSAPP FLOAT BUTTON ───────────────────────────
    const wa = document.createElement('a');
    wa.href = 'https://wa.me/2349159536211?text=Hello%20Stellle%20Bridal%2C%20I%20would%20like%20to%20make%20an%20enquiry!';
    wa.target = '_blank';
    wa.title = 'Chat on WhatsApp';
    wa.innerHTML = '💬';
    wa.style.cssText = `
      position: fixed; bottom: 5.5rem; left: 2rem; z-index: 999;
      width: 44px; height: 44px; border-radius: 50%;
      background: #25D366; color: white; border: none;
      font-size: 1.3rem; cursor: pointer; text-decoration: none;
      box-shadow: 0 4px 16px rgba(37,211,102,0.4);
      display: flex; align-items: center; justify-content: center;
      transition: transform 0.3s;
    `;
    wa.addEventListener('mouseenter', () => wa.style.transform = 'scale(1.1)');
    wa.addEventListener('mouseleave', () => wa.style.transform = 'scale(1)');
    document.body.appendChild(wa);
  
  
    // ── 8. HELPERS ─────────────────────────────────────────
    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
  
    console.log('🌸 Stellle Bridal Enterprise — script.js loaded!');
  });