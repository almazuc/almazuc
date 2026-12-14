const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mainNav.classList.toggle('open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('open');
  });
});

const form = document.querySelector('.appointment-form');
const formMessage = document.querySelector('.form-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  formMessage.textContent = 'Спасибо! Это демонстрация — заявка не отправлена.';
  form.reset();
});

// Short, decisive reveals make scrolling feel lively without slowing navigation.
const revealItems = document.querySelectorAll(
  '.hero-copy, .hero-art, .trust-item, .section-heading, .service-card, .about-visual, .about-copy, .team-card, .quote-section blockquote, .appointment-copy, .appointment-form'
);

revealItems.forEach((item, index) => {
  item.dataset.reveal = '';
  item.style.setProperty('--reveal-delay', `${(index % 4) * 45}ms`);
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
