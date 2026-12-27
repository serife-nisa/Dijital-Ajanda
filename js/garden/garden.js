// Fidan: bir şeyler yapılan her gün onu biraz değiştirir. Ayrı kayıt tutmaz, günlerden hesaplar.
// 1-18. gün: her gün yeni yaprak · 19-22: tomurcuk büyür · 23-30: her gün yeni taç yaprak
// 30. günden sonra: her gün bahçeye küçük bir çiçek
const Garden = (() => {
  const $ = (id) => document.getElementById(id);

  // at: gereken toplam gün
  const STAGES = [
    { at: 0, title: 'Tohumun toprakta' },
    { at: 1, title: 'Filiz verdi' },
    { at: 3, title: 'Yaprak açıyor' },
    { at: 8, title: 'Fidan oldu' },
    { at: 14, title: 'Gürleşiyor' },
    { at: 19, title: 'Tomurcuklandı' },
    { at: 23, title: 'Çiçek açıyor' },
    { at: 30, title: 'Çiçek açtı' },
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
    return { total: active.size, streak, active, today: active.has(Store.todayKey()) };
  }

  // Gövde hafif kıvrımlı: yükseklik arttıkça x biraz sağa sola gider.
  const stemX = (y) => 100 + Math.sin((196 - y) / 26) * 6;
  const leafY = (i) => 182 - i * 7.4;

  // Yapraklar saplarıyla sağlı sollu çıkar; aşağıdakiler büyük, yukarıdakiler küçüktür.
  function leaf(i, newest) {
    const y = leafY(i);
    const side = i % 2 ? 1 : -1;
    const size = (1 - i * 0.022) * (newest ? 1.1 : 1);
    const reach = 13 + ((i * 5) % 9);
    const color = newest ? '#a5e663' : ['#3f9e55', '#58bd68', '#2f8a4c'][i % 3];
    return `<g transform="translate(${stemX(y)} ${y}) scale(${side} 1)">
      <path d="M0 0Q${reach / 2} -1 ${reach} -6" fill="none" stroke="#2f8f46" stroke-width="2"/>
      <g transform="translate(${reach} -6) rotate(${-8 - (i % 3) * 11}) scale(${size})">
        <path d="M0 0C5-13 22-17 36-3C24 10 8 12 0 0Z" fill="${color}" stroke="#256f3c" stroke-width=".8"/>
        <path d="M2 0Q17-2 30-3M11-1l6-5M17-1l6 5" fill="none" stroke="#e4f8d0" stroke-width=".9" stroke-linecap="round" opacity=".8"/>
      </g></g>`;
  }

  const petalPath = (l, w) => `M0 0C${-w * 0.5} ${-l * 0.2} ${-w} ${-l * 0.75} ${-w * 0.45} ${-l * 0.95}Q${-w * 0.15} ${-l * 1.06} 0 ${-l * 0.93}Q${w * 0.15} ${-l * 1.06} ${w * 0.45} ${-l * 0.95}C${w} ${-l * 0.75} ${w * 0.5} ${-l * 0.2} 0 0Z`;
  const petal = (angle, l, w, fill, line) => `<g transform="rotate(${angle})"><path d="${petalPath(l, w)}" fill="${fill}" stroke="${line}" stroke-width="1"/>
    <path d="M0 ${-l * 0.2}V${-l * 0.68}" stroke="${line}" stroke-width=".8" stroke-linecap="round" opacity=".5"/></g>`;

  function bloom(x, y, total) {
    if (total < 19) return '';
    if (total < 23) { // tomurcuk her gün büyür
      const size = 0.65 + (total - 19) * 0.2;
      return `<g transform="translate(${x} ${y}) scale(${size})">
        <path d="M0 2C-15-4-14-26 0-36C14-26 15-4 0 2Z" fill="#ff7fae"/>
        <path d="M0-36C-6-24-6-10 0 0C7-10 8-24 0-36Z" fill="#ff9cc2"/>
        <path d="M0 5C-13 3-16-8-13-20C-8-9-4-6-1-12C2-6 8-9 13-20C16-8 13 3 0 5Z" fill="#3f9e55"/></g>`;
    }
    const open = Math.min(8, total - 22);
    const full = total >= 30;
    // Henüz açmamış yapraklar soluk görünür: çiçeğin ne kadarı kaldığı belli olur.
    const outer = Array.from({ length: 8 }, (_, i) => (i < open
      ? petal(i * 45, 36, 19, 'url(#petal)', '#d6487f')
      : `<path transform="rotate(${i * 45})" d="${petalPath(36, 19)}" fill="#fff" opacity=".4" stroke="#e58aae" stroke-dasharray="3 3"/>`)).join('');
    const inner = full ? Array.from({ length: 8 }, (_, i) => petal(i * 45 + 22.5, 23, 13, '#ffc9de', '#e2709d')).join('') : '';
    const seeds = Array.from({ length: 8 }, (_, i) => `<circle transform="rotate(${i * 45})" cy="-6" r="1.4" fill="#b86b0c"/>`).join('');
    return `<g transform="translate(${x} ${y - 6})">${outer}${inner}<circle r="11" fill="#ffd23f" stroke="#e8a317" stroke-width="2"/>${seeds}<circle r="2" fill="#b86b0c"/></g>`;
  }

  // 30. günden sonra çimene eklenen küçük çiçekler
  function meadow(total) {
    const colors = ['#ff86b5', '#fff', '#b49cff', '#ffd23f'];
    return Array.from({ length: Math.min(20, Math.max(0, total - 30)) }, (_, i) => {
      const col = Math.floor(i / 2) % 5;
      const x = (i % 2 ? 158 : 10) + col * 8;
      const y = 214 + ((col * 2 + Math.floor(i / 10)) % 4) * 11 + (i % 2) * 4;
      return `<g transform="translate(${x} ${y})"><path d="M0 0v9" stroke="#2f8f46" stroke-width="2"/>
        <circle r="5" fill="${colors[i % 4]}"/><circle r="2" fill="#e8a317"/></g>`;
    }).join('');
  }

  function draw(total, night) {
    const leaves = Math.min(18, total);
    const top = total ? leafY(Math.max(0, leaves - 1)) - 18 : 190;
    const stem = [];
    for (let y = 198; y >= top; y -= 6) stem.push(`${stemX(y)} ${y}`);
    stem.push(`${stemX(top)} ${top}`);

    const sky = night
      ? '<path d="M176 14a18 18 0 1 0 10 30a15 15 0 1 1-10-30Z" fill="#fff3b0"/>' +
        [[20, 20], [48, 52], [140, 16], [18, 90], [184, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')
      : '<circle cx="172" cy="28" r="18" fill="#ffd23f"/><circle cx="172" cy="28" r="25" fill="#ffd23f" opacity=".3"/>' +
        '<g fill="#fff" opacity=".9"><ellipse cx="32" cy="34" rx="20" ry="9"/><circle cx="28" cy="28" r="10"/><circle cx="40" cy="30" r="7"/></g>';

    return `<svg viewBox="0 -12 200 272" role="img" aria-label="${t('🌱 Fidanım')}: ${total}">
      <defs><radialGradient id="petal" cx="0" cy="0" r="38" gradientUnits="userSpaceOnUse">
        <stop offset=".2" stop-color="#e8488a"/><stop offset=".65" stop-color="#ff86b5"/><stop offset="1" stop-color="#ffb3d1"/></radialGradient></defs>
      ${sky}
      ${total ? `<path d="M${stem.join('L')}" fill="none" stroke="#2f8f46" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : '<ellipse cx="100" cy="194" rx="9" ry="6" fill="#d9a441"/>'}
      ${Array.from({ length: leaves }, (_, i) => leaf(i, i === leaves - 1 && total <= 18)).join('')}
      ${bloom(stemX(top), top, total)}
      <ellipse cx="100" cy="198" rx="46" ry="8" fill="#6b4226"/>
      <path d="M52 200h96l-13 46q-2 8-10 8H75q-8 0-10-8Z" fill="#e8734a"/>
      <rect x="46" y="196" width="108" height="14" rx="6" fill="#f59a6c"/>
      <g fill="#4a2a1a"><circle cx="86" cy="228" r="3"/><circle cx="114" cy="228" r="3"/></g>
      <path d="M92 235q8 7 16 0" fill="none" stroke="#4a2a1a" stroke-width="2.5" stroke-linecap="round"/>
      ${meadow(total)}
    </svg>`;
  }

  function renderCells(total) {
    $('garden-cells').replaceChildren(...Array.from({ length: 30 }, (_, i) => {
      const cell = document.createElement('span');
      if (i < total) cell.className = 'on';
      cell.textContent = i === 29 ? '🌸' : '';
      return cell;
    }));
  }

  function renderWeek(active) {
    const monday = new Date();
    monday.setHours(12, 0, 0, 0);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    $('garden-week').replaceChildren(...Array.from({ length: 7 }, (_, i) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      const watered = active.has(Store.todayKey(date));
      const item = document.createElement('p');
      const dot = document.createElement('span');
      dot.className = watered ? 'on' : '';
      dot.textContent = watered ? '💧' : '';
      item.append(dot, date.toLocaleDateString(I18N.locale, { weekday: 'short' }));
      return item;
    }));
  }

  function render() {
    const { total, streak, active, today } = stats();
    const night = Theme.isNight();
    document.querySelector('.garden').classList.toggle('night', night);
    $('garden-title').textContent = t(STAGES.findLast((s) => total >= s.at).title);
    $('garden-note').textContent = t(today ? 'Bugün sulandı 💧' : 'Bugün henüz sulanmadı.');
    $('garden-plant').innerHTML = draw(total, night);
    $('garden-count').textContent = `${Math.min(30, total)} / 30`;
    $('garden-streak').textContent = streak;
    $('garden-days').textContent = total;
    renderCells(total);
    renderWeek(active);
  }

  return { render };
})();
