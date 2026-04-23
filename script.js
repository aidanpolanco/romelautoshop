// Sticky header shadow on scroll
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});

// Close mobile nav when a link is clicked
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// Scroll-reveal: animate elements into view with IntersectionObserver
const revealEls = document.querySelectorAll(
  '.service-card, .review-card, .about-features li, .hours-row'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.transitionDelay = `${(el.dataset.revealIndex || 0) * 80}ms`;
        el.classList.add('revealed');
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach((el, i) => {
    el.dataset.revealIndex = i % 6;
    el.classList.add('reveal-ready');
    observer.observe(el);
  });
}

// Inject reveal styles dynamically (keeps CSS clean)
const style = document.createElement('style');
style.textContent = `
  .reveal-ready {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
  .reveal-ready.revealed {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);
