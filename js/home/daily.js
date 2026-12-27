// Ruh hali ve sağlık alışkanlıkları
const Daily = (() => {
  // id, etiket, yüz çizimi (gözler her yüzde aynı)
  const MOODS = [
    ['energetic', 'Enerjik', 'M8 14q4 4.5 8 0'],
    ['excited', 'Heyecanlı', 'M7.5 13.5q4.5 7 9 0z'],
    ['normal', 'Normal', 'M8.5 15.5h7'],
    ['tired', 'Yorgun', 'M10 16h4M7.5 11.5h3M13.5 11.5h3'],
    ['tense', 'Gergin', 'M7.5 16l2-1.5 2.5 1.5 2.500-1.500 2 1.500'],
    ['sad', 'Üzgün', 'M8.5 16.5q3.5-3 7 0M16 12v1.5'],
    ['awful', 'Berbat', 'M7.5 17.5q4.5-7 9 0z'],
  ];
  const moodBox = document.getElementById('moods');
  const routines = document.getElementById('routines');

  // Sağlık alışkanlıkları: kayıt adı, etiket, simge çizimi
  const HABITS = [
    ['lemon', 'Limonlu / sirkeli su', 'M7 4h10l-1.500 16h-7zM8 10h8'],
    ['fruit', 'Meyve', 'M12 8c-6-3-9 3-6 9 2 4 4 3 6 2 2 1 4 2 6-2 3-6 0-12-6-9zM12 8c0-3 1-4 3-5'],
    ['stretch', 'Egzersiz / esneme', 'M12 6.500a1.500 1.500 0 1 0 0-.01M4 8l8 3 8-3M12 11v4l-4 6M12 15l4 6'],
    ['walk', 'Yürüyüş / koşu', 'M14 4.500a1.500 1.500 0 1 0 0-.01M13 8l-4 3v3M13 8l2 5 3 1M13 8l-1 7 3 6M12 15l-4 6'],
  ];
  const icon = (path) => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;

  function renderMoods() {
    const day = Store.today();
    moodBox.replaceChildren(...MOODS.map(([id, label, face]) => {
      const b = document.createElement('button');
      b.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M9 9.5h.01M15 9.5h.01${face}"/></svg><span>${t(label)}</span>`;
      b.setAttribute('aria-pressed', day.mood === id);
      b.onclick = () => { Store.today().mood = id; Store.save(); renderMoods(); };
      return b;
    }));
  }

  function renderRoutines() {
    const day = Store.today();
    const addWater = (n) => () => { const d = Store.today(); d.water = Math.max(0, d.water + n); Store.save(); renderRoutines(); };

    const tiles = HABITS.map(([key, label, path]) => {
      const b = document.createElement('button');
      b.className = 'habit';
      b.innerHTML = `${icon(path)}<span>${t(label)}</span>`;
      b.setAttribute('aria-pressed', day[key]);
      b.onclick = () => { Store.today()[key] = !Store.today()[key]; Store.save(); renderRoutines(); };
      return b;
    });

    const water = document.createElement('div');
    water.className = day.water ? 'habit water on' : 'habit water';
    water.innerHTML = `<span>${t('Su: <b> bardak').replace('<b>', `<strong>${day.water}</strong>`)}</span><div></div>`;
    for (const [sign, n, name] of [['−', -1, 'Su azalt'], ['+', 1, 'Su ekle']]) {
      const b = document.createElement('button');
      b.textContent = sign;
      b.setAttribute('aria-label', t(name));
      b.onclick = addWater(n);
      water.lastElementChild.append(b);
    }
    routines.replaceChildren(...tiles, water);

    const done = HABITS.filter(([key]) => day[key]).length + (day.water > 0 ? 1 : 0);
    document.getElementById('health-count').textContent = done === 5 ? t('Hepsi tamam!') : `${done} / 5`;
    document.getElementById('health-progress').value = done;
  }

  function render() {
    renderMoods();
    renderRoutines();
  }

  return { render, MOODS };
})();
