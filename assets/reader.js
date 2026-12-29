// Shared fragment IDs keep the reader on the same section after a language switch.
(() => {
  const language = document.querySelector('header .language');
  const contents = document.querySelector('.contents');
  const nav = document.getElementById('contents');

  function sync() {
    if (language) language.hash = location.hash;
    for (const link of nav?.querySelectorAll('a') || []) {
      if (link.hash && link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  if (contents && nav) {
    contents.hidden = false;
    contents.addEventListener('click', () => {
      const expanded = contents.getAttribute('aria-expanded') === 'true';
      contents.setAttribute('aria-expanded', String(!expanded));
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) contents.setAttribute('aria-expanded', 'false');
    });
  }
  sync();
  window.addEventListener('hashchange', sync);
})();
