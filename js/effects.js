/* Efek visual: warna kontur mengikuti scroll + riak klik */

/* Kontur berubah warna mengikuti scroll (biru tua, biru muda, putih) + riak klik */
(() => {
  const stops = [[74, 120, 224], [74, 120, 224], [74, 120, 224]], root = document.documentElement;
  let tick = false;
  const paint = () => {
    tick = false;
    const max = Math.max(1, root.scrollHeight - innerHeight), p = Math.min(1, Math.max(0, scrollY / max)) * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(p)), t = p - i, a = stops[i], b = stops[i + 1];
    root.style.setProperty('--topo', 'rgb(' + a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(',') + ')');
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(paint) } }, { passive: true });
  addEventListener('resize', paint); paint();
  const rm = ({ matches: false });
  const SEL = '.btn, .hbtn, .cp, .ct-send, .pg-btn, .qg-chips button, .pg-tabs button, .chips button, .tabs button, .car-btn, .roles button, .proj-links .more';
  document.addEventListener('pointerdown', e => {
    if (rm.matches || e.button) return;
    const el = e.target.closest(SEL); if (!el || el.disabled) return;
    const cs = getComputedStyle(el);
    if (cs.position === 'static') el.style.position = 'relative';
    el.style.overflow = 'hidden';
    const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2, sp = document.createElement('span');
    sp.className = 'rpl'; sp.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
    el.appendChild(sp); sp.addEventListener('animationend', () => sp.remove());
  }, { passive: true });
})();
