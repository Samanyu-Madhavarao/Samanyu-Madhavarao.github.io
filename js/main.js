// Theme toggle (the initial theme is set by a small script in each page's <head>)
const root = document.documentElement;
const bar = document.querySelector('.bar');
if (bar) {
  const btn = document.createElement('button');
  btn.className = 'theme-toggle';
  const sync = () => { btn.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode'; };
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    sync();
  });
  sync();
  bar.insertBefore(btn, document.querySelector('.nav-toggle'));
}

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Project filters (projects page only)
const chips = document.querySelectorAll('.chip');
const items = document.querySelectorAll('#project-grid > [data-category]');
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const f = chip.dataset.filter;
    items.forEach(el => {
      const show = f === 'all' || el.dataset.category.split(' ').includes(f);
      el.classList.toggle('hidden', !show);
    });
  });
});