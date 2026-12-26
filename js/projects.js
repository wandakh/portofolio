/* Carousel proyek, tab Proyek/Sertifikat, dan filter peran */
(() => {
  const track = document.getElementById('proj-track');
  if (!track) return;
  const wrap = track.parentElement;
  const prev = wrap.querySelector('.car-btn.prev'), next = wrap.querySelector('.car-btn.next');
  const rm = { get matches() { return !!(window.MOTION && window.MOTION.reduced()); } };
  document.documentElement.classList.add('carousel-on');

  /* Pop-up detail proyek menjaga tinggi kartu tetap seragam */
  const dlg = document.createElement('dialog');
  dlg.className = 'proj-dialog';
  dlg.setAttribute('aria-labelledby', 'pd-title');
  dlg.innerHTML = '<div class="pd-box"><button type="button" class="pd-x" aria-label="Tutup detail"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="pd-body"></div></div>';
  (document.getElementById('proyek') || document.body).append(dlg);
  const pdBody = dlg.querySelector('.pd-body');
  let lastOpener = null;
  const openDetail = (card, opener) => {
    lastOpener = opener || document.activeElement;
    const main = card.querySelector(':scope > div:first-child');
    const pick = sel => { const n = card.querySelector(sel); return n ? n.cloneNode(true) : null; };
    const title = pick('h3'); if (title) title.id = 'pd-title';
    const titleText = title ? title.textContent.trim() : 'proyek';
    const shotClone = pick('.shot');
    let shotWrap = shotClone;
    const shotImg = shotClone && shotClone.querySelector('img');
    if (shotImg) {
      shotImg.style.transform = '';
      const zoomBtn = document.createElement('button');
      zoomBtn.type = 'button';
      zoomBtn.className = 'pd-zoom';
      zoomBtn.setAttribute('aria-label', 'Perbesar gambar ' + titleText);
      zoomBtn.append(shotClone);
      const hint = document.createElement('span');
      hint.className = 'pd-zoom-hint';
      hint.setAttribute('aria-hidden', 'true');
      hint.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>Perbesar gambar';
      zoomBtn.append(hint);
      zoomBtn.addEventListener('click', () => {
        if (typeof window.openImageLightbox === 'function') {
          window.openImageLightbox(shotImg.currentSrc || shotImg.src, shotImg.alt, zoomBtn);
        }
      });
      shotWrap = zoomBtn;
    }

    const parts = [shotWrap, title, pick('.sub')];
    const csData = pick('.cs-data');
    if (csData) {
      csData.hidden = false;
      const ul = pick('ul');
      if (ul) {
        const featBlock = document.createElement('div');
        featBlock.className = 'cs-block';
        const fh = document.createElement('h4');
        fh.textContent = 'Cakupan dan Fitur Utama';
        ul.classList.add('cs-feats');
        featBlock.append(fh, ul);
        const outcome = csData.querySelector('.cs-outcome');
        if (outcome) outcome.before(featBlock); else csData.append(featBlock);
      }
      csData.querySelectorAll('.cs-shot-btn').forEach(btn => {
        const img = btn.querySelector('img');
        if (!img) return;
        btn.addEventListener('click', () => {
          if (typeof window.openImageLightbox === 'function') {
            window.openImageLightbox(img.currentSrc || img.src, img.alt, btn);
          }
        });
      });
      parts.push(csData);
    } else {
      const desc = main && [...main.children].find(n => n.tagName === 'P' && !n.className);
      parts.push(desc && desc.cloneNode(true), pick('ul'), pick('.meta'));
    }

    parts.push(pick('.tgs'));
    const links = document.createElement('div');
    links.className = 'proj-links';
    card.querySelectorAll('.proj-links a').forEach(x => links.append(x.cloneNode(true)));
    parts.push(links);
    pdBody.replaceChildren(...parts.filter(Boolean));
    dlg.showModal();
    dlg.querySelector('.pd-box').scrollTop = 0;
  };
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.pd-x')) dlg.close(); });
  dlg.addEventListener('close', () => { if (lastOpener && typeof lastOpener.focus === 'function') { lastOpener.focus(); lastOpener = null; } });

  track.querySelectorAll('.proj').forEach((card, i) => {
    const links = card.querySelector('.proj-links');
    const list = card.querySelector('ul');
    if (!links || !list) return;
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'more';
    more.setAttribute('aria-haspopup', 'dialog');
    const label = document.createElement('span');
    label.textContent = 'Studi Kasus';
    more.append(label);
    more.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>');
    more.addEventListener('click', () => openDetail(card, more));
    links.prepend(more);
  });

  const step = () => {
    const c = track.querySelector('.proj:not([hidden])');
    return c ? c.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 24) : 320;
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  };
  const go = dir => track.scrollBy({ left: dir * step(), behavior: rm.matches ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update, { passive: true });
  document.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => {
    track.scrollTo({ left: 0, behavior: 'auto' });
    setTimeout(update, 0);
  }));
  update();
})();

/* Tab Proyek | Sertifikat */
(() => {
  const tabs = [...document.querySelectorAll('#proyek [role=tab]')];
  if (!tabs.length) return;
  const panels = Object.fromEntries(tabs.map(t => [t.dataset.tab, document.getElementById(t.getAttribute('aria-controls'))]));
  const select = (name, focus) => {
    tabs.forEach(t => {
      const on = t.dataset.tab === name;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const pn = panels[t.dataset.tab];
      pn.hidden = !on;
      pn.classList.remove('tab-in');
      if (on) { void pn.offsetWidth; pn.classList.add('tab-in'); if (focus) t.focus(); }
    });
    dispatchEvent(new Event('resize'));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t.dataset.tab));
    t.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length].dataset.tab, true); }
      else if (e.key === 'Home') { e.preventDefault(); select(tabs[0].dataset.tab, true); }
      else if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1].dataset.tab, true); }
    });
  });
  const fromHash = () => {
    if (location.hash === '#sertifikat') {
      select('sertifikat');
      document.getElementById('proyek').scrollIntoView({ behavior: 'auto' });
    }
  };
  addEventListener('hashchange', fromHash);
  fromHash();
})();

/* Animasi indikator tab dan masuk kartu proyek */
(() => {
  const rm = { get matches() { return !!(window.MOTION && window.MOTION.reduced()); } };
  const tabsEl = document.querySelector('#proyek .tabs');
  const track = document.getElementById('proj-track');
  if (!tabsEl || !track) return;
  const tabs = [...tabsEl.querySelectorAll('[role=tab]')];
  const sel = () => tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');

  /* pill aktif yang meluncur */
  const ind = document.createElement('span');
  ind.className = 'tab-ind';
  ind.setAttribute('aria-hidden', 'true');
  tabsEl.prepend(ind);
  const place = animate => {
    const t = tabs[sel()];
    if (!t) return;
    if (!animate) ind.style.transition = 'none';
    ind.style.width = t.offsetWidth + 'px';
    ind.style.transform = `translateX(${t.offsetLeft}px)`;
    if (!animate) { void ind.offsetWidth; ind.style.transition = ''; }
  };
  tabsEl.classList.add('has-ind');
  place(false);
  new ResizeObserver(() => place(false)).observe(tabsEl);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => place(false));

  /* Details: tinggi daftar fitur membuka halus */
  track.querySelectorAll('.proj ul').forEach(ul => {
    const fx = document.createElement('div'), inner = document.createElement('div');
    fx.className = 'fx'; inner.className = 'fx-in';
    ul.before(fx); fx.append(inner); inner.append(ul);
  });

  /* kartu masuk bertahap */
  const cards = () => [...track.querySelectorAll('.proj:not([hidden])')];
  const replay = () => {
    if (rm.matches) return;
    cards().forEach((c, i) => { c.classList.remove('card-pre', 'card-in'); c.style.setProperty('--i', i); });
    void track.offsetWidth;
    cards().forEach(c => c.classList.add('card-in'));
  };
  if (!rm.matches && 'IntersectionObserver' in window) {
    cards().forEach(c => c.classList.add('card-pre'));
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { replay(); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(track);
    setTimeout(() => track.querySelectorAll('.card-pre').forEach(c => c.classList.remove('card-pre')), 6000);
  }
  document.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => setTimeout(replay, 0)));

  /* arah geser panel + ulang animasi kartu saat kembali ke Proyek */
  let prev = sel();
  new MutationObserver(() => {
    const i = sel();
    if (i < 0 || i === prev) return;
    const panel = document.getElementById(tabs[i].getAttribute('aria-controls'));
    panel.style.setProperty('--dx', (i > prev ? 28 : -28) + 'px');
    prev = i;
    place(!rm.matches);
    if (tabs[i].dataset.tab === 'proyek') setTimeout(replay, 0);
  }).observe(tabsEl, { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
})();

/* Penyesuaian urutan proyek dan headline hero otomatis via parameter ?role=dev atau ?role=ux */
(() => {
  const track = document.getElementById('proj-track');
  if (!track) return;

  const ORDER = {
    dev: ['pigura-matahari', 'visual-data', 'catering-database', 'nugasin'],
    ux: ['nugasin', 'pigura-matahari', 'visual-data', 'catering-database']
  };
  const COPY = {
    dev: {
      role: 'Web Developer (Laravel, PHP & MySQL)',
      lead: 'Membangun aplikasi web full stack, REST API Sanctum, dan arsitektur database MySQL yang teruji dan rapi.',
      status: 'Terbuka untuk magang: Web, Backend, atau Full Stack Developer',
      cv: 'assets/CV_Wanda_Khoirunnisa_WebDev.pdf',
      q: typeof Q !== 'undefined' ? Q.db : null
    },
    ux: {
      role: 'UI/UX & Product Designer (Figma & Web)',
      lead: 'Merancang user flow, wireframe, prototype interaktif di Figma, dan antarmuka web yang siap diimplementasikan tim developer.',
      status: 'Terbuka untuk magang: UI/UX atau Product Designer',
      cv: 'assets/CV_Wanda_Khoirunnisa_UIUX.pdf',
      q: typeof Q !== 'undefined' ? Q.ux : null
    }
  };

  const applyFocus = mode => {
    const key = mode === 'ux' ? 'ux' : 'dev';
    const cards = [...track.querySelectorAll('.proj')];
    const bySlug = Object.fromEntries(cards.map(c => [c.dataset.slug, c]));
    ORDER[key].forEach(slug => { if (bySlug[slug]) track.appendChild(bySlug[slug]); });

    const ordered = [...track.querySelectorAll('.proj')];
    const total = String(ordered.length).padStart(2, '0');
    ordered.forEach((card, i) => {
      const label = card.querySelector('.proj-progress > span:first-child');
      if (label) label.textContent = 'PROYEK ' + String(i + 1).padStart(2, '0') + ' / ' + total;
    });

    const c = COPY[key];
    const heroRole = document.getElementById('hero-role');
    const heroLead = document.getElementById('hero-lead');
    const heroStatus = document.getElementById('hero-status-text');
    const heroQ = document.querySelector('.hero .q');
    if (heroRole) heroRole.textContent = c.role;
    if (heroLead) heroLead.textContent = c.lead;
    if (heroStatus) heroStatus.textContent = c.status;
    if (heroQ && c.q) heroQ.innerHTML = c.q;
    if (c.cv) {
      document.querySelectorAll('a[href$="CV_Wanda_Khoirunnisa.pdf"]').forEach(a => a.setAttribute('href', c.cv));
    }

    track.scrollTo({ left: 0, behavior: 'auto' });
    dispatchEvent(new Event('resize'));
  };

  const rawParam = (new URLSearchParams(location.search).get('role') || '').toLowerCase();
  if (rawParam === 'ux' || rawParam === 'uiux' || rawParam === 'design') {
    applyFocus('ux');
  } else if (rawParam === 'dev' || rawParam === 'web' || rawParam === 'backend') {
    applyFocus('dev');
  }
})();

/* Tab Proyek/Sertifikat dan filter dijadikan satu baris */
(() => {
  const tabs = document.querySelector('#proyek .tabs'), panel = document.getElementById('panel-proyek');
  const chips = panel && panel.querySelector('.chips');
  if (!tabs || !chips) return;
  const bar = document.createElement('div');
  bar.className = 'pf-bar';
  tabs.before(bar);
  bar.append(tabs, chips);
  const sync = () => { chips.hidden = panel.hidden; };
  new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  sync();
})();

/* Klik kartu proyek membuka tautan utamanya di tab baru */
(() => {
  document.querySelectorAll('#proyek .proj-track .proj').forEach(card => {
    const link = card.querySelector('.proj-links a[href]');
    if (!link) return;
    const href = link.href, name = (card.querySelector('h3') || {}).textContent || 'proyek';
    card.dataset.href = href;
    card.tabIndex = 0;
    card.setAttribute('role', 'link');
    card.setAttribute('aria-label', name.trim() + ' (buka di tab baru)');
    let sx = 0, sy = 0;
    card.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    const open = () => window.open(href, '_blank', 'noopener');
    card.addEventListener('click', e => {
      if (e.target.closest('a, button')) return;
      if (Math.abs(e.clientX - sx) > 6 || Math.abs(e.clientY - sy) > 6) return;
      open();
    });
    card.addEventListener('keydown', e => { if (e.target === card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(); } });
  });
})();
