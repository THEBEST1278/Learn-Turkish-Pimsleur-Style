// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Turkish builds words by adding endings to a root, one after another, and never changes the root:
// göz, an eye; gözlük, glasses (eye-thing); gözlükçü, an optician (glasses-person). Once you know the
// endings, long words come apart. Many everyday words also came from Arabic, Persian, Italian and Greek.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Turkish, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// The stories are the ones Turkish teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'kahvaltı': { en: 'breakfast', parts: [['kahve', null, 'coffee'], ['altı', null, 'under, below']], note: 'Under the coffee: what you eat before the coffee, to line your stomach.' },
  'günaydın': { en: 'good morning', parts: [['gün', null, 'day, sun'], ['aydın', null, 'bright']], note: 'The day is bright. The same aydın as in aydınlık, brightness.' },
  'merhaba': { en: 'hello', parts: [['marhaban', 'MAR-ha-ban', 'Arabic: welcome, room and ease']], note: 'From the Arabic welcome: you have arrived where there is room for you.' },
  'teşekkür': { en: 'thanks', parts: [['tashakkur', 'ta-SHAK-koor', 'Arabic: giving thanks']], note: 'Teşekkür ederim: I make thanks. Sağ ol, the Turkish word for it, means be healthy.' },
  'kahve': { en: 'coffee', parts: [['qahwa', 'KAH-wa', 'Arabic: coffee']], note: 'From Turkish it went on to Italian caffè, and so to English coffee.' },
  'kardeşim': { en: 'my brother, my sister', parts: [['karın', null, 'a belly'], ['-daş', null, 'sharing']], note: 'Kardeş: one who shared the same belly. Arkadaş, a friend, is one who shares your back: arka, the back.' },
  'arkadaşım': { en: 'my friend', parts: [['arka', null, 'the back'], ['-daş', null, 'sharing'], ['-ım', null, 'my']], note: 'A friend: one who has your back.' },
  'pazartesi': { en: 'Monday', parts: [['pazar', null, 'Sunday, market day'], ['ertesi', null, 'the day after']], note: 'The day after Sunday. Cumartesi, Saturday, is the day after cuma, Friday.' },
  'cumartesi': { en: 'Saturday', parts: [['cuma', null, 'Friday'], ['ertesi', null, 'the day after']] },
  'cuma': { en: 'Friday', parts: [['jumu‘a', 'JOO-moo-a', 'Arabic: the gathering']], note: 'The day of the gathering for Friday prayers.' },
  'çarşamba': { en: 'Wednesday', parts: [['chahar', 'cha-HAR', 'Persian: four'], ['shanbe', 'SHAN-beh', 'Persian: a day of the week']], note: 'The fourth day, counted from Saturday. Perşembe, Thursday, is the fifth.' },
  'perşembe': { en: 'Thursday', parts: [['panj', 'panj', 'Persian: five'], ['shanbe', 'SHAN-beh', 'Persian: a day of the week']] },
  'eczane': { en: 'a pharmacy', parts: [['ecza', null, 'medicines (Arabic)'], ['hane', null, 'a house (Persian)']], note: 'The house of medicines. Hastane, a hospital, is the house of the ill; postane, the house of the post.' },
  'hastane': { en: 'a hospital', parts: [['hasta', null, 'ill, a patient'], ['hane', null, 'a house (Persian)']] },
  'postane': { en: 'a post office', parts: [['posta', null, 'the post'], ['hane', null, 'a house (Persian)']] },
  'öğretmen': { en: 'a teacher', parts: [['öğret-', null, 'teach'], ['-men', null, 'one who does it']], note: 'Öğren- is to learn; add -t and it becomes to teach (to make learn). Öğrenci, a student, is one who learns.' },
  'öğrenciyim': { en: "I'm a student", parts: [['öğren-', null, 'learn'], ['-ci', null, 'one who does it'], ['-yim', null, 'I am']] },
  'dolmuş': { en: 'a shared minibus', parts: [['dol-', null, 'fill up'], ['-muş', null, 'has (been)']], note: 'Literally: it has filled up. It leaves when every seat is taken.' },
  'bankamatik': { en: 'a cash machine', parts: [['banka', null, 'a bank'], ['otomatik', null, 'automatic']], note: 'Bank and automatic, run together.' },
  'görüşürüz': { en: 'see you', parts: [['gör-', null, 'see'], ['-üş', null, 'each other'], ['-ür', null, '(will, usually)'], ['-üz', null, 'we']], note: 'We will see each other: four pieces, one word.' },
  'tavla': { en: 'backgammon', parts: [['tavola', 'TA-vo-la', 'Italian: a board, a table']], note: 'From the Italian of the merchants of Venice and Genoa, like vapur, a steamer, and banyo, a bath.' },
  'vapur': { en: 'a ferry', parts: [['vapore', 'va-PO-reh', 'Italian: steam']], note: 'A steamer: the first ferries across the Bosphorus ran on steam.' },
  'kilise': { en: 'a church', parts: [['ekklesia', 'ek-KLEE-see-a', 'Greek: an assembly']], note: 'The same Greek word as French église and Spanish iglesia.' },
  'boğaz': { en: 'a throat; the Bosphorus', parts: [['boğaz', null, 'a throat']], note: 'The narrow sea through the middle of Istanbul is the throat. Boğazım ağrıyor: my throat hurts.' },
  'kayboldum': { en: "I'm lost", parts: [['kayıp', null, 'lost'], ['ol-', null, 'become'], ['-dum', null, 'I did']], note: 'I became lost.' },
};

// Families of words that share a root or an ending: once you know it, you can guess the word.
window.ROOTS = [
  { root: '-cı, -ci', en: 'one who does it, or sells it', note: 'The vowel follows the word: -cı, -ci, -cu, -cü, and -çı after a hard sound.', words: [['simitçi', null, 'a simit seller'], ['kahveci', null, 'a coffee maker, a coffee house'], ['işçi', null, 'a worker'], ['bostancı', null, 'a gardener']] },
  { root: '-lı, -li', en: 'with, having; from', words: [['şekerli', null, 'with sugar, sweet'], ['güneşli', null, 'sunny: with sun'], ['lezzetli', null, 'delicious: with taste'], ['Amerikalı', null, 'an American: from America']] },
  { root: '-sız, -siz', en: 'without', words: [['şekersiz', null, 'without sugar'], ['susuz', null, 'without water'], ['parasız', null, 'without money; free'], ['işsiz', null, 'without work, unemployed']] },
  { root: '-lık, -lik', en: 'a thing for it; the state of being it', words: [['gözlük', null, 'glasses: eye-thing'], ['tuzluk', null, 'a salt cellar'], ['güzellik', null, 'beauty'], ['yanlışlık', null, 'a mistake: wrongness']] },
  { root: 'gör', en: 'seeing', words: [['görmek', null, 'to see'], ['görüşürüz', null, 'see you: we will see each other'], ['görüşmek', null, 'to meet, to talk'], ['görünüş', null, 'a look, an appearance']] },
  { root: 'bil', en: 'knowing', words: [['bilmek', null, 'to know'], ['bilmiyorum', null, "I don't know"], ['bilgi', null, 'knowledge, information'], ['bilgisayar', null, 'a computer: knowledge-counter']] },
  { root: 'öğren, öğret', en: 'learning, teaching', words: [['öğrenmek', null, 'to learn'], ['öğretmek', null, 'to teach'], ['öğrenci', null, 'a student'], ['öğretmen', null, 'a teacher']] },
  { root: 'iş', en: 'work', words: [['iş', null, 'work, a job'], ['işçi', null, 'a worker'], ['işsiz', null, 'unemployed'], ['iş yeri', null, 'a workplace']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
