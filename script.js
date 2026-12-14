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

const analysis = document.querySelector('#logo-analysis');
if (analysis) {
  const controls = analysis.querySelector('.size-options');
  const result = analysis.querySelector('.logo-result');
  const squareText = result.textContent;
  controls.hidden = false;
  for (const button of controls.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const height = Number(button.dataset.height);
      analysis.style.setProperty('--sample-height', height + 'px');
      for (const option of controls.querySelectorAll('button')) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      for (const sample of analysis.querySelectorAll('figure')) {
        const image = sample.querySelector('img');
        const originalHeight = Number(image.getAttribute('height'));
        const scale = Math.min(120 / Number(image.getAttribute('width')), height / originalHeight);
        const [logo, letters] = sample.querySelectorAll('dd');
        logo.textContent = (originalHeight * scale).toFixed(1) + 'px';
        letters.textContent = (Number(sample.dataset.letterHeight) * scale).toFixed(1) + 'px';
      }
      result.textContent = height === 120 ? squareText :
        '높이가 64px이면 지느러미형만 폭 120px을 모두 씁니다. 강조형은 폭이 약 103px로 줄어도 한글 높이가 16.6px로 가장 큽니다.';
    });
  }
}
