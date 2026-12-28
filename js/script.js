/* ════════════════════════════════════════════
   FeedOut Agri – JavaScript
   ════════════════════════════════════════════ */

// ── Close announcement bar ──
function closeAnnouncement() {
  const bar = document.getElementById('announcementBar');
  if (bar) bar.classList.add('closed');
}

// ── Sticky header shadow on scroll ──
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 20);
  lastScroll = y;
});

// ── Hamburger menu toggle ──
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// ── Close mobile nav on link click ──
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

// ── Active nav link on scroll (intersection observer) ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(s => observer.observe(s));

// ── Contact form handling ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Verzenden...';
    btn.disabled = true;

    // Build form data
    const data = new URLSearchParams();
    ['name', 'bedrijf', 'email', 'phone', 'subject', 'message'].forEach(field => {
      const el = contactForm.querySelector(`[name="${field}"]`);
      if (el) data.append(field, el.value);
    });

    // Send to our own server (email address stays server-side)
    fetch('/contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' },
      body: data
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        btn.textContent = '✔ Bericht verzonden!';
        contactForm.reset();
        setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 3000);
      } else {
        throw new Error('Niet gelukt');
      }
    })
    .catch(() => {
      btn.textContent = '❌ Er ging iets mis – probeer opnieuw';
      setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 3000);
    });
  });
}

// ── Cookie banner ──
const cookieBanner = document.getElementById('cookieBanner');
const cookieAccept = document.getElementById('cookieAccept');

if (cookieBanner && cookieAccept) {
  if (!localStorage.getItem('cookieConsent')) {
    setTimeout(() => cookieBanner.classList.add('show'), 500);
  }

  cookieAccept.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    cookieBanner.classList.remove('show');
    // Placeholder voor Google Analytics:
    // if (typeof gtag === 'function') gtag('consent', 'update', { analytics_storage: 'granted' });
  });
}
