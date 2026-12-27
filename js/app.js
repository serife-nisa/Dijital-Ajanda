// Uygulamayı başlatır ve sekmeleri yönetir.
(() => {
  let shownDay = '';

  function renderHome() {
    const now = new Date();
    shownDay = Store.todayKey();
    document.getElementById('date').textContent = now.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
    Greeting.render();
    Calendar.render();
    Wins.render();
    Daily.render();
    Summary.render();
    Garden.render();
    Work.render();
  }

  // Alt menü ve sağ üstteki ayarlar düğmesi aynı işlevi kullanır.
  function openTab(tab) {
    document.querySelectorAll('main > .tab').forEach((t) => (t.hidden = t.id !== `tab-${tab}`));
    document.querySelectorAll('#nav button').forEach((b) => {
      if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    if (tab === 'settings') Archive.render();
    if (tab === 'garden') Garden.render();
    scrollTo(0, 0);
  }

  document.getElementById('nav').onclick = (e) => {
    const button = e.target.closest('button');
    if (button) openTab(button.dataset.tab);
  };
  document.getElementById('settings-btn').onclick = () => openTab('settings');

  Theme.init();
  Calendar.init();
  Work.init();
  Archive.init();
  Goals.init();
  Vision.init();
  Wishlist.init();
  Budget.init();
  Library.init();
  Questions.init();
  Diary.init();
  Backup.init();
  Sudoku.init();
  renderHome();
  // Gece yarısı geçince yeni günü göster.
  setInterval(() => {
    if (Store.todayKey() !== shownDay) renderHome();
    else Greeting.render(); // saat değiştiyse mesaj yenilenir
  }, 30000);
})();
