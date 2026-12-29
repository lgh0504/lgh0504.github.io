// All reading and chapter links work without the search controls.
(() => {
  const en = document.documentElement.lang === 'en';
  const field = document.getElementById('search');
  const count = document.getElementById('total');
  const empty = document.getElementById('empty');
  const types = document.querySelector('.types');
  const filters = Array.from(types.querySelectorAll('[data-filter]'));
  const switcher = document.querySelector('.language');
  const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[–—-]/g, ' ').replace(/\s+/g, ' ').trim();
  const records = Array.from(document.querySelectorAll('.study'), article => {
    const details = article.querySelector('.chapters');
    const items = Array.from(article.querySelectorAll('.chapters li'), row => ({
      row,
      words: normalize([row.textContent, row.dataset.keywords].join(' '))
    }));
    return {
      article, details, items, wasOpen: details?.open,
      label: details?.querySelector('summary span'),
      words: normalize([article.querySelector('.about-report').textContent, article.dataset.keywords].join(' '))
    };
  });

  if (!records.length) return;

  const params = new URLSearchParams(location.search);
  let type = filters.some(el => el.dataset.filter === params.get('type')) ? params.get('type') : 'all';
  field.value = params.get('q') || '';
  let searching = false;

  function filter() {
    const phrase = normalize(field.value);
    const terms = phrase.split(' ').filter(Boolean);
    const totals = { all: 0, report: 0, excerpt: 0 };
    for (const record of records) {
      const {article, details, items, label, words} = record;
      const kind = article.dataset.kind;
      const exact = terms.length > 1 && items.some(item => item.words.includes(phrase));
      const missing = exact ? [phrase] : terms.filter(term => !words.includes(term));
      let matches = 0;
      for (const item of items) {
        item.row.hidden = !missing.every(term => item.words.includes(term));
        if (!item.row.hidden) matches++;
      }
      if (details) {
        if (!searching) record.wasOpen = details.open;
        const all = matches === items.length;
        label.textContent = en
          ? (all ? '(' + matches + ')' : matches + ' of ' + items.length + ' matched')
          : (all ? matches + ' 章' : '匹配 ' + matches + ' / ' + items.length + ' 章');
        details.open = missing.length ? matches > 0 : record.wasOpen;
      }
      const found = missing.length === 0 || matches > 0;
      if (found) {
        totals.all++;
        totals[kind]++;
      }
      article.hidden = !found || (type !== 'all' && type !== kind);
    }
    searching = terms.length > 0;
    for (const button of filters) {
      const kind = button.dataset.filter;
      button.setAttribute('aria-pressed', String(type === kind));
      button.querySelector('span').textContent = totals[kind];
    }
    empty.hidden = totals[type] !== 0;
    count.textContent = en ? totals[type] + (totals[type] === 1 ? ' result' : ' results') : '共 ' + totals[type] + ' 条';
    const query = new URLSearchParams();
    if (type !== 'all') query.set('type', type);
    if (searching) query.set('q', field.value);
    switcher.search = query.toString();
  }

  field.addEventListener('input', filter);
  for (const button of filters) button.addEventListener('click', () => {
    type = button.dataset.filter;
    filter();
  });
  empty.querySelector('button').addEventListener('click', () => {
    type = 'all';
    field.value = '';
    filter();
    field.focus();
  });
  window.addEventListener('pageshow', filter);
  document.getElementById('search-box').hidden = false;
  document.querySelector('.byline').hidden = false;
  types.hidden = false;
  filter();
})();
