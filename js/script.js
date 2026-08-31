// Mobile menu toggle
const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');

menuToggle.addEventListener('click', () => {
  const isOpen = header.classList.toggle('nav-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a, .nav-cta').forEach((link) => {
  link.addEventListener('click', () => {
    header.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll reveal animation
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealEls.forEach((el) => revealObserver.observe(el));

// Contact form (demo only — replace with real email/API integration)
const contatoForm = document.getElementById('contatoForm');
const formNote = document.getElementById('formNote');

contatoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formNote.hidden = false;
  contatoForm.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
