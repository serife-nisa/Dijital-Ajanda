// Soru kartı: her sorunun cevabı ayrı saklanır ve sonradan değiştirilebilir.
const Questions = (() => {
  const $ = (id) => document.getElementById(id);

  // Ekranda gösterilen metin; cevaplar her dilde Türkçe soru anahtarıyla saklanır.
  const shown = (i) => (I18N.en ? QUESTIONS_EN[i] : QUESTIONS[i]);
  const index = () => (Store.data.questionIndex + QUESTIONS.length) % QUESTIONS.length;

  function renderSaved() {
    const saved = QUESTIONS.map((q, i) => ({ ...q, i, answer: Store.data.answers[q.text] }))
      .filter((q) => q.answer)
      .sort((a, b) => b.answer.date.localeCompare(a.answer.date));
    $('question-count').textContent = t('{a} / {b} soru cevaplandı', { a: saved.length, b: QUESTIONS.length });
    $('answers').replaceChildren(...saved.map((q) => {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      const text = document.createElement('p');
      const edit = document.createElement('button');
      summary.textContent = shown(q.i).text;
      text.textContent = q.answer.text;
      edit.className = 'link';
      edit.textContent = t('Düzenle');
      edit.onclick = () => { go(q.i); $('answer').focus(); };
      details.append(summary, text, edit);
      return details;
    }));
  }

  function render() {
    const q = QUESTIONS[index()];
    $('question-category').textContent = shown(index()).category;
    $('question-text').textContent = shown(index()).text;
    $('answer').value = Store.data.answers[q.text]?.text ?? '';
    renderSaved();
  }

  function go(i) { Store.data.questionIndex = i; Store.save(); render(); }

  function init() {
    $('question-prev').onclick = () => go(index() - 1);
    $('question-next').onclick = () => go(index() + 1);
    $('question-random').onclick = () => {
      const open = QUESTIONS.map((q, i) => i).filter((i) => i !== index() && !Store.data.answers[QUESTIONS[i].text]);
      if (open.length) go(open[Math.floor(Math.random() * open.length)]);
    };
    // Yazdıkça kaydedilir.
    $('answer').oninput = () => {
      const { text } = QUESTIONS[index()];
      const value = $('answer').value;
      if (value.trim()) Store.data.answers[text] = { text: value, date: Store.todayKey() };
      else delete Store.data.answers[text];
      Store.save();
      renderSaved();
    };
    render();
  }

  return { init };
})();
