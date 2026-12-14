/* Shared accessible mobile navigation: homepage + bedtime story */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav').forEach(nav => {
    const button = nav.querySelector('.nav-menu-toggle');
    const menu = nav.querySelector('.nav-links');
    if (!button || !menu) return;
    const close = () => { button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', 'Open menu'); menu.classList.remove('is-open'); };
    button.addEventListener('click', () => {
      const next = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(next));
      button.setAttribute('aria-label', next ? 'Close menu' : 'Open menu');
      menu.classList.toggle('is-open', next);
    });
    menu.querySelectorAll('a,button').forEach(link => link.addEventListener('click', close));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
    document.addEventListener('pointerdown', event => { if (!nav.contains(event.target)) close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 820) close(); });
  });
});
