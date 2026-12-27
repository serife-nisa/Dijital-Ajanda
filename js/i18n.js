// Dil desteği. Türkçe metin anahtar olarak kullanılır; İngilizcesi aşağıdaki sözlükte.
// Yeni metin eklersen sözlüğe de satır ekle. Kullanıcının yazdıkları çevrilmez.
const I18N = (() => {
  const EN = {
    // Başlık ve menü
    'Tema seç': 'Choose theme', 'Ayarlar': 'Settings', 'Ana Sayfa': 'Home', 'Planlar': 'Plans',
    '🌱 Fidanım': '🌱 My Plant', 'Kitaplık': 'Library', 'Günlük': 'Journal',
    'Lacivert – Bej': 'Navy – Beige', 'Adaçayı – Krem': 'Sage – Cream', 'Bordo – Bej': 'Burgundy – Beige',
    'Sarı – Bej': 'Yellow – Beige', 'Toz pembe': 'Dusty pink', 'Koyu mod': 'Dark mode',
    'Akşamları otomatik koyu': 'Auto dark at night',
    // Takvim ve yapılacaklar
    'Önceki': 'Previous', 'Sonraki': 'Next', 'Pt': 'Mo', 'Sa': 'Tu', 'Ça': 'We', 'Pe': 'Th', 'Cu': 'Fr', 'Ct': 'Sa', 'Pz': 'Su',
    'Ayı göster': 'Show month', 'Haftayı göster': 'Show week', 'plan var': 'has plans',
    'Bu güne plan yaz': 'Add a plan for this day', 'Plan': 'Plan', 'Planı sil': 'Delete plan', 'Ekle': 'Add',
    'Bugün yapılacaklar': "Today's to-do", 'Yeni iş ekle': 'New task', 'Yapılacak iş ekle': 'Add a task', 'Sil': 'Delete', 'Emin misin?': 'Sure?',
    // Ruh hali ve sağlık
    'Bugün nasılsın?': 'How are you today?', 'Enerjik': 'Energetic', 'Heyecanlı': 'Excited', 'Normal': 'Okay',
    'Yorgun': 'Tired', 'Gergin': 'Tense', 'Üzgün': 'Sad', 'Berbat': 'Awful',
    'Kendine iyi bak': 'Take care of yourself', 'Bugünkü sağlıklı adımlar': "Today's healthy steps",
    'Limonlu / sirkeli su': 'Lemon / vinegar water', 'Meyve': 'Fruit', 'Egzersiz / esneme': 'Exercise / stretch', 'Yürüyüş / koşu': 'Walk / run',
    'Su: <b> bardak': 'Glasses of water: <b>', 'Su azalt': 'Less water', 'Su ekle': 'More water', 'Hepsi tamam!': 'All done!',
    // Çalışma süresi
    'Çalışma süresi': 'Work time', 'Bugün toplam (iş / ders)': "Today's total (work / study)",
    'Saat': 'Hours', 'Dakika': 'Minutes', 'Toplamı değiştir': 'Replace total',
    'Durdur ve kaydet': 'Stop and save', 'Kronometreyi başlat': 'Start stopwatch', 'sa': 'h', 'dk': 'min', 'sn': 's',
    // Ana sayfa kutuları ve oyun
    'Genel bakiye': 'Total balance', 'Okuduğum kitap': 'Now reading', 'Son izlediğim': 'Last watched',
    'Bu ay harcanan': 'Spent this month', 'Bu ay kayıt yok': 'No entries this month', 'Henüz yok': 'Nothing yet',
    'Okuyorum': 'Reading', 'İzledim': 'Watched', 'Kitaplık sekmesinden ekle': 'Add it in Library',
    'Mini Beyin Egzersizi': 'Mini Brain Workout', '4×4 kısa bir mola': 'A short 4×4 break', 'Oyna': 'Play',
    'Kapat': 'Close', 'Sıfırla': 'Reset', 'Tebrikler, çözdün!': 'Well done, you solved it!',
    'Kırmızı kare yanlış, tekrar dene': 'The red cell is wrong, try again',
    'Bulmaca {n} · Bir kare seç, sayıya dokun': 'Puzzle {n} · Pick a cell, tap a number',
    'Satır {r}, sütun {c}': 'Row {r}, column {c}', 'boş': 'empty', 'yanlış': 'wrong',
    // Planlar
    'Hafta': 'Week', 'Ay': 'Month', 'Bütçe': 'Budget', 'Haftalık planım': 'My week', 'Aylık hedeflerim': 'My monthly goals',
    'Bu hafta ne yapacaksın?': 'What will you do this week?', 'Bu ayki hedefin': 'Your goal this month',
    'Önceki yıl': 'Previous year', 'Sonraki yıl': 'Next year', 'Bu yılki hedefin': 'Your goal for this year',
    'Görsel (isteğe bağlı)': 'Image (optional)', 'Panoya as': 'Pin it', '✓ Başardım': '✓ Done it', 'Başardım mı?': 'Done it?',
    'Ne almak istiyorsun?': 'What do you want to buy?', 'İstek': 'Wish', 'Fiyat (₺)': 'Price (₺)', 'Fiyat': 'Price',
    'Tür': 'Type', 'İhtiyaç': 'Need', 'Heves': 'Want', 'Listeye ekle': 'Add to list', '✓ Aldım': '✓ Got it', 'Aldım mı?': 'Got it?',
    'Görsel kaydedilemedi. JPG veya PNG dene ya da görselsiz ekle.': 'Image could not be saved. Try JPG or PNG, or add without one.',
    'Görsel kaydedilemedi. JPG veya PNG dene.': 'Image could not be saved. Try JPG or PNG.',
    // Bütçe
    'Gider': 'Expense', 'Gelir': 'Income', 'Tutar (₺)': 'Amount (₺)', 'Tutar': 'Amount', 'Açıklama': 'Note', 'Tarih': 'Date',
    'Harcamalarım nereye gidiyor?': 'Where does my money go?', 'Bu ay': 'This month', 'Tümü': 'All', 'Hareketler': 'History',
    'Ne için harcadın?': 'What did you spend on?', 'Gelir nereden geldi?': 'Where did it come from?',
    'Ne aldın? (isteğe bağlı)': 'What did you buy? (optional)', 'Açıklama (isteğe bağlı)': 'Note (optional)',
    'Bu ay: +{i} gelir · −{e} gider': 'This month: +{i} income · −{e} spent',
    'En çok harcadığın: {n} ({p})': 'Top spending: {n} ({p})', 'Henüz harcama yok.': 'No spending yet.', 'Henüz kayıt yok.': 'No entries yet.',
    'Toplam': 'Total', 'Harcama dağılımı grafiği': 'Spending chart',
    'Market': 'Groceries', 'Yeme-içme': 'Food & drink', 'Ulaşım': 'Transport', 'Kira ve fatura': 'Rent & bills',
    'Alışveriş': 'Shopping', 'Sağlık': 'Health', 'Eğlence': 'Fun', 'Diğer': 'Other',
    'Maaş': 'Salary', 'Ek iş': 'Side job', 'Harçlık': 'Allowance', 'Hediye': 'Gift', 'Yatırım': 'Investment', 'Elimdeki para': 'Money I have',
    // Kitaplık
    'Kitaplarım': 'My books', 'İzlediklerim': 'Watched', 'Kitabın adı': 'Book title', 'Durum': 'Status',
    'Okudum': 'Finished', 'Yarım bıraktım': 'Dropped', 'Kapak görseli (isteğe bağlı)': 'Cover image (optional)', 'Rafa koy': 'Put on shelf',
    'Ne izledin?': 'What did you watch?', 'İzlediğin şeyin adı': 'Title', 'Afiş görseli (isteğe bağlı)': 'Poster image (optional)', 'Duvara as': 'Put on wall',
    'Duvar kağıdı': 'Wallpaper', 'Tuğla': 'Brick', 'Çizgili': 'Stripes', 'Yıldızlı gece': 'Starry night', 'Sade siyah': 'Plain black', 'Bej kağıt': 'Beige paper',
    'Duvarın boş. İlk afişini as.': 'Your wall is empty. Put up your first poster.',
    'Son izlediğim bu': 'Set as last watched', '✓ Ana ekranda': '✓ On home screen',
    'Nasıl buldun? Sende ne bıraktı?': 'What did you think? What stayed with you?', 'Nasıl buldun?': 'What did you think?',
    'Notum': 'My note', 'Görseli değiştir': 'Change image',
    // Günlük
    'Sorular': 'Questions', 'Günlüğüm': 'My diary', 'Aklından geçtiği gibi yaz.': 'Write whatever comes to mind.',
    'Yazdıkça kaydedilir.': 'Saved as you type.', 'Önceki soru': 'Previous question', 'Rastgele': 'Random', 'Sıradaki soru': 'Next question',
    'Cevaplarım': 'My answers', '{a} / {b} soru cevaplandı': '{a} / {b} questions answered', 'Düzenle': 'Edit',
    'Sayfa tarihi': 'Page date', 'Bugün neler yaşadın?': 'What happened today?', 'Günlük yazısı': 'Diary entry',
    // Fidan
    'gün seri': 'day streak', 'toplam gün': 'total days', '30 günlük yolculuk': '30-day journey', 'Bu hafta': 'This week',
    'Tohumun toprakta': 'Your seed is planted', 'Filiz verdi': 'It sprouted', 'Yaprak açıyor': 'Leaves are growing', 'Fidan oldu': 'A young plant',
    'Gürleşiyor': 'Getting lush', 'Tomurcuklandı': 'A bud appeared', 'Çiçek açıyor': 'Blooming', 'Çiçek açtı': 'In full bloom',
    'Bugün sulandı 💧': 'Watered today 💧', 'Bugün henüz sulanmadı.': 'Not watered today yet.',
    // Ayarlar
    'Adın': 'Your name', 'Sana nasıl seslenelim?': 'What should we call you?', 'Dil / Language': 'Dil / Language',
    'Geçmiş günler': 'Past days', 'Gün': 'Day', 'His': 'Mood', 'İş': 'Tasks', 'Çalışma': 'Work', 'Su': 'Water',
    'Limon': 'Lemon', 'Spor': 'Exercise', 'Yürüyüş': 'Walk', 'Tablo yana kayar. Ayrıntı için tarihe dokun.': 'Scroll sideways. Tap a date for details.',
    'Ruh hali': 'Mood', 'Takvim planları': 'Calendar plans', 'Yapılacaklar': 'To-do',
    'Yedek al': 'Back up', 'Kayıtların yalnızca bu cihazda duruyor. Yedek dosyası şifresizdir, güvendiğin yerde sakla.': 'Your entries stay on this device only. The backup file is not encrypted, keep it somewhere safe.',
    'Yedek dosyasını indir': 'Download backup file', 'Yedek yükle': 'Restore backup',
    'Önceki verilerini yüklemek istiyorsan aldığın yedek dosyasını seç.': 'To load your earlier data, choose your backup file.',
    'Yedek dosyası seç': 'Choose backup file', 'Mevcut kayıtların yerine yükle': 'Replace current entries',
    'Hazırlanıyor…': 'Preparing…', 'Yedek dosyası hazırlandı. İndirilenler klasörünü kontrol et.': 'Backup file is ready. Check your Downloads folder.',
    'Yedek alınamadı.': 'Backup failed.', 'Dosya uygun. Yüklersen şu anki kayıtlar silinip yedektekiler gelir.': 'File looks good. Restoring replaces your current entries with the backup.',
    'Bu bir Ajandam yedeği değil.': 'This is not an Ajandam backup.', 'Geri yüklenemedi. Cihazda yer kalmamış olabilir.': 'Restore failed. Your device may be out of space.',
    // Karşılama
    'İyi geceler': 'Good night', 'Günaydın': 'Good morning', 'İyi günler': 'Good afternoon', 'İyi akşamlar': 'Good evening',
  };

  const lang = Store.data.lang === 'en' ? 'en' : 'tr';
  const en = lang === 'en';

  function t(text, vars = {}) {
    const result = en ? EN[text] ?? text : text;
    return result.replace(/\{(\w+)\}/g, (all, key) => vars[key] ?? all);
  }

  // HTML'de hazır duran metinleri bir kez çevirir (kullanıcı verisi ekrana gelmeden önce).
  function translateDom() {
    document.documentElement.lang = lang;
    if (!en) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = node.nodeValue.trim();
      if (EN[text]) node.nodeValue = node.nodeValue.replace(text, EN[text]);
    }
    for (const attr of ['placeholder', 'aria-label']) {
      document.querySelectorAll(`[${attr}]`).forEach((el) => el.setAttribute(attr, t(el.getAttribute(attr))));
    }
  }

  return { t, en, lang, translateDom, locale: en ? 'en-GB' : 'tr-TR', percent: (v) => (en ? `${v}%` : `%${v}`) };
})();
const { t } = I18N;
