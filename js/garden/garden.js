// Fidan: bir şeyler yapılan her gün onu büyütür. Ayrı kayıt tutmaz, günlerden hesaplar.
const Garden = (() => {
  const $ = (id) => document.getElementById(id);

  // at: gereken toplam gün
  const STAGES = [
    { at: 0, title: 'Tohumun toprakta', note: 'Bugün bir şey işaretle, filizlensin.' },
    { at: 1, title: 'Filiz verdi', note: 'İlk adımı attın.' },
    { at: 3, title: 'Yaprak açıyor', note: 'Düzenli uğraman işe yarıyor.' },
    { at: 7, title: 'Fidan oldu', note: 'Bir haftalık emek burada.' },
    { at: 14, title: 'Gürleşiyor', note: 'Yarı yolu geçmek üzeresin.' },
    { at: 21, title: 'Tomurcuklandı', note: 'Çiçeğe az kaldı.' },
    { at: 30, title: 'Çiçek açtı', note: 'Bir aylık emeğin çiçek oldu.' },
  ];

  const isActive = (d) => d.mood || d.wins?.length || d.work || d.diary || d.water || d.lemon || d.fruit || d.stretch || d.walk;

  function stats() {
    const active = new Set(Object.keys(Store.data.days)
      .filter((key) => key <= Store.todayKey() && isActive(Store.data.days[key])));
    // Seri: bugünden (bugün henüz boşsa dünden) geriye art arda günler
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    if (!active.has(Store.todayKey())) date.setDate(date.getDate() - 1);
    let streak = 0;
    while (active.has(Store.todayKey(date))) {
      streak++;
      date.setDate(date.getDate() - 1);
    }
    return { total: active.size, streak, today: active.has(Store.todayKey()) };
  }

  const leaf = (x, y, angle, size) =>
    `<path transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" d="M0 0C10-16 32-16 42 0C32 16 10 16 0 0Z" fill="#3fae5a"/>`;

  function flower(x, y) {
    const petals = [0, 60, 120, 180, 240, 300]
      .map((a) => `<ellipse cx="0" cy="-17" rx="11" ry="17" fill="#ff6fa5" transform="rotate(${a})"/>`).join('');
    return `<g transform="translate(${x} ${y})">${petals}<circle r="11" fill="#ffd23f"/></g>`;
  }

  // stage: 0 (tohum) ... 6 (çiçek)
  function draw(stage) {
    const height = [0, 22, 42, 66, 88, 104, 112][stage];
    const top = 196 - height;
    let plant = stage === 0 ? '<ellipse cx="100" cy="194" rx="9" ry="6" fill="#d9a441"/>'
      : `<path d="M100 198V${top}" stroke="#2f8f46" stroke-width="6" stroke-linecap="round"/>`;
    const pairs = [0, 1, 1, 2, 3, 3, 3][stage];
    for (let i = 0; i < pairs; i++) {
      const y = 196 - (height * (i + 1)) / (pairs + 1);
      const size = stage > 3 ? 1.1 : 0.9;
      plant += leaf(100, y, -25, size) + leaf(100, y, 205, size);
    }
    if (stage > 0 && stage < 5) plant += leaf(100, top, -55, 0.6) + leaf(100, top, 235, 0.6);
    if (stage === 5) plant += `<ellipse cx="100" cy="${top - 8}" rx="11" ry="15" fill="#ff6fa5"/>` + leaf(100, top + 2, -100, 0.45);
    if (stage === 6) plant += flower(100, top - 8);
    return `<svg viewBox="0 0 200 260" role="img" aria-label="${STAGES[stage].title}">
      <circle cx="166" cy="38" r="22" fill="#ffd23f"/>
      ${plant}
      <ellipse cx="100" cy="198" rx="46" ry="8" fill="#6b4226"/>
      <path d="M52 198h96l-14 54H66Z" fill="#e8734a"/>
      <rect x="46" y="194" width="108" height="14" rx="4" fill="#f08a5d"/>
    </svg>`;
  }

  function render() {
    const { total, streak, today } = stats();
    const stage = STAGES.findLastIndex((s) => total >= s.at);
    const next = STAGES[stage + 1];
    $('garden-title').textContent = STAGES[stage].title;
    $('garden-note').textContent = STAGES[stage].note + (today ? ' Bugün sulandı 💧' : '');
    $('garden-plant').innerHTML = draw(stage);
    $('garden-streak').textContent = streak;
    $('garden-days').textContent = total;
    $('garden-progress').max = next ? next.at - STAGES[stage].at : 1;
    $('garden-progress').value = next ? total - STAGES[stage].at : 1;
    $('garden-next').textContent = next ? `Sonraki büyümeye ${next.at - total} gün` : 'Fidanın tamamen büyüdü.';
  }

  return { render };
})();
