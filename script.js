/* ── COUNTDOWN ── */
(function () {
  const end = new Date(Date.now() + 24 * 60 * 60 * 1000);

  function tick() {
    const diff = end - Date.now();
    if (diff <= 0) {
      ['cd-d', 'cd-h', 'cd-m', 'cd-s'].forEach(id => {
        document.getElementById(id).textContent = '00';
      });
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cd-d').textContent = String(d).padStart(2, '0');
    document.getElementById('cd-h').textContent = String(h).padStart(2, '0');
    document.getElementById('cd-m').textContent = String(m).padStart(2, '0');
    document.getElementById('cd-s').textContent = String(s).padStart(2, '0');
    setTimeout(tick, 1000);
  }
  tick();
})();

/* ── CARRUSEL ── */
(function () {
  const track = document.getElementById('track');
  const dotsEl = document.getElementById('dots');
  const cards = track.querySelectorAll('.p-card');
  let idx = 0;

  function cardWidth() {
    return cards[0].offsetWidth + 24;
  }
  function visibleCount() {
    return Math.max(1, Math.floor(track.parentElement.offsetWidth / cardWidth()));
  }
  function maxIdx() {
    return Math.max(0, cards.length - visibleCount());
  }
  function go(i) {
    idx = Math.max(0, Math.min(i, maxIdx()));
    track.style.transform = 'translateX(-' + (idx * cardWidth()) + 'px)';
    dotsEl.querySelectorAll('.dot').forEach((d, j) => d.classList.toggle('active', j === idx));
  }

  for (let i = 0; i < cards.length; i++) {
    const d = document.createElement('span');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => go(i);
    dotsEl.appendChild(d);
  }

  document.getElementById('prev').onclick = () => go(idx - 1);
  document.getElementById('next').onclick = () => go(idx + 1);

  let startX = 0;
  track.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) go(dx < 0 ? idx + 1 : idx - 1);
  });
})();
