/* Komentar pengunjung lewat Supabase (fallback ke localStorage jika konfigurasi kosong) */
(() => {
  const CFG = window.SITE_CONFIG.supabase;
  const form = document.getElementById('cm-form');
  if (!form) return;
  const list = document.getElementById('cm-list'), count = document.getElementById('cm-count');
  const note = document.getElementById('cm-note'), err = document.getElementById('cm-err');
  const remote = !!(CFG.url && CFG.key), LS = 'wk-comments';
  const AV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18.2c1.2-2 3.1-3 5.5-3s4.3 1 5.5 3"/></svg>';
  const hdr = { apikey: CFG.key };
  if (!remote) note.textContent = 'Komentar disimpan di perangkat ini.';

  const ago = iso => {
    const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
    if (s < 60) return 'baru saja';
    if (s < 3600) return Math.floor(s / 60) + ' menit lalu';
    if (s < 86400) return Math.floor(s / 3600) + ' jam lalu';
    if (s < 2592000) return Math.floor(s / 86400) + ' hari lalu';
    return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  const load = async () => {
    if (remote) {
      const r = await fetch(CFG.url + '/rest/v1/' + CFG.table + '?select=nama,isi,created_at&order=created_at.desc&limit=50', { headers: hdr });
      if (!r.ok) throw new Error('load');
      return r.json();
    }
    try { return JSON.parse(localStorage.getItem(LS) || '[]'); } catch (e) { return []; }
  };
  const save = async c => {
    if (remote) {
      const r = await fetch(CFG.url + '/rest/v1/' + CFG.table, { method: 'POST', headers: { ...hdr, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(c) });
      if (!r.ok) throw new Error('save');
      return;
    }
    const all = await load();
    all.unshift({ ...c, created_at: new Date().toISOString() });
    try { localStorage.setItem(LS, JSON.stringify(all.slice(0, 50))); } catch (e) { throw new Error('save'); }
  };
  const render = items => {
    list.replaceChildren();
    count.textContent = '(' + items.length + ')';
    if (!items.length) {
      const li = document.createElement('li'); li.className = 'cm-empty'; li.textContent = 'Belum ada komentar. Tulis yang pertama.';
      list.append(li); return;
    }
    items.forEach(c => {
      const li = document.createElement('li'); li.className = 'cm-item';
      const av = document.createElement('span'); av.className = 'cm-av'; av.innerHTML = AV;
      const body = document.createElement('div'); body.className = 'cm-body';
      const top = document.createElement('div'); top.className = 'cm-top';
      const b = document.createElement('b'); b.textContent = c.nama;
      const t = document.createElement('time'); t.dateTime = c.created_at; t.textContent = ago(c.created_at);
      const p = document.createElement('p'); p.textContent = c.isi;
      top.append(b, t); body.append(top, p); li.append(av, body); list.append(li);
    });
  };
  const showState = msg => {
    list.replaceChildren();
    const li = document.createElement('li');
    li.className = 'cm-empty';
    li.textContent = msg;
    list.append(li);
  };
  const refresh = () => {
    showState('Memuat komentar...');
    return load().then(render).catch(() => {
      showState('Komentar belum bisa dimuat. Coba muat ulang halaman.');
    });
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const nama = form.elements.nama.value.trim(), isi = form.elements.isi.value.trim();
    const msg = !nama ? 'Tulis namamu dulu.' : isi.length < 3 ? 'Komentar minimal 3 karakter.' : '';
    err.textContent = msg; err.hidden = !msg;
    if (msg) return;
    const btn = form.querySelector('.ct-send'); btn.disabled = true;
    try { await save({ nama, isi }); form.elements.isi.value = ''; await refresh(); }
    catch (x) { err.textContent = 'Komentar belum terkirim. Coba lagi sebentar.'; err.hidden = false; }
    btn.disabled = false;
  });
  refresh();
})();
