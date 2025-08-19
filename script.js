// === Solarve UI interactions ===

// Hide-on-scroll header
let lastScroll = 0;
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  const current = window.pageYOffset || document.documentElement.scrollTop;
  if (current > lastScroll && current > 80) {
    header.classList.add('nav-hidden'); // scrolling down -> hide
  } else {
    header.classList.remove('nav-hidden'); // scrolling up -> show
  }
  lastScroll = current <= 0 ? 0 : current;
});

// Mobile nav toggle
const toggleBtn = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Reveal on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

// Back to top
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) backToTop.classList.add('show');
  else backToTop.classList.remove('show');
});
if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}