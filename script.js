const home = document.getElementById('home');
const pages = [...document.querySelectorAll('[data-case]')];
let previousPage;

function replay(element) {
  element.classList.remove('route-enter');
  void element.offsetWidth;
  element.classList.add('route-enter');
}

const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('revealed');
    observer.unobserve(entry.target);
  }
}, {threshold: 0, rootMargin: '0px 0px -28px 0px'}) : null;
for (const section of document.querySelectorAll('[data-reveal]')) observer?.observe(section);

function route(animate = false) {
  const id = location.hash.slice(1);
  const page = pages.find((item) => item.id === id.split('/')[0]);
  const changedPage = page !== previousPage;
  home.hidden = Boolean(page);
  document.getElementById('home-nav').hidden = Boolean(page);
  document.getElementById('case-nav').hidden = !page;
  for (const item of pages) item.hidden = item !== page;

  const heading = page?.querySelector('h1');
  document.title = heading ? heading.textContent + ' | 신남섭' : '신남섭 | 서비스 기획 포트폴리오';
  const target = document.getElementById(id);
  if (page && target === page) {
    window.scrollTo({top: 0, behavior: 'instant'});
    if (changedPage) {
      heading.focus({preventScroll: true});
      if (animate) replay(page);
    }
  } else if (target) {
    target.scrollIntoView({behavior: animate && !changedPage ? 'smooth' : 'instant'});
  } else if (changedPage) {
    window.scrollTo({top: 0, behavior: 'instant'});
  }
  previousPage = page;
}

// Native fragment changes work in both file:// and hosted copies.
window.addEventListener('hashchange', () => route(true));
route();
