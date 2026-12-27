const Theme = (() => {
  const THEMES = { navy: 'Lacivert – Bej', sage: 'Adaçayı – Krem', burgundy: 'Bordo – Bej', yellow: 'Sarı – Bej', pink: 'Toz pembe', dark: 'Koyu mod' };
  const button = document.getElementById('theme-btn');
  const menu = document.getElementById('theme-menu');

  const open = (show) => { menu.hidden = !show; button.setAttribute('aria-expanded', show); };

  const isNight = () => new Date().getHours() >= 19 || new Date().getHours() < 7;

  // Seçili temayı uygular; otomatik gece açıksa 19.00-07.00 arası koyu görünür.
  function refresh() {
    const chosen = THEMES[Store.data.theme] ? Store.data.theme : 'navy';
    const shown = Store.data.autoNight && isNight() ? 'dark' : chosen;
    document.documentElement.dataset.palette = shown;
    menu.querySelectorAll('button[data-name]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.name === shown));
    menu.querySelector('#auto-night')?.setAttribute('aria-pressed', Store.data.autoNight);
  }

  function init() {
    document.documentElement.dataset.design = 'kagit'; // ajanda görünümü
    for (const [name, label] of Object.entries(THEMES)) {
      const b = document.createElement('button');
      b.dataset.name = name;
      b.textContent = t(label);
      b.onclick = () => {
        Store.data.theme = name;
        if (isNight()) Store.data.autoNight = false; // gece seçim yapıldıysa hemen görünsün
        Store.save();
        refresh();
        open(false);
      };
      menu.append(b);
    }
    const auto = document.createElement('button');
    auto.id = 'auto-night';
    auto.textContent = `🌙 ${t('Akşamları otomatik koyu')}`;
    auto.onclick = () => { Store.data.autoNight = !Store.data.autoNight; Store.save(); refresh(); };
    menu.append(auto);
    button.onclick = () => open(menu.hidden);
    document.addEventListener('click', (e) => { if (!e.target.closest('.theme')) open(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
    refresh();
  }

  return { init, refresh, isNight };
})();
