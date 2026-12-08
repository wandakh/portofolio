/* Keahlian yang bisa diklik untuk melompat ke proyek pemakainya */
(() => {
  const out = document.getElementById('sk-out');
  const skills = [...document.querySelectorAll('.tg-link')];
  const track = document.getElementById('proj-track');
  if (!out || !skills.length || !track) return;
  const rm = { get matches() { return !!(window.MOTION && window.MOTION.reduced()); } };

  const goTo = name => {
    const tab = document.getElementById('tab-proyek');
    if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click();
    const all = document.querySelector('.chips button[data-f="all"]');
    if (all && all.getAttribute('aria-pressed') !== 'true') all.click();
    const card = [...track.querySelectorAll('.proj')].find(c => c.querySelector('h3').textContent.trim() === name);
    if (!card) return;
    if (typeof smoothTo === 'function') smoothTo('#proyek');
    else document.getElementById('proyek').scrollIntoView({ behavior: rm.matches ? 'auto' : 'smooth' });
    setTimeout(() => {
      const left = track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left - 4;
      track.scrollTo({ left, behavior: rm.matches ? 'auto' : 'smooth' });
      card.classList.add('hit');
      setTimeout(() => card.classList.remove('hit'), 2600);
    }, 80);
  };

  const render = btn => {
    out.replaceChildren();
    if (!btn) return;
    const names = btn.dataset.proj.split('|');
    const p = document.createElement('p');
    const b = document.createElement('b');
    b.textContent = btn.querySelector('span').textContent;
    p.append(b, ' dipakai di ');
    names.forEach((n, i) => {
      const go = document.createElement('button');
      go.type = 'button'; go.className = 'sk-go'; go.textContent = n;
      go.addEventListener('click', () => goTo(n));
      p.append(go, i < names.length - 1 ? ', ' : '.');
    });
    out.append(p);
  };

  skills.forEach(btn => btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    skills.forEach(x => x.setAttribute('aria-pressed', x === btn && on));
    render(on ? btn : null);
  }));
})();
