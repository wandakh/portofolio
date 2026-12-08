/* Navigasi pill melayang dengan indikator aktif dan scroll cue */
(() => {
  const nav = document.getElementById('pnav');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a')];
  const ind = nav.querySelector('.pnav-ind');
  const rm = { get matches() { return !!(window.MOTION && window.MOTION.reduced()); } };
  const blocks = links.map(a => document.getElementById(a.dataset.target));
  let cur = -1, ticking = false, forced = null, forceTimer = 0;
  const release = () => { forced = null; clearTimeout(forceTimer); };
  ['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, release, { passive: true }));

  const place = animate => {
    const a = links[cur];
    if (!a) return;
    if (!animate) ind.style.transition = 'none';
    ind.style.width = a.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + a.offsetLeft + 'px)';
    ind.classList.remove('blink'); void ind.offsetWidth; ind.classList.add('blink');
    if (!animate) { void ind.offsetWidth; ind.style.transition = ''; }
    if (nav.scrollWidth > nav.clientWidth + 1) {
      nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: rm.matches || !animate ? 'auto' : 'smooth' });
    }
  };
  const update = () => {
    ticking = false;
    const y = window.scrollY, vh = window.innerHeight, doc = document.documentElement.scrollHeight;
    const anchor = y + vh * 0.32;
    let idx = 0;
    blocks.forEach((b, i) => { if (b && (i === 0 || b.offsetTop <= anchor)) idx = i; });
    if (y + vh >= doc - 4) idx = blocks.length - 1;
    if (forced !== null) idx = forced;
    if (idx === cur) return;
    const first = cur < 0;
    cur = idx;
    links.forEach((a, i) => { if (i === idx) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const theme = (blocks[idx] && blocks[idx].dataset.theme) || 'dark';
    nav.classList.toggle('theme-light', theme === 'light');
    nav.classList.toggle('theme-db', theme === 'db');
    place(!first && !rm.matches);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { update(); place(false); });
  links.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); forced = i; clearTimeout(forceTimer); forceTimer = setTimeout(() => { forced = null; update(); }, 1300); update(); smoothTo('#' + a.dataset.target); }));
  new ResizeObserver(() => place(false)).observe(nav);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => place(false));
  update();
})();

(() => {
  document.querySelectorAll('.pnav a').forEach(a => a.addEventListener('click', () => { a.classList.remove('pop'); void a.offsetWidth; a.classList.add('pop'); }));
  const cue = document.querySelector('.scue');
  if (cue) { const f = () => cue.classList.toggle('gone', scrollY > 40); addEventListener('scroll', f, { passive: true }); f(); }
})();
