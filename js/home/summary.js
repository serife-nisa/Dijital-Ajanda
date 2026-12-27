// Bütçe, son kitap/film ve kutuları
const Summary = (() => {
  const $ = (id) => document.getElementById(id);
  const money = (n) => n.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

  function renderBudget() {
    const month = Store.todayKey().slice(0, 7);
    const all = Store.data.budget;
    const thisMonth = all.filter((x) => x.date.startsWith(month));
    $('budget-balance').textContent = money(Budget.total(all, 'income') - Budget.total(all, 'expense'));
    $('budget-detail').textContent = thisMonth.length
      ? `Bu ay harcanan: ${money(Budget.total(thisMonth, 'expense'))}` : 'Bu ay kayıt yok';
  }

  function renderItem(box, item, detail, emptyText) {
    const title = document.createElement('p');
    const info = document.createElement('p');
    title.className = 'strong';
    info.className = 'muted';
    title.textContent = item ? item.title : 'Henüz yok';
    info.textContent = item ? detail : emptyText;
    $(box).replaceChildren(title, info);
    if (item?.image) {
      Images.show($(box), item.image, item.title);
      $(box).querySelector('img').className = 'thumb';
    }
  }

  function renderMedia() {
    const book = Library.latest(Store.data.books.filter((b) => b.status === 'reading'));
    const show = Library.latest(Store.data.shows);
    renderItem('home-book', book, 'Okuyorum', 'Kitaplık sekmesinden ekle');
    renderItem('home-show', show, 'İzledim', 'Kitaplık sekmesinden ekle');
  }

  function render() { renderBudget(); renderMedia(); }
  return { render, money };
})();
