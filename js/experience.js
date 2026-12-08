/* Pengalaman: item pertama terbuka agar isi langsung terbaca saat skimming */
(() => {
  const items = [...document.querySelectorAll('.xp-item[data-acc]')];
  if (!items.length) return;
  const rm = { get matches() { return !!(window.MOTION && window.MOTION.reduced()); } };
  document.documentElement.classList.add('xp-js');
  const setActive = target => items.forEach((li, i) => {
    const on = li === target;
    li.classList.toggle('is-active', on);
    li.querySelector('.xp-btn').setAttribute('aria-expanded', on);
  });
  items.forEach((li, i) => {
    const more = li.querySelector('.xp-more-in');
    more.id = 'xp-more-' + i;
    li.querySelector('.xp-btn').setAttribute('aria-controls', more.id);
    li.querySelector('.xp-btn').addEventListener('click', () => {
      const open = !li.classList.contains('is-active');
      setActive(open ? li : null);
      if (open) setTimeout(() => { const l = li.parentElement; if (l.scrollHeight > l.clientHeight) l.scrollTo({ top: Math.max(0, li.offsetTop - 12), behavior: rm.matches ? 'auto' : 'smooth' }); }, 420);
    });
  });
  setActive(items[0]);
  const list = document.getElementById('xp-exp');
  if (list) {
    const edge = () => list.classList.toggle('at-end', list.scrollTop + list.clientHeight >= list.scrollHeight - 4);
    const fit = () => {
      const its = [...list.children];
      if (its.length <= 3 || list.querySelector('.is-active')) return;
      list.classList.add('xp-scroll');
      list.style.maxHeight = 'none';
      list.style.maxHeight = (its[3].offsetTop + 18) + 'px';
      edge();
    };
    list.addEventListener('scroll', edge, { passive: true });
    addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
  }
})();
