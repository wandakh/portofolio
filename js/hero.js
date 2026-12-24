/* Hero: pilihan mode (web / database / UI-UX), smooth scroll, parallax */

const Q = { web: "<i>&lt;</i>h1<i>&gt;</i> Wanda Khoirunnisa <i>&lt;/</i>h1<i>&gt;</i> <b>/* siap magang */</b>", db: "<i>SELECT</i> * <i>FROM</i> wanda <i>WHERE</i> status = <b>'siap magang'</b>;", ux: "User flow: <i>Landing</i> → <i>Proyek</i> → <i>Pengalaman</i> → <b>Hubungi saya</b>" };
const setM = m => { if (!Q[m]) return; document.body.dataset.m = m; document.querySelector('.q').innerHTML = Q[m]; document.querySelectorAll('.sw button').forEach(y => y.setAttribute('aria-pressed', y.dataset.m === m)) }; document.querySelectorAll('.sw button').forEach(x => x.addEventListener('click', () => { setM(x.dataset.m); location.hash = x.dataset.m }));
/* Animasi aktif secara default (owner override R-37); pengunjung dapat mematikannya lewat tombol sub-footer */
const MOTION = window.MOTION = {
  reduced: () => document.documentElement.classList.contains('reduce-motion'),
  set(reduce) {
    document.documentElement.classList.toggle('reduce-motion', reduce);
    try { localStorage.setItem('wk-motion', reduce ? 'reduce' : 'full'); } catch (e) {}
    const btn = document.getElementById('motion-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', reduce);
      btn.textContent = reduce ? 'Animasi: Minimal' : 'Animasi: Aktif';
    }
    dispatchEvent(new Event('motionchange'));
  }
};
try {
  if (localStorage.getItem('wk-motion') === 'reduce') document.documentElement.classList.add('reduce-motion');
} catch (e) {}
const rmPref = { get matches() { return MOTION.reduced(); } };
(() => {
  const btn = document.getElementById('motion-toggle');
  if (!btn) return;
  const syncBtn = () => {
    const r = MOTION.reduced();
    btn.setAttribute('aria-pressed', r);
    btn.textContent = r ? 'Animasi: Minimal' : 'Animasi: Aktif';
  };
  btn.addEventListener('click', () => MOTION.set(!MOTION.reduced()));
  syncBtn();
})();
let glideId = 0;
const smoothTo = target => {
  const el = document.querySelector(target); if (!el) return;
  const de = document.documentElement, id = ++glideId;
  const pad = parseFloat(getComputedStyle(de).scrollPaddingTop) || 0;
  const y0 = scrollY, y1 = Math.max(0, Math.min(el.getBoundingClientRect().top + y0 - pad, de.scrollHeight - innerHeight));
  const revealAll = () => el.querySelectorAll('.rv:not(.in)').forEach(n => n.classList.add('in'));
  if (rmPref.matches || y1 === y0) { scrollTo(0, y1); revealAll(); return }
  const rvs = [...el.querySelectorAll('.rv')];
  rvs.forEach(n => n.classList.remove('in'));
  let revealed = false;
  const dist = y1 - y0, dur = Math.min(1100, 520 + Math.abs(dist) * .16), t0 = performance.now();
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const stop = () => { glideId++; revealAll(); };
  ['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, stop, { once: true, passive: true }));
  de.style.scrollBehavior = 'auto';
  const step = now => {
    if (id !== glideId) { de.style.scrollBehavior = ''; return }
    const t = Math.min(1, (now - t0) / dur);
    scrollTo(0, y0 + dist * ease(t));
    if (!revealed && t >= 0.72) { revealed = true; revealAll(); }
    if (t < 1) requestAnimationFrame(step); else { de.style.scrollBehavior = ''; revealAll(); }
  };
  requestAnimationFrame(step);
};
document.querySelectorAll('a[href^="#"]:not(.pnav a):not(.skip)').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href && href.length > 1 && document.querySelector(href)) {
      e.preventDefault();
      smoothTo(href);
    }
  });
});
document.body.dataset.m = 'mix'; document.querySelector('.q').innerHTML = Q.db;
(() => {
  const tg = { 'Pigura Matahari': 'web db ux', 'Visual Data': 'web db', 'Catering Database': 'db', 'Nugasin': 'ux' }; document.querySelectorAll('.proj').forEach(p => p.dataset.t = tg[p.querySelector('h3').textContent] || '');
  document.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); document.querySelectorAll('.proj').forEach(p => { p.hidden = b.dataset.f != 'all' && !p.dataset.t.split(' ').includes(b.dataset.f) }) }));
  document.querySelectorAll('.tl>li').forEach((li, i) => { li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-expanded', i == 0); if (i == 0) li.classList.add('open'); const t = () => li.setAttribute('aria-expanded', li.classList.toggle('open')); li.addEventListener('click', t); li.addEventListener('keydown', e => { if (e.key == 'Enter' || e.key == ' ') { e.preventDefault(); t() } }) });
  const ph = document.querySelector('.ab-photo'), pi = ph && ph.querySelector('img'); if (ph && pi && matchMedia('(hover:hover)').matches) { ph.addEventListener('mousemove', e => { const r = ph.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; pi.style.transform = 'perspective(700px) rotateY(' + x * 12 + 'deg) rotateX(' + -y * 12 + 'deg)' }); ph.addEventListener('mouseleave', () => { pi.style.transform = '' }) }
})();
const cp = document.querySelector('.cp'); cp.addEventListener('click', async () => { try { await navigator.clipboard.writeText('wandakh172@gmail.com'); cp.textContent = 'Tersalin ✓'; cp.classList.remove('pop'); void cp.offsetWidth; cp.classList.add('pop') } catch (e) { cp.textContent = 'Gagal, salin manual ya' } setTimeout(() => { cp.textContent = 'Salin email' }, 2200) });

/* Playground: tab, misi query, ERD yang bisa diseret, user flow */
(() => {
  const root = document.getElementById('playground'); if (!root) return;
  const rm = rmPref;
  const tabs = [...root.querySelectorAll('.pg-tabs [role=tab]')];
  const panels = { query: document.getElementById('pg-query'), erd: document.getElementById('pg-erd'), flow: document.getElementById('pg-flow') };
  let cur = 'query';
  const show = (k, focus) => {
    cur = k;
    tabs.forEach(t => { const on = t.dataset.pg === k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus() });
    Object.entries(panels).forEach(([n, p]) => { p.hidden = n !== k });
    if (k === 'flow') { place(); sync() } else sync();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.dataset.pg));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (e.key === 'Home') { e.preventDefault(); show(tabs[0].dataset.pg, true) }
      else if (e.key === 'End') { e.preventDefault(); show(tabs[tabs.length - 1].dataset.pg, true) }
      else if (d) { e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length].dataset.pg, true) }
    });
  });

  // Query playground
  const SCHEMA = { wanda: ['id', 'nama', 'kampus', 'status'], pengalaman: ['id', 'wanda_id', 'posisi', 'tempat', 'periode'], proyek: ['id', 'wanda_id', 'nama', 'peran', 'tools'], sertifikat: ['id', 'wanda_id', 'judul'], keahlian: ['id', 'wanda_id', 'kategori', 'skill'] };
  const MISI = [
    { t: 'Tampilkan semua nama proyek.', ans: ['nama', 'proyek'], slots: [['Kolom', ['tools', 'nama', 'tempat']], ['Tabel', ['pengalaman', 'proyek', 'keahlian']]], res: [['nama'], [['Pigura Matahari'], ['Visual Data'], ['Catering Database'], ['Nugasin']]] },
    { t: 'Tampilkan tempat dari semua pengalaman.', ans: ['tempat', 'pengalaman'], slots: [['Kolom', ['posisi', 'kategori', 'tempat']], ['Tabel', ['proyek', 'pengalaman', 'wanda']]], res: [['tempat'], [['Telkom University Purwokerto'], ['Telkom University Purwokerto'], ['PT Kinarya Selaras Solusi'], ['IDN IT Camp']]] },
    { t: 'Tampilkan semua kategori keahlian.', ans: ['kategori', 'keahlian'], slots: [['Kolom', ['skill', 'judul', 'kategori']], ['Tabel', ['sertifikat', 'keahlian', 'proyek']]], res: [['kategori'], [['Programming Languages'], ['Web Development'], ['Database and Backend'], ['UI/UX Design'], ['Development and Design Tools']]] },
    { t: 'Tampilkan tools dari proyek Visual Data saja.', ans: ['tools', 'proyek', "WHERE nama = 'Visual Data'"], slots: [['Kolom', ['peran', 'tools', 'nama']], ['Tabel', ['proyek', 'wanda']], ['Filter', ["WHERE nama = 'Nugasin'", '', "WHERE nama = 'Visual Data'"]]], res: [['tools'], [['Laravel, PHP, MySQL, Bootstrap, Chart.js']]] }
  ];
  const el = id => document.getElementById(id);
  const mEl = el('qg-mission'), cEl = el('qg-code'), oEl = el('qg-opts'), pEl = el('qg-prog'), outEl = el('qg-out'), runB = el('qg-run'), nextB = el('qg-next');
  let mi = 0, pick = [], solved = false;
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const val = i => pick[i] === undefined ? '<span class="e">___</span>' : pick[i] === '' ? '' : '<span class="s">' + esc(pick[i]) + '</span>';
  const renderCode = () => {
    const n = MISI[mi].slots.length;
    cEl.innerHTML = '<span class="k">SELECT</span> ' + val(0) + ' <span class="k">FROM</span> ' + val(1) + (n > 2 ? (pick[2] === '' ? '' : ' ' + val(2)) : '') + ';';
  };
  const load = () => {
    const m = MISI[mi]; pick = []; solved = false;
    mEl.textContent = 'Misi: ' + m.t; pEl.textContent = 'Misi ' + (mi + 1) + ' dari ' + MISI.length;
    oEl.textContent = ''; outEl.textContent = ''; nextB.hidden = true; runB.hidden = false; runB.textContent = 'Jalankan';
    m.slots.forEach(([label, opts], si) => {
      const fs = document.createElement('fieldset'); fs.className = 'qg-grp';
      const lg = document.createElement('legend'); lg.textContent = label; fs.appendChild(lg);
      const ch = document.createElement('div'); ch.className = 'qg-chips';
      opts.forEach(o => {
        const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.textContent = o === '' ? '(tanpa filter)' : o;
        b.addEventListener('click', () => { if (solved) return; pick[si] = o; [...ch.children].forEach(x => x.setAttribute('aria-pressed', x === b)); renderCode() });
        ch.appendChild(b);
      });
      fs.appendChild(ch); oEl.appendChild(fs);
    });
    renderCode();
  };
  const say = (cls, txt) => { outEl.textContent = ''; const p = document.createElement('p'); p.className = 'qg-msg ' + cls; p.textContent = txt; outEl.appendChild(p); return p };
  runB.addEventListener('click', () => {
    const m = MISI[mi];
    if (solved) return;
    if (m.slots.some((_, i) => pick[i] === undefined)) { say('bad', 'Pilih satu potongan di setiap baris dulu.'); return }
    const [col, tbl] = pick;
    if (!SCHEMA[tbl].includes(col)) { say('bad', "ERROR: kolom '" + col + "' tidak ada di tabel " + tbl + '.'); return }
    if (pick.join('|') !== m.ans.join('|')) { say('bad', 'Query-nya jalan, tapi hasilnya bukan yang diminta misi. Coba potongan lain.'); return }
    solved = true;
    const [cols, rows] = m.res;
    const p = say('ok', 'Benar. ' + rows.length + ' baris.');
    const w = document.createElement('div'); w.className = 'qg-tbl-wrap';
    const t = document.createElement('table'); t.className = 'qg-tbl';
    const hr = t.createTHead().insertRow(); cols.forEach(c => { const th = document.createElement('th'); th.scope = 'col'; th.textContent = c; hr.appendChild(th) });
    const tb = t.createTBody(); rows.forEach(r => { const tr = tb.insertRow(); r.forEach(v => { tr.insertCell().textContent = v }) });
    w.appendChild(t); outEl.appendChild(w);
    if (mi < MISI.length - 1) { nextB.hidden = false; nextB.textContent = 'Misi berikutnya' }
    else { p.textContent = 'Semua misi selesai. ' + rows.length + ' baris.'; nextB.hidden = false; nextB.textContent = 'Main lagi' }
    runB.hidden = true;
  });
  nextB.addEventListener('click', () => { mi = mi < MISI.length - 1 ? mi + 1 : 0; load(); mEl.scrollIntoView({ block: 'nearest', behavior: rm.matches ? 'auto' : 'smooth' }) });
  load();

  // ERD playground
  const NS = 'http://www.w3.org/2000/svg', W = 200, HH = 30, RH = 26, VW = 900, VH = 400;
  const TB = [['wanda', 350, 120, ['id PK', 'nama', 'kampus', 'status']], ['pengalaman', 20, 10, ['id PK', 'wanda_id FK', 'posisi', 'tempat', 'periode']], ['proyek', 20, 210, ['id PK', 'wanda_id FK', 'nama', 'peran', 'tools']], ['sertifikat', 680, 10, ['id PK', 'wanda_id FK', 'judul']], ['keahlian', 680, 210, ['id PK', 'wanda_id FK', 'kategori', 'skill']]];
  const svg = el('er-svg'), rows = {}, pos = {}, home = {};
  TB.forEach(([n, x, y, r]) => { rows[n] = r; pos[n] = [x, y]; home[n] = [x, y] });
  const mk = (tag, at, par) => { const e = document.createElementNS(NS, tag); Object.entries(at || {}).forEach(([k, v]) => e.setAttribute(k, v)); if (par) par.appendChild(e); return e };
  const lines = mk('g', {}, svg), gs = {}, rel = [];
  ['pengalaman', 'proyek', 'sertifikat', 'keahlian'].forEach(c => {
    rel.push({ c, p: mk('path', { class: 'er-line' }, lines), a: mk('text', { class: 'er-card', 'text-anchor': 'middle' }, lines), b: mk('text', { class: 'er-card', 'text-anchor': 'middle' }, lines) });
    rel[rel.length - 1].a.textContent = '1'; rel[rel.length - 1].b.textContent = 'N';
  });
  const H = n => HH + rows[n].length * RH;
  TB.forEach(([n]) => {
    const g = mk('g', { class: 'er-t', tabindex: 0, role: 'group', 'aria-label': 'Tabel ' + n + '. Gunakan tombol panah untuk memindahkan.' }, svg); gs[n] = g;
    mk('rect', { class: 'er-box', width: W, height: H(n), fill: 'var(--bg)', stroke: 'var(--line)', 'stroke-width': 2 }, g);
    mk('rect', { width: W, height: HH, fill: 'var(--pk)' }, g);
    const hd = mk('text', { x: 12, y: 20, fill: 'var(--on-ac)', 'font-weight': 700, 'font-size': 15 }, g); hd.textContent = n;
    rows[n].forEach((t, i) => {
      const k = / (PK|FK)$/.test(t), x = mk('text', { x: 12, y: HH + 19 + i * RH, fill: 'var(--tx)', 'font-size': 14 }, g); x.textContent = t.replace(/ (PK|FK)$/, '');
      if (k) { const kk = mk('text', { x: W - 12, y: HH + 19 + i * RH, 'text-anchor': 'end', fill: 'var(--vi)', 'font-size': 12, 'font-weight': 700 }, g); kk.textContent = t.slice(-2) }
    });
  });
  const box = n => ({ x: pos[n][0], y: pos[n][1], w: W, h: H(n) });
  const draw = () => {
    TB.forEach(([n]) => gs[n].setAttribute('transform', 'translate(' + pos[n][0] + ' ' + pos[n][1] + ')'));
    rel.forEach(r => {
      const A = box('wanda'), B = box(r.c), ax = A.x + A.w / 2, ay = A.y + A.h / 2, bx = B.x + B.w / 2, by = B.y + B.h / 2, dx = bx - ax, dy = by - ay;
      let x1, y1, x2, y2, d, s;
      if (Math.abs(dx) >= (A.w + B.w) / 2 - 10) {
        s = dx > 0 ? 1 : -1; x1 = A.x + (s > 0 ? A.w : 0); y1 = ay; x2 = B.x + (s > 0 ? 0 : B.w); y2 = by; const m = (x1 + x2) / 2;
        d = 'M' + x1 + ' ' + y1 + 'C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2;
        r.a.setAttribute('x', x1 + s * 14); r.a.setAttribute('y', y1 - 8); r.b.setAttribute('x', x2 - s * 14); r.b.setAttribute('y', y2 - 8);
      } else {
        s = dy > 0 ? 1 : -1; x1 = ax; y1 = A.y + (s > 0 ? A.h : 0); x2 = bx; y2 = B.y + (s > 0 ? 0 : B.h); const m = (y1 + y2) / 2;
        d = 'M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + m + ' ' + x2 + ' ' + m + ' ' + x2 + ' ' + y2;
        r.a.setAttribute('x', x1 + 14); r.a.setAttribute('y', y1 + s * 18); r.b.setAttribute('x', x2 + 14); r.b.setAttribute('y', y2 - s * 10);
      }
      r.p.setAttribute('d', d);
    });
  };
  const clamp = (n, x, y) => { pos[n] = [Math.max(0, Math.min(VW - W, x)), Math.max(0, Math.min(VH - H(n), y))] };
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const syncHint = () => { svg.classList.toggle('er-drag', fine.matches); el('er-hint').textContent = fine.matches ? 'Isi portofolio ini kalau dibuat jadi diagram ERD. Seret tabelnya, garis relasi ikut bergerak.' : 'Isi portofolio ini kalau dibuat jadi diagram ERD. Di layar sentuh diagramnya tampil statis; geser ke samping kalau terpotong.' };
  syncHint(); fine.addEventListener && fine.addEventListener('change', syncHint);
  const toSvg = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()) };
  TB.forEach(([n]) => {
    const g = gs[n]; let off = null;
    g.addEventListener('pointerdown', e => { if (!fine.matches || e.button) return; const p = toSvg(e); off = [p.x - pos[n][0], p.y - pos[n][1]]; g.setPointerCapture(e.pointerId); g.classList.add('on'); svg.appendChild(g) });
    g.addEventListener('pointermove', e => { if (!off) return; const p = toSvg(e); clamp(n, p.x - off[0], p.y - off[1]); draw() });
    const end = () => { off = null; g.classList.remove('on') };
    g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
    g.addEventListener('keydown', e => {
      const k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (!k) return;
      e.preventDefault(); clamp(n, pos[n][0] + k[0], pos[n][1] + k[1]); draw();
    });
  });
  el('er-reset').addEventListener('click', () => { TB.forEach(([n]) => { pos[n] = home[n].slice() }); draw() });
  draw();

  // User flow playground
  const trk = el('fl-track'), steps = [...trk.querySelectorAll('.fl-s')], arrs = [...trk.querySelectorAll('.fl-arr')], curEl = el('fl-cur'), capEl = el('fl-cap'), playB = el('fl-play');
  const CAP = ['<b>1. Landing.</b> Pengunjung tiba di halaman awal dan membaca siapa Wanda.', '<b>2. Proyek.</b> Dari tombol di halaman awal, pengunjung melihat kartu proyek dan tautan GitHub atau Figma.', '<b>3. Kontak.</b> Kalau cocok, pengunjung menyalin email atau menghubungi Wanda.'];
  let step = 0, paused = rm.matches, timer = null, inView = false;
  const place = () => {
    const li = steps[step];
    curEl.style.transform = 'translate(' + Math.round(li.offsetLeft + li.offsetWidth * .6) + 'px,' + Math.round(li.offsetTop + li.offsetHeight * .66) + 'px)';
  };
  const go = i => {
    step = i; steps.forEach((s, k) => s.classList.toggle('on', k === i)); arrs.forEach((a, k) => a.classList.toggle('done', k < i));
    capEl.innerHTML = CAP[i]; place();
  };
  const sync = () => {
    clearInterval(timer); timer = null;
    const run = !paused && inView && cur === 'flow' && !document.hidden;
    if (run) timer = setInterval(() => go((step + 1) % steps.length), 2400);
    playB.textContent = paused ? 'Putar' : 'Jeda'; playB.setAttribute('aria-pressed', paused);
    capEl.setAttribute('aria-live', paused ? 'polite' : 'off');
  };
  steps.forEach((s, i) => s.querySelector('button').addEventListener('click', () => { paused = true; go(i); sync() }));
  playB.addEventListener('click', () => { paused = !paused; sync() });
  document.addEventListener('visibilitychange', sync);
  addEventListener('resize', () => { if (cur === 'flow') place() });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { inView = es[0].isIntersecting; sync() }, { threshold: .25 }).observe(root); else inView = true;
  go(0); sync();
})();

const d = document.getElementById('dlg'), b = document.getElementById('big');
let lbOpener = null;
window.openImageLightbox = (src, alt, opener) => {
  if (!d || !b) return;
  lbOpener = opener || document.activeElement;
  b.src = src;
  b.alt = alt || '';
  d.setAttribute('aria-label', alt ? 'Pratinjau ' + alt : 'Pratinjau gambar');
  d.showModal();
};
document.querySelectorAll('.certs button').forEach(x => x.addEventListener('click', () => {
  const i = x.querySelector('img');
  window.openImageLightbox(x.dataset.full || i.src, i.alt, x);
}));
d.addEventListener('click', e => { if (e.target === d || e.target.classList.contains('x')) d.close(); });
d.addEventListener('close', () => { if (lbOpener && typeof lbOpener.focus === 'function') { lbOpener.focus(); lbOpener = null; } });

(() => {
  const rvNodes = [...document.querySelectorAll('section h2,footer h2,.proj,.tl>li,#keahlian dl div,.certs button,.cert-t,.cg,.qp,.art,.about>*,.ab-highlights li,.xp-h,.xp-item,.ab-facts,.ct-card,.ct-row')];
  let io = null;
  const setupReveal = () => {
    if (rmPref.matches || !('IntersectionObserver' in window)) {
      document.documentElement.classList.remove('js');
      if (io) { io.disconnect(); io = null; }
      rvNodes.forEach(el => el.classList.add('in'));
      return;
    }
    document.documentElement.classList.add('js');
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    rvNodes.forEach(el => {
      if (el.matches('.xp-item,.about>*,.ct-card,.ab-highlights li,.ct-row')) el.style.setProperty('--d', ([...el.parentElement.children].indexOf(el) * .08) + 's');
      el.classList.add('rv');
      if (!el.classList.contains('in')) io.observe(el);
    });
  };
  setupReveal();
  addEventListener('motionchange', () => {
    setupReveal();
    if (rmPref.matches) {
      if (gridBg) gridBg.style.maskPosition = gridBg.style.webkitMaskPosition = '';
      heroItems.forEach(el => { el.style.transform = ''; });
      secHeadings.forEach(h => { h.style.transform = ''; });
      projCards.forEach(c => { const img = c.querySelector('.shot img'); if (img) img.style.transform = ''; });
    }
    updateScroll();
  });

  const dotNav = document.getElementById('dot-nav');
  const dotRailFill = document.getElementById('dot-rail-fill');
  const dotBtns = [...document.querySelectorAll('.dot-btn')];
  const blocks = [...document.querySelectorAll('#intro,section[id],footer[id]')];
  const heroItems = [...document.querySelectorAll('[data-s]')];
  const orbs = [...document.querySelectorAll('[data-orb]')];
  const gridBg = document.querySelector('.gridbg');
  const secHeadings = [...document.querySelectorAll('section h2, footer h2')];
  const projCards = [...document.querySelectorAll('.proj')];
  const tlList = document.getElementById('tl-list');
  const tlBeamFill = document.getElementById('tl-beam-fill');
  const tlItems = [...document.querySelectorAll('#tl-list>li')];

  dotBtns.forEach(btn => {
    btn.addEventListener('click', () => smoothTo('#' + btn.dataset.target));
  });

  let lastActiveId = 'intro';
  let peekTimer = null;
  let ticking = false;

  const updateScroll = () => {
    ticking = false;
    const y = window.scrollY || window.pageYOffset;
    const vh = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const anchorY = y + vh * 0.32;

    let activeBlock = blocks[0];
    let activeIdx = 0;
    let activeProg = 0;

    // 1. Update Right-Side Dot Rail & Per-Dot Scroll Progress
    blocks.forEach((sec, idx) => {
      const start = idx === 0 ? 0 : sec.offsetTop;
      const nextSec = blocks[idx + 1];
      const end = nextSec ? nextSec.offsetTop : docHeight;
      const span = Math.max(1, end - start);
      let prog = (anchorY - start) / span;
      if (y + vh >= docHeight - 4) prog = 1;
      prog = Math.min(1, Math.max(0, prog));

      const btn = dotBtns[idx];
      if (btn) {
        const fill = btn.querySelector('.dot-pip-fill');
        const tip = btn.querySelector('.dot-tip');
        const pct = Math.round(prog * 100);
        const name = btn.dataset.name || sec.id;
        const isCurrent = anchorY >= start && (anchorY < end || idx === blocks.length - 1);
        const isDone = prog >= 0.99 && !isCurrent;

        btn.classList.toggle('is-active', isCurrent);
        btn.classList.toggle('is-done', isDone);
        btn.setAttribute('aria-label', `${name} (${pct}%)`);
        if (isCurrent) btn.setAttribute('aria-current', 'true');
        else btn.removeAttribute('aria-current');

        if (fill) fill.style.transform = `scaleY(${(isDone ? 1 : prog).toFixed(4)})`;
        if (tip) tip.textContent = `${name} · ${pct}%`;

        if (isCurrent) {
          activeBlock = sec;
          activeIdx = idx;
          activeProg = prog;
        }
      }
    });

    // Smooth vertical rail line connecting dots from 0 -> 1 across sections
    if (dotRailFill && blocks.length > 1) {
      const railRatio = Math.min(1, Math.max(0, (activeIdx + activeProg) / (blocks.length - 1)));
      dotRailFill.style.transform = `scaleY(${railRatio.toFixed(4)})`;
    }

    if (activeBlock && dotNav) {
      const theme = activeBlock.dataset.theme || 'dark';
      dotNav.classList.toggle('theme-light', theme === 'light');
      dotNav.classList.toggle('theme-db', theme === 'db');

      if (lastActiveId !== activeBlock.id) {
        lastActiveId = activeBlock.id;
        dotNav.classList.add('is-peeking');
        clearTimeout(peekTimer);
        peekTimer = setTimeout(() => dotNav.classList.remove('is-peeking'), 1100);
      }
    }

    // 2. Scroll-Driven Timeline Progress Beam (#pengalaman)
    if (tlList && tlBeamFill) {
      const tlRect = tlList.getBoundingClientRect();
      const triggerLine = vh * 0.62;
      const tlProg = Math.min(1, Math.max(0, (triggerLine - tlRect.top) / Math.max(1, tlRect.height)));
      tlBeamFill.style.transform = `scaleY(${tlProg.toFixed(4)})`;
      tlItems.forEach(li => {
        const liTop = li.getBoundingClientRect().top;
        li.classList.toggle('is-reached', liTop <= triggerLine);
      });
    }

    // 3. Per-Project Card Scroll Progress & Parallax Depth
    projCards.forEach(card => {
      if (card.hidden) return;
      const rect = card.getBoundingClientRect();
      const cardProg = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.45)));
      const pFill = card.querySelector('.proj-progress-fill');
      const pPct = card.querySelector('.proj-progress-pct');
      if (pFill) pFill.style.transform = `scaleX(${cardProg.toFixed(4)})`;
      if (pPct) pPct.textContent = `${Math.round(cardProg * 100)}%`;

      if (!rmPref.matches) {
        const img = card.querySelector('.shot img');
        if (img && rect.bottom > -80 && rect.top < vh + 80) {
          const isMobile = window.innerWidth <= 820;
          const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const shift = centerOffset * (isMobile ? -14 : -28);
          img.style.transform = `translate3d(0,${shift.toFixed(1)}px,0) scale(1.07)`;
        }
      }
    });

    // Multi-layer parallax for contour grid, hero tokens, and section headings
    if (!rmPref.matches) {
      const isMobile = window.innerWidth <= 820;
      const mobileScale = isMobile ? 0.52 : 1;

      if (gridBg) {
        const gridY = -(y * 0.26 * mobileScale);
        const gridX = -(y * 0.06 * mobileScale);
        gridBg.style.maskPosition = gridBg.style.webkitMaskPosition = `${gridX.toFixed(1)}px ${gridY.toFixed(1)}px`;
      }

      orbs.forEach(orb => {
        const speed = parseFloat(orb.dataset.orb) || 0;
        orb.style.transform = `translate3d(0,${(y * speed * mobileScale).toFixed(1)}px,0)`;
      });

      if (y < vh * 1.9) {
        heroItems.forEach(el => {
          const speed = parseFloat(el.dataset.s) || 0;
          const offset = y * speed * mobileScale;
          el.style.transform = `translate3d(0,${offset.toFixed(1)}px,0)`;
        });
      }

      secHeadings.forEach(h => {
        const rect = h.getBoundingClientRect();
        if (rect.bottom > -100 && rect.top < vh + 100) {
          const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const shift = centerOffset * (isMobile ? -12 : -24);
          h.style.transform = `translate3d(0,${shift.toFixed(1)}px,0)`;
        }
      });
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScroll();
})();
