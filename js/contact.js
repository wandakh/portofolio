/* Form kontak (Web3Forms, dikirim dari browser) */

(() => {
  const ACCESS_KEY = window.SITE_CONFIG.web3formsKey; // lihat js/config.js
  const form = document.getElementById('ct-form');
  if (!form) return;
  const status = document.getElementById('ct-status');
  const btn = form.querySelector('.ct-send');
  const rules = {
    nama: v => v.trim() ? '' : 'Tulis namamu dulu.',
    email: v => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Tulis alamat email yang valid, misalnya nama@email.com.',
    pesan: v => v.trim().length >= 10 ? '' : 'Pesan minimal 10 karakter.'
  };
  const check = name => {
    const el = form.elements[name], msg = rules[name](el.value), err = document.getElementById('ct-' + name + '-e');
    err.textContent = msg; err.hidden = !msg; el.setAttribute('aria-invalid', !!msg);
    return !msg;
  };
  Object.keys(rules).forEach(n => form.elements[n].addEventListener('blur', () => { if (form.elements[n].value) check(n); }));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = Object.keys(rules).filter(n => !check(n));
    if (bad.length) { form.elements[bad[0]].focus(); status.textContent = ''; return; }

    const nama = form.elements.nama.value.trim();
    const email = form.elements.email.value.trim();
    const pesan = form.elements.pesan.value.trim();

    btn.disabled = true;
    btn.textContent = 'Mengirim...';
    status.textContent = '';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: 'Pesan baru dari ' + nama + ' (Portofolio)',
          from_name: nama,
          email: email,
          message: pesan
        })
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        status.textContent = 'Pesan berhasil terkirim! Terima kasih sudah menghubungi.';
      } else {
        throw new Error(data.message);
      }
    } catch (err) {
      status.textContent = 'Pesan gagal terkirim. Coba lagi atau salin email di kartu sebelah.';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Kirim pesan';
    }
  });
})();
