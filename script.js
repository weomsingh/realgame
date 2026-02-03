const body = document.body;
const root = document.documentElement;
const cursor = document.querySelector('.cursor');
const loading = document.querySelector('.loading');
const toggle = document.querySelector('[data-toggle]');
const almondTube = document.querySelector('.almond-tube');
const navLinks = document.querySelectorAll('.nav-links a');

const setTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('sunsprout-theme', theme);
  if (toggle) {
    toggle.querySelector('span').style.background = theme === 'crazy' ? 'var(--neon)' : 'var(--sprout)';
    toggle.lastElementChild.textContent = theme === 'crazy' ? 'Crazy Challenge' : 'Clean Lab';
  }
};

const storedTheme = localStorage.getItem('sunsprout-theme');
if (storedTheme) {
  setTheme(storedTheme);
}

if (toggle) {
  toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'crazy' ? 'clean' : 'crazy';
    setTheme(next);
  });
}

window.addEventListener('mousemove', (event) => {
  if (!cursor) return;
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;

  const target = document.elementFromPoint(event.clientX, event.clientY);
  if (!target) return;
  const tinted = target.closest('[data-tint]');
  if (tinted) {
    root.style.setProperty('--hover-accent', tinted.dataset.tint || 'var(--sprout)');
    root.style.setProperty('--hover-accent-2', tinted.dataset.tintSecondary || 'var(--sun)');
  }
});

if (loading) {
  window.addEventListener('load', () => {
    setTimeout(() => loading.classList.add('hidden'), 700);
  });
}

if (almondTube) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      almondTube.classList.toggle('almond-drop', entry.isIntersecting);
    },
    { threshold: 0.4 }
  );
  observer.observe(almondTube);
}

const current = window.location.pathname.split('/').pop() || 'index.html';
navLinks.forEach((link) => {
  const href = link.getAttribute('href');
  if (href === current) {
    link.classList.add('active');
  }
});
