/* Form kontak (Web3Forms + validasi hCaptcha, dikirim dari browser) */

(() => {
  const ACCESS_KEY = window.SITE_CONFIG.web3formsKey; // lihat js/config.js
  const form = document.getElementById('ct-form');
  if (!form) return;
  const status = document.getElementById('ct-status');
  const captchaErr = document.getElementById('ct-captcha-e');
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
  const getCaptchaState = () => {
    const field = form.querySelector('textarea[name="h-captcha-response"], input[name="h-captcha-response"]');
    const widgetLoaded = !!(field || form.querySelector('.h-captcha iframe'));
    let token = field ? field.value.trim() : '';
    if (!token && window.hcaptcha && typeof window.hcaptcha.getResponse === 'function') {
      try { token = String(window.hcaptcha.getResponse() || '').trim(); } catch (e) {}
    }
    return { widgetLoaded, token };
  };
  const setCaptchaError = msg => {
    if (!captchaErr) return;
    captchaErr.textContent = msg;
    captchaErr.hidden = !msg;
  };
  Object.keys(rules).forEach(n => form.elements[n].addEventListener('blur', () => { if (form.elements[n].value) check(n); }));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = Object.keys(rules).filter(n => !check(n));
    if (bad.length) { form.elements[bad[0]].focus(); status.textContent = ''; return; }

    const { widgetLoaded, token } = getCaptchaState();
    if (widgetLoaded && !token) {
      setCaptchaError('Centang verifikasi keamanan dulu sebelum mengirim.');
      status.textContent = '';
      return;
    }
    setCaptchaError('');

    const nama = form.elements.nama.value.trim();
    const email = form.elements.email.value.trim();
    const pesan = form.elements.pesan.value.trim();

    btn.disabled = true;
    btn.textContent = 'Mengirim...';
    status.textContent = '';

    try {
      const payload = {
        access_key: ACCESS_KEY,
        subject: 'Pesan baru dari ' + nama + ' (Portofolio)',
        from_name: nama,
        email: email,
        message: pesan
      };
      if (token) payload['h-captcha-response'] = token;

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        if (window.hcaptcha && typeof window.hcaptcha.reset === 'function') {
          try { window.hcaptcha.reset(); } catch (errReset) {}
        }
        status.textContent = 'Pesan berhasil terkirim. Terima kasih sudah menghubungi.';
      } else {
        throw new Error(data.message || 'Gagal mengirim pesan.');
      }
    } catch (err) {
      status.textContent = 'Pesan gagal terkirim. Coba lagi atau salin email di kartu sebelah.';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Kirim pesan';
    }
  });
})();
