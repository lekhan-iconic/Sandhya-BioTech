/* =============================================
   SANDHYA BIOTECH — script.js
   Interactions, Animations, and Logic
   ============================================= */

'use strict';

// ── LOADER ──────────────────────────────────────
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 1900);
});
document.body.style.overflow = 'hidden';


// ── CUSTOM CURSOR ────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.14;
  trailY += (mouseY - trailY) * 0.14;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();


// ── NAVBAR SCROLL ────────────────────────────────
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('show');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('show');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ── HAMBURGER / MOBILE MENU ──────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});


// ── SMOOTH SCROLL FOR NAV LINKS ──────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// ── SCROLL REVEAL ────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

const revealEls = document.querySelectorAll(
  '.reveal, .reveal-left, .reveal-right, .reveal-up'
);
revealEls.forEach(el => revealObserver.observe(el));


// ── COUNTER ANIMATION ────────────────────────────
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (!isNaN(target)) {
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));


// ── PRODUCT FILTER TABS ──────────────────────────
const tabs    = document.querySelectorAll('.ptab');
const pcards  = document.querySelectorAll('.pcard');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Active state
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.getAttribute('data-filter');

    pcards.forEach(card => {
      const cat = card.getAttribute('data-cat');
      if (filter === 'all' || cat === filter) {
        card.style.opacity = '1';
        card.style.transform = '';
        card.style.pointerEvents = '';
        card.style.display = '';
      } else {
        card.style.opacity = '0.25';
        card.style.transform = 'scale(0.97)';
        card.style.pointerEvents = 'none';
      }
    });
  });
});


// ── PRODUCT CARD TILT EFFECT ─────────────────────
pcards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const tiltX =  dy * 4;
    const tiltY = -dx * 4;
    card.style.transform = `translateY(-6px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
    setTimeout(() => { card.style.transition = ''; }, 400);
  });
});


// ── CONTACT FORM SUBMIT ───────────────────────────
const contactForm  = document.getElementById('contactForm');
const submitBtn    = document.getElementById('submitBtn');
const formSuccess  = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', () => {
  submitBtn.classList.add('loading');
  submitBtn.querySelector('.submit-text').textContent = 'Sending...';

    // Simple validation
    const email = contactForm.querySelector('input[type="email"]');
    const name  = contactForm.querySelector('input[type="text"]');

    if (!name.value.trim() || !email.value.trim()) {
      shakeEl(contactForm);
      return;
    }

    // Simulate sending
    submitBtn.classList.add('loading');
    submitBtn.querySelector('.submit-text').textContent = 'Sending...';

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.querySelector('.submit-text').textContent = 'Submit Enquiry';
      contactForm.reset();
      formSuccess.classList.add('show');
      setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }, 1800);
  });
}

function shakeEl(el) {
  el.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-8px)' },
    { transform: 'translateX(8px)' },
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)' },
    { transform: 'translateX(0)' }
  ], { duration: 400, easing: 'ease-in-out' });
}


// ── MARQUEE PAUSE ON HOVER ────────────────────────
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  const strip = marqueeTrack.parentElement;
  strip.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  strip.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}


// ── ACTIVE NAV LINK ON SCROLL ─────────────────────
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObserver.observe(sec));


// ── PARALLAX HERO ORBS ────────────────────────────
const heroOrbs = document.querySelectorAll('.hero-orb');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  heroOrbs.forEach((orb, i) => {
    const speed = 0.08 + i * 0.04;
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true });


// ── FLOATING LEAVES PARALLAX ──────────────────────
const floatingLeaves = document.querySelectorAll('.floating-leaf');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  floatingLeaves.forEach((leaf, i) => {
    const speed = 0.05 + i * 0.025;
    const currentTransform = leaf.style.transform || '';
    // Keep animation but add scroll offset
    leaf.style.marginTop = `${-scrollY * speed}px`;
  });
}, { passive: true });


// ── INIT ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Trigger reveal for elements already in view
  setTimeout(() => {
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('in');
      }
    });
  }, 2000);
});
