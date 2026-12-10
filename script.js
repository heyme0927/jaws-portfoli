const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobileLayout = window.matchMedia('(max-width: 760px)');
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');
const navLinks = [...nav.querySelectorAll('a')];

function setMenu(open) {
  toggle.hidden = !mobileLayout.matches;
  toggle.setAttribute('aria-expanded', String(mobileLayout.matches && open));
  nav.hidden = mobileLayout.matches && !open;
}

setMenu(false);
mobileLayout.addEventListener('change', () => setMenu(false));
toggle.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', event => {
  if (event.target.closest('a') && mobileLayout.matches) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileLayout.matches && !nav.hidden) {
    setMenu(false);
    toggle.focus();
  }
});

function highlightSection() {
  let currentLink = null;
  for (const link of navLinks) {
    const section = document.querySelector(link.hash);
    if (section.getBoundingClientRect().top <= 145) currentLink = link;
  }
  for (const link of navLinks) {
    if (link === currentLink) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

if ('IntersectionObserver' in window && Element.prototype.animate) {
  const entranceObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entranceObserver.unobserve(entry.target);
      if (reducedMotion.matches) continue;
      entry.target.animate(
        [{ opacity: 0.76, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 420, easing: 'cubic-bezier(.2,.7,.25,1)' },
      );
    }
  });
  document.querySelectorAll('.section h2, .gallery figure, .dish').forEach(item => entranceObserver.observe(item));
}
