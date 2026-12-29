document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('span').textContent = '+';
    nav.classList.remove('open');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('span').textContent = open ? '−' : '+';
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
  });
  window.matchMedia('(min-width: 621px)').addEventListener('change', close);
}
const portrait = document.querySelector('.portrait');
if (portrait) {
  const fallback = () => { portrait.hidden = true; portrait.style.display = 'none'; };
  portrait.addEventListener('error', fallback);
  if (portrait.complete && !portrait.naturalWidth) fallback();
}
const copy = document.querySelector('#copy-email');
const status = document.querySelector('#copy-status');
if (copy && status && navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('mrdhruvjoshi@gmail.com');
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Email: mrdhruvjoshi@gmail.com';
    }
  });
}
document.querySelector('#year').textContent = String(new Date().getFullYear());
