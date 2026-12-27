// Ana ekrandaki takvim: varsayılan olarak bu hafta, istenirse tüm ay.
// Planı olan günler kırmızı daire içine alınır.
const Calendar = (() => {
  const $ = (id) => document.getElementById(id);
  let month = false;
  let cursor = noon(new Date()); // gösterilen hafta ya da ay
  let selected = null;           // seçili günün anahtarı

  function noon(date) { const d = new Date(date); d.setHours(12, 0, 0, 0); return d; }
  const fromKey = (key) => new Date(`${key}T12:00`);
  const format = (date, options) => date.toLocaleDateString(I18N.locale, options);
  const plans = (key) => Store.data.events[key] ?? [];

  function visibleDays() {
    const first = new Date(cursor);
    if (month) first.setDate(1);
    const offset = (first.getDay() + 6) % 7; // pazartesi = 0
    const length = month ? new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate() : 7;
    const days = Array.from({ length }, (_, i) => {
      const d = new Date(first);
      d.setDate(first.getDate() + i - (month ? 0 : offset));
      return d;
    });
    return month ? [...Array(offset).fill(null), ...days] : days;
  }

  function renderDays() {
    $('cal-title').textContent = format(cursor, { month: 'long', year: 'numeric' });
    $('cal-mode').textContent = t(month ? 'Haftayı göster' : 'Ayı göster');
    $('cal-days').replaceChildren(...visibleDays().map((date) => {
      if (!date) return document.createElement('span');
      const key = Store.todayKey(date);
      const b = document.createElement('button');
      b.textContent = date.getDate();
      b.classList.toggle('today', key === Store.todayKey());
      b.classList.toggle('has-plan', plans(key).length > 0);
      b.classList.toggle('selected', key === selected);
      b.setAttribute('aria-label', format(date, { day: 'numeric', month: 'long' }) + (plans(key).length ? `, ${t('plan var')}` : ''));
      b.onclick = () => { selected = selected === key ? null : key; render(); };
      return b;
    }));
  }

  function renderEditor() {
    $('cal-editor').hidden = !selected;
    if (!selected) return;
    $('cal-selected').textContent = format(fromKey(selected), { day: 'numeric', month: 'long', weekday: 'long' });
    $('cal-events').replaceChildren(...plans(selected).map((text, i) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      const remove = document.createElement('button');
      span.className = 'grow';
      span.textContent = text;
      remove.textContent = '✕';
      remove.setAttribute('aria-label', t('Planı sil'));
      remove.onclick = () => {
        Store.data.events[selected].splice(i, 1);
        if (!Store.data.events[selected].length) delete Store.data.events[selected];
        Store.save();
        render();
      };
      li.append(span, remove);
      return li;
    }));
  }

  function render() { renderDays(); renderEditor(); }

  function step(direction) {
    if (month) cursor.setMonth(cursor.getMonth() + direction, 1);
    else cursor.setDate(cursor.getDate() + 7 * direction);
    selected = null;
    render();
  }

  function init() {
    $('cal-prev').onclick = () => step(-1);
    $('cal-next').onclick = () => step(1);
    $('cal-mode').onclick = () => { month = !month; cursor = selected ? fromKey(selected) : noon(new Date()); render(); };
    $('cal-form').onsubmit = (e) => {
      e.preventDefault();
      const text = $('cal-input').value.trim();
      if (!text || !selected) return;
      (Store.data.events[selected] ??= []).push(text);
      Store.save();
      $('cal-input').value = '';
      render();
    };
  }

  return { init, render };
})();
