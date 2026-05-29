/* ============================================================
   OSHAGBOLARO TRADOMEDICAL — script.js
   ============================================================
   1. Navbar scroll behaviour
   2. Mobile hamburger menu
   3. Smooth scroll for nav links
   4. Scroll reveal animations
   5. Animated stat counters
   6. Contact form handler
   7. Footer year
   ============================================================ */

/* ── 1. NAVBAR SCROLL BEHAVIOUR ── */
const header = document.getElementById('header');

function handleScroll() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // run once on load


/* ── 2. MOBILE HAMBURGER MENU ── */
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');

// Create mobile menu element dynamically and insert after header
const mobileMenu = document.createElement('div');
mobileMenu.className = 'mobile-menu';
mobileMenu.id = 'mobileMenu';

// Clone nav links into mobile menu
const links = navLinks.querySelectorAll('a');
links.forEach(link => {
  const a = document.createElement('a');
  a.href = link.href;
  a.textContent = link.textContent;
  a.addEventListener('click', closeMenu);
  mobileMenu.appendChild(a);
});

document.body.insertBefore(mobileMenu, document.body.children[1]);

function toggleMenu() {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', toggleMenu);

// Close menu when clicking outside
document.addEventListener('click', function(e) {
  if (!header.contains(e.target) && !mobileMenu.contains(e.target)) {
    closeMenu();
  }
});


/* ── 3. SMOOTH SCROLL FOR ALL ANCHOR LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 74; // header height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ── 4. SCROLL REVEAL ANIMATIONS ── */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  function(entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger sibling reveals
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
        const delay = siblings.indexOf(entry.target) * 100;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach(el => revealObserver.observe(el));


/* ── 5. ANIMATED STAT COUNTERS ── */
const statNums = document.querySelectorAll('.stat-num');

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1800; // ms
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    // Format large numbers with commas
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

const statsObserver = new IntersectionObserver(
  function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

statNums.forEach(el => statsObserver.observe(el));


/* ── 6. CONTACT FORM HANDLER ── */
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Simple validation
    const name      = document.getElementById('name').value.trim();
    const phone     = document.getElementById('phone').value.trim();
    const condition = document.getElementById('condition').value;

    if (!name || !phone || !condition) {
      alert('Please fill in all required fields.');
      return;
    }

    // Simulate submission (replace with real backend/email API if needed)
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    setTimeout(() => {
      // Show success message
      formSuccess.classList.add('show');
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';

      // Optionally compose WhatsApp message with form data
      const message  = document.getElementById('message').value.trim();
      const waText   = encodeURIComponent(
        `Hello Oshagbolaro Tradomedical,\n\nName: ${name}\nPhone: ${phone}\nCondition: ${condition}${message ? '\nMessage: ' + message : ''}`
      );
      const waUrl    = `https://wa.me/2348135856008?text=${waText}`;

      // Auto-hide success after 6 seconds
      setTimeout(() => formSuccess.classList.remove('show'), 6000);

      // Optionally open WhatsApp automatically (comment out if not desired)
      // window.open(waUrl, '_blank');
    }, 1200);
  });
}


/* ── 7. FOOTER YEAR ── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
