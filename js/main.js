// Add your details here. Empty values stay visibly disabled.
const CONTACT = {
  email: 'manthanm1105@gmail.com',
  phone: 'tel:+918147021328',
  linkedin: 'https://www.linkedin.com/in/manthan-m-a318793b8',
  github: 'https://github.com/M-Manthan',
  resume: 'assets/Manthan-M-Resume.pdf'
};

function setLink(a, url) {
  if (!url) {
    a.setAttribute('aria-disabled', 'true');
    a.title = 'Coming soon';
    a.textContent += ' (coming soon)';
    return;
  }
  a.href = url;
  if (url.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
}
document.querySelectorAll('[data-link]').forEach(a => {
  const key = a.dataset.link, v = CONTACT[key];
  setLink(a, key === 'email' && v ? 'mailto:' + v : v);
  if (key === 'resume' && v) a.download = '';
});
document.querySelectorAll('[data-repo],[data-demo]').forEach(a => setLink(a, a.dataset.repo || a.dataset.demo));

const menu = document.querySelector('.menu'), links = document.querySelector('#links');
const toggle = open => { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => toggle(!links.classList.contains('open')));
links.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

const reveals = document.querySelectorAll('.reveal');
reveals.forEach(el => el.style.setProperty('--d', ([...el.parentElement.children].indexOf(el) % 4) * 0.1 + 's'));
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) links.querySelectorAll('a:not(.btn)').forEach(a =>
    a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));

if (matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
  const glow = document.querySelector('.cursor'), art = document.querySelector('.art');
  addEventListener('pointermove', e => {
    glow.style.opacity = 1;
    glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    art.style.setProperty('--px', (e.clientX / innerWidth - 0.5) * 24 + 'px');
    art.style.setProperty('--py', (e.clientY / innerHeight - 0.5) * 24 + 'px');
  }, { passive: true });
}
