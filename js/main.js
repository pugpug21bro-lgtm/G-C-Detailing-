/* ============================================
   G&C DETAILING — MAIN JAVASCRIPT
   ============================================ */

/* ---------- NAVIGATION: scroll + mobile ---------- */
(function () {
  const nav = document.querySelector('.nav');
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile');
  const mobileLinks = document.querySelectorAll('.nav-mobile a');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) nav && nav.classList.add('scrolled');
    else nav && nav.classList.remove('scrolled');
  }, { passive: true });

  // Hamburger
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Active nav link
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();


/* ---------- INTERSECTION OBSERVER: fade animations ---------- */
(function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up, .stagger').forEach(el => observer.observe(el));
})();


/* ---------- BEFORE / AFTER SLIDER ---------- */
(function () {
  const wrap = document.querySelector('.before-after-wrap');
  if (!wrap) return;

  const afterEl = wrap.querySelector('.ba-after');
  const divider = wrap.querySelector('.ba-divider');
  const handle  = wrap.querySelector('.ba-handle');

  let active = false;

  function setPosition(x) {
    const rect = wrap.getBoundingClientRect();
    let pct = ((x - rect.left) / rect.width) * 100;
    pct = Math.min(95, Math.max(5, pct));
    afterEl.style.clipPath = `inset(0 0 0 ${pct}%)`;
    divider.style.left  = pct + '%';
    handle.style.left   = pct + '%';
  }

  // Mouse
  wrap.addEventListener('mousedown', e => { active = true; setPosition(e.clientX); });
  window.addEventListener('mousemove', e => { if (active) setPosition(e.clientX); });
  window.addEventListener('mouseup', () => { active = false; });

  // Touch
  wrap.addEventListener('touchstart', e => { active = true; setPosition(e.touches[0].clientX); }, { passive: true });
  wrap.addEventListener('touchmove', e => { if (active) setPosition(e.touches[0].clientX); }, { passive: true });
  wrap.addEventListener('touchend', () => { active = false; });
})();


/* ---------- BOOKING FORM: dynamic price ---------- */
(function () {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  const prices = {
    exterior: { small: 40, medium: 55, large: 70 },
    interior: { small: 120, medium: 140, large: 160 },
    full:     { small: 160, medium: 190, large: 220 }
  };

  const addonPrices = {
    pethair: 40, shampoo: 40, headlight: 40, engine: 50, wax: 40
  };

  const vehicleSelect  = document.getElementById('vehicleType');
  const serviceSelect  = document.getElementById('serviceType');
  const priceDisplay   = document.getElementById('estimatedPrice');
  const addonChecks    = document.querySelectorAll('.addon-check input[type="checkbox"]');

  function calcPrice() {
    const size    = vehicleSelect ? vehicleSelect.value : '';
    const service = serviceSelect ? serviceSelect.value : '';

    if (!size || !service || !prices[service] || !prices[service][size]) {
      if (priceDisplay) priceDisplay.textContent = '$—';
      return;
    }

    let total = prices[service][size];

    addonChecks.forEach(cb => {
      if (cb.checked) total += addonPrices[cb.value] || 0;
    });

    if (priceDisplay) priceDisplay.textContent = '$' + total;
  }

  if (vehicleSelect) vehicleSelect.addEventListener('change', calcPrice);
  if (serviceSelect) serviceSelect.addEventListener('change', calcPrice);
  addonChecks.forEach(cb => cb.addEventListener('change', calcPrice));

  // Form submission
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('#name') ? form.querySelector('#name').value : '';
    showToast('Thanks ' + (name.split(' ')[0] || 'there') + '! We\'ll reach out shortly to confirm your booking.');
    form.reset();
    if (priceDisplay) priceDisplay.textContent = '$—';
  });
})();


/* ---------- CONTACT FORM ---------- */
(function () {
  const cf = document.getElementById('contactForm');
  if (!cf) return;

  cf.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Message sent! We\'ll get back to you within 24 hours.');
    cf.reset();
  });
})();


/* ---------- TOAST NOTIFICATION ---------- */
function showToast(msg) {
  let toast = document.getElementById('gc-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'gc-toast';
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '80px',
      left: '50%',
      transform: 'translateX(-50%) translateY(20px)',
      background: '#C9A84C',
      color: '#0a0a0a',
      padding: '14px 28px',
      borderRadius: '8px',
      fontFamily: 'Montserrat, sans-serif',
      fontWeight: '600',
      fontSize: '0.9rem',
      zIndex: '9999',
      opacity: '0',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
      boxShadow: '0 8px 32px rgba(201,168,76,0.4)',
      maxWidth: '90vw',
      textAlign: 'center'
    });
    document.body.appendChild(toast);
  }

  toast.textContent = msg;
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 4000);
}


/* ---------- SMOOTH SCROLL for anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
