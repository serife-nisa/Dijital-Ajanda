// Sol üstteki karşılama. Not her saat başı değişir; haftanın her günü farklıdır
// ve haftaya aynı gün, aynı saatte aynı not çıkar.
const Greeting = (() => {
  // [başlangıç saati, bitiş saati, notlar]. Her listede 11 not var.
  const PERIODS = [
    [0, 5, [
      'Uyuyamıyorsun sanırım?', 'Kafan mı dolu?', 'İşler bitmedi mi?',
      'Aklında dönüp duran bir şey mi var?', 'Bu saatte ne düşündürüyor seni?',
      'Gece sessizliği iyi mi geldi, ağır mı?', 'Yazsan biraz hafifler mi?',
      'Yarına kalabilecek bir şeyle mi uğraşıyorsun?', 'Gün sana yetmedi mi?',
      'Kendinle baş başa kalmak nasıl?', 'Buradaysan bir şeyler birikmiş olabilir.',
    ]],
    [5, 9, [
      'Güne nasıl uyandın?', 'Bugün aklındaki ilk şey ne?', 'Erken saatlerin tadı ayrı.',
      'Bir bardak suyla başlamaya ne dersin?', 'Bugün kendinden ne bekliyorsun?',
      'Acele etmeden başlayabilirsin.', 'Bugün tek bir şey bitse, hangisi olsun?',
      'Rüyandan aklında bir şey kaldı mı?', 'Kahvaltı için zaman ayırabildin mi?',
      'Sabahın sana iyi gelen yanı ne?', 'Yeni gün, temiz sayfa.',
    ]],
    [9, 12, [
      'En zor işi şimdi aradan çıkarabilir misin?', 'Günün nasıl gidiyor?',
      'Odaklanabiliyor musun?', 'Küçük bir adım da ilerlemedir.',
      'Su içmeyi atlama.', 'Listende bugün gerçekten önemli olan hangisi?',
      'Bir şeyi ertelemek üzere misin?', 'Omuzlarını bir gevşet.',
      'Başladığın işte neredesin?', 'Her şey aynı anda bitmek zorunda değil.',
      'Şu an neye ihtiyacın var?',
    ]],
    [12, 18, [
      'Öğle arası verebildin mi?', 'Enerjin nasıl?', 'Biraz hava almak iyi gelebilir.',
      'Bugün seni güldüren bir şey oldu mu?', 'Yorulduysan kısa bir mola hak ettin.',
      'Kalan işler gözünde mi büyüyor?', 'Şimdiye kadar yaptıklarını yazdın mı?',
      'Bir çay ya da kahve molası?', 'Sırada ne var?',
      'Kendine bugün nasıl davranıyorsun?', 'Yarım kalanlar yarın da yapılabilir.',
    ]],
    [18, 22, [
      'Günün nasıl geçti?', 'Bugünden aklında ne kaldı?', 'Kendine ayıracak vaktin var mı?',
      'Bugün neyi iyi yaptın?', 'İş ve dersi zihninde de kapatabildin mi?',
      'Birine haber vermek iyi gelir mi?', 'Akşam için sakin bir şey seç.',
      'Seni yoran neydi?', 'Bir sayfa kitap ya da bir bölüm dizi?',
      'Yapamadıkların için kendine yüklenme.', 'Bugüne tek kelime versen ne olurdu?',
    ]],
    [22, 24, [
      'Gün kapanırken içinde ne var?', 'Zihnin hâlâ çalışıyor mu?',
      'Yarın için aklında kalanı not al, sonra bırak.', 'Bugün seni en çok ne düşündürdü?',
      'Ekrana biraz ara vermek ister misin?', 'Kendine söylemek istediğin bir şey var mı?',
      'Bitmeyen işler yarın da orada olacak.', 'Bugün teşekkür ettiğin bir şey oldu mu?',
      'Yorgun musun, yoksa sadece dalgın mı?', 'İçinde kalan bir konuşma mı var?',
      'Bu gece nasıl dinlenmek istersin?',
    ]],
  ];

  // PERIODS ile aynı sırada İngilizce notlar
  const NOTES_EN = [
    ["Can't sleep?", 'Is your mind full?', 'Work not finished?', 'Something going round in your head?', 'What has you thinking at this hour?',
      'Is the night quiet in a good way, or a heavy one?', 'Would writing it down help?', 'Busy with something that can wait until tomorrow?',
      'Was the day not long enough?', 'How is it, being alone with yourself?', 'If you are here, something may have piled up.'],
    ['How did you wake up?', 'What is the first thing on your mind today?', 'Early hours have their own charm.', 'How about starting with a glass of water?',
      'What do you expect from yourself today?', 'You can start without rushing.', 'If only one thing got done today, which one?',
      'Do you remember anything from your dream?', 'Did you find time for breakfast?', 'What is good about your morning?', 'New day, clean page.'],
    ['Can you get the hardest task done now?', 'How is your day going?', 'Are you able to focus?', 'A small step is still progress.',
      'Do not skip your water.', 'Which item on your list really matters today?', 'About to put something off?', 'Relax your shoulders.',
      'Where are you with what you started?', 'Not everything has to finish at once.', 'What do you need right now?'],
    ['Did you get a lunch break?', 'How is your energy?', 'Some fresh air might help.', 'Did something make you laugh today?',
      'If you are tired, you have earned a short break.', 'Do the remaining tasks feel huge?', 'Have you written down what you did so far?',
      'A tea or coffee break?', 'What is next?', 'How are you treating yourself today?', 'What is left can be done tomorrow.'],
    ['How was your day?', 'What stayed with you from today?', 'Do you have time for yourself?', 'What did you do well today?',
      'Could you switch off from work and study?', 'Would it feel good to check in with someone?', 'Pick something calm for the evening.',
      'What tired you out?', 'A page of a book or an episode?', 'Go easy on yourself about what you did not do.', 'One word for today: what would it be?'],
    ['What is inside you as the day closes?', 'Is your mind still working?', 'Note what is on your mind for tomorrow, then let it go.',
      'What did you think about most today?', 'Fancy a little break from the screen?', 'Is there something you want to tell yourself?',
      'Unfinished work will still be there tomorrow.', 'Was there something you were grateful for today?', 'Tired, or just distracted?',
      'Is there a conversation still on your mind?', 'How would you like to rest tonight?'],
  ];

  function render() {
    const now = new Date();
    const h = now.getHours();
    const weekday = (now.getDay() + 6) % 7; // 0 = pazartesi
    const period = PERIODS.findIndex(([s, e]) => h >= s && h < e);
    const [start, end] = PERIODS[period];
    const notes = I18N.en ? NOTES_EN[period] : PERIODS[period][2];
    const title = h < 5 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : h < 22 ? 'İyi akşamlar' : 'İyi geceler';
    const name = Store.data.name.trim();
    document.getElementById('greeting').textContent = name ? `${t(title)}, ${name}` : t(title);
    document.getElementById('greeting-note').textContent = notes[(weekday * (end - start) + h - start) % notes.length];
  }

  return { render };
})();
