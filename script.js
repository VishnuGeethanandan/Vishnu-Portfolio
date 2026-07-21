const body = document.body;
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.nav-links a');
const progressBar = document.querySelector('.progress-bar');
const scrollTopButton = document.querySelector('.scroll-top');
const heroCard = document.querySelector('.hero-card');
const revealItems = document.querySelectorAll('.reveal');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (toggle) {
  toggle.addEventListener('click', () => {
    body.classList.toggle('menu-open');
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    body.classList.remove('menu-open');
  });
});

const sections = Array.from(document.querySelectorAll('main [id]'));

const setActiveLink = () => {
  const scrollPosition = window.scrollY + 140;

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPosition && section.offsetTop + section.offsetHeight > scrollPosition) {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${section.id}`;
        link.classList.toggle('active', isActive);
      });
    }
  });
};

const updateProgress = () => {
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
  if (progressBar) {
    progressBar.style.transform = `scaleX(${progress})`;
  }

  if (scrollTopButton) {
    scrollTopButton.classList.toggle('visible', window.scrollY > 700);
  }
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));

if (heroCard) {
  heroCard.addEventListener('pointermove', (event) => {
    const rect = heroCard.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    heroCard.style.setProperty('--pointer-x', `${x}%`);
    heroCard.style.setProperty('--pointer-y', `${y}%`);
  });

  heroCard.addEventListener('pointerleave', () => {
    heroCard.style.setProperty('--pointer-x', '50%');
    heroCard.style.setProperty('--pointer-y', '50%');
  });
}

if (scrollTopButton) {
  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

window.addEventListener('scroll', () => {
  setActiveLink();
  updateProgress();
}, { passive: true });

window.addEventListener('load', () => {
  setActiveLink();
  updateProgress();
});
