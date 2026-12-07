'use strict';
(() => {
  const track = document.getElementById('project-grid');
  if (!track) return;
  const section = document.getElementById('portfolio');
  const previous = section.querySelector('.portfolio-prev');
  const next = section.querySelector('.portfolio-next');
  const view = document.getElementById('portfolio-view');
  const list = document.getElementById('all-events');
  const grid = list.querySelector('.all-events-grid');
  const filters = list.querySelector('.filter-row');
  const carouselFilters = section.querySelector('[aria-label="Filtrar trabalhos"]');
  view.addEventListener('click', () => {
    const entries = [...track.querySelectorAll('.project')].map(card => {
      const entry = card.cloneNode(true);
      entry.hidden = false;
      entry.querySelector('.project-open').addEventListener('click', () => card.querySelector('.project-open').click());
      return entry;
    });
    grid.replaceChildren(...entries);
    filters.replaceChildren(...[...carouselFilters.querySelectorAll('button')].map(original => {
      const button = original.cloneNode(true);
      const category = original.dataset.filter;
      button.removeAttribute('data-filter');
      const all = category === 'todos';
      button.classList.toggle('active', all);
      button.setAttribute('aria-pressed', String(all));
      button.addEventListener('click', () => {
        for (const option of filters.children) {
          option.classList.toggle('active', option === button);
          option.setAttribute('aria-pressed', String(option === button));
        }
        entries.forEach(entry => { entry.hidden = !all && entry.dataset.category !== category; });
      });
      return button;
    }));
    list.showModal();
    list.scrollTop = 0;
  });
  document.getElementById('add-project-reference').addEventListener('click', () => {
    if (list.open) list.close();
  }, {capture:true});
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = () => [...track.children].filter(card => card.matches('.project') && !card.hidden);
  const maximum = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const positions = () => {
    const origin = track.getBoundingClientRect().left;
    return cards().map(card => Math.min(maximum(), Math.max(0, card.getBoundingClientRect().left - origin + track.scrollLeft)));
  };
  function update() {
    const max = maximum();
    previous.hidden = next.hidden = max < 2;
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= max - 2;
  }
  function move(direction) {
    const points = positions();
    const current = track.scrollLeft;
    const target = direction > 0
      ? points.find(point => point > current + 2) ?? maximum()
      : points.reverse().find(point => point < current - 2) ?? 0;
    track.scrollTo({left:target, behavior:motion.matches ? 'instant' : 'smooth'});
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, {passive:true});
  track.addEventListener('keydown', event => {
    if (event.target !== track) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  function refresh() {
    const count = section.querySelector('[data-filter="todos"] span');
    if (count) count.textContent = String(track.querySelectorAll(".project").length).padStart(2, "0");
    track.scrollTo({left:0, behavior:'instant'});
    update();
  }
  section.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', refresh));
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
  else window.addEventListener('resize', update);
  if ('MutationObserver' in window) new MutationObserver(refresh).observe(track, {childList:true});
  refresh();
})();
