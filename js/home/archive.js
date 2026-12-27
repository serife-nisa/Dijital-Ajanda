// Geçmiş günler: Ayarlar'da tablo, tarihe dokununca ayrıntı.
const Archive = (() => {
  const $ = (id) => document.getElementById(id);
  const format = (key, options) => new Date(`${key}T12:00`).toLocaleDateString(I18N.locale, options);
  const hasData = (d) => d.mood || d.wins.length || d.work || d.diary || d.water || d.lemon || d.fruit || d.stretch || d.walk;
  const moodName = (d) => t(Daily.MOODS.find(([id]) => id === d.mood)?.[1] ?? '—');
  const mark = (done) => (done ? '✓' : '–');

  function show(key) {
    const d = Store.day(key);
    const rows = [
      [t('Ruh hali'), moodName(d)],
      [t('Takvim planları'), (Store.data.events[key] ?? []).join('\n') || '—'],
      [t('Yapılacaklar'), d.wins.map((w) => `${w.done ? '✓' : '○'} ${w.text}`).join('\n') || '—'],
      [t('Günlüğüm'), d.diary || '—'],
    ];
    $('archive-title').textContent = format(key, { day: 'numeric', month: 'long' });
    $('archive-detail').replaceChildren(...rows.flatMap(([title, text]) => {
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = title;
      dd.textContent = text;
      return [dt, dd];
    }));
    $('archive').showModal();
  }

  function render() {
    const keys = Object.keys(Store.data.days).filter((k) => hasData(Store.day(k))).sort().reverse();
    $('history-empty').hidden = keys.length > 0;
    $('history-wrap').hidden = !keys.length;
    $('history').replaceChildren(...keys.map((key) => {
      const d = Store.day(key);
      const tr = document.createElement('tr');
      const date = document.createElement('button');
      date.className = 'link';
      date.textContent = format(key, { day: 'numeric', month: 'short' });
      date.onclick = () => show(key);
      const cells = [date, moodName(d), d.wins.length ? `${d.wins.filter((w) => w.done).length}/${d.wins.length}` : '–',
        d.work ? Work.format(d.work) : '–', d.water || '–', mark(d.lemon), mark(d.fruit), mark(d.stretch), mark(d.walk)];
      tr.append(...cells.map((value) => {
        const td = document.createElement('td');
        td.append(value instanceof Node ? value : String(value));
        return td;
      }));
      return tr;
    }));
  }

  function init() {
    $('archive-close').onclick = () => $('archive').close();
  }

  return { init, render };
})();
