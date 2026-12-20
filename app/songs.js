// Songs for the Song tab. Only words that are free to use: a stress chant written for this app, two
// traditional songs everyone in Turkey knows (the lullaby Dandini dandini and the old Istanbul song
// Üsküdar'a gider iken), and the first verse of the national anthem, İstiklal Marşı, by Mehmet Akif
// Ersoy (1921; he died in 1936). (A modern song needs its writer's permission; one without it can still
// be "words only", with sections: [], teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Turkish), en (meaning), gloss: [English, Turkish] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'stress',
    title: 'Vurgu hep sonda',
    titleEn: 'The stress chant',
    artist: 'A stress chant · written for this app',
    source: '',
    video: '',
    about: 'Turkish puts the stress on the last syllable, and as endings are added the stress moves along to the new last one. Say each word and tap the table on the stressed syllable: EV, ev-LER, ev-ler-DE.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'Ev, evler, evlerde', en: 'a house, houses, in houses', gloss: [['a house', 'Ev'], ['houses', 'evler'], ['in houses', 'evlerde']] },
        { th: 'Göz, gözler, gözlerde', en: 'an eye, eyes, in the eyes', gloss: [['an eye', 'Göz'], ['eyes', 'gözler'], ['in the eyes', 'gözlerde']] },
        { th: 'Kitap, kitaplar, kitaplarda', en: 'a book, books, in books', gloss: [['a book', 'Kitap'], ['books', 'kitaplar'], ['in books', 'kitaplarda']] },
        { th: 'Çocuk, çocuklar, çocuklarla', en: 'a child, children, with children', gloss: [['a child', 'Çocuk'], ['children', 'çocuklar'], ['with children', 'çocuklarla']] },
        { th: 'Vurgu hep sonda!', en: 'the stress is always at the end!', gloss: [['the stress', 'Vurgu'], ['always', 'hep'], ['at the end', 'sonda']] },
      ] },
    ],
    words: [
      { id: 'song-stress', en: 'stress (on a syllable)', th: 'Vurgu' },
      { id: 'song-always', en: 'always', th: 'Hep' },
      { id: 'song-at-end', en: 'at the end', th: 'Sonda' },
    ],
    more: [
      { id: 'song-eye', en: 'an eye', th: 'Göz' },
    ],
  },
  {
    id: 'dandini',
    title: 'Dandini dandini dastana',
    titleEn: 'Dandini, the lullaby',
    artist: 'A Turkish lullaby · traditional',
    source: '',
    video: '',
    about: 'The lullaby every Turkish child falls asleep to. Its first line is sounds, rocking the cradle; then calves have got into the vegetable garden, and the gardener is asked to chase them out before they eat the cabbage.',
    sections: [
      { name: 'Song', lines: [
        { th: 'Dandini dandini dastana', en: 'dandini, dandini, dastana (rocking sounds)', gloss: [['dandini, dandini', 'Dandini dandini'], ['dastana', 'dastana']] },
        { th: 'Danalar girmiş bostana', en: 'the calves have got into the garden', gloss: [['the calves', 'Danalar'], ['have got into', 'girmiş'], ['the garden', 'bostana']] },
        { th: 'Kov bostancı danayı', en: 'gardener, chase the calf away', gloss: [['chase away', 'Kov'], ['gardener', 'bostancı'], ['the calf', 'danayı']] },
        { th: 'Yemesin lahanayı', en: 'so it does not eat the cabbage', gloss: [['so it does not eat', 'Yemesin'], ['the cabbage', 'lahanayı']] },
      ] },
    ],
    words: [
      { id: 'song-calves', en: 'calves', th: 'Danalar' },
      { id: 'song-garden', en: 'into the vegetable garden', th: 'Bostana' },
      { id: 'song-chase', en: 'chase away! (to a friend)', th: 'Kov' },
    ],
    more: [
      { id: 'song-cabbage', en: 'the cabbage', th: 'Lahanayı' },
    ],
  },
  {
    id: 'uskudar',
    title: 'Üsküdar’a gider iken',
    titleEn: 'On the Way to Üsküdar',
    artist: 'An Istanbul folk song · traditional',
    source: '',
    video: '',
    about: 'An old song of Istanbul, sung in Turkey and all over the Balkans: on the way to Üsküdar, on the Asian shore, it rained, and the clerk’s long coat got muddy. Its Turkish is a hundred and fifty years old: kâtip, a clerk, and setre, a frock coat, are words from that time.',
    sections: [
      { name: 'Verse', lines: [
        { th: 'Üsküdar’a gider iken aldı da bir yağmur', en: 'on the way to Üsküdar, it started to rain', gloss: [['on the way', 'gider iken'], ['to Üsküdar', 'Üsküdar’a'], ['it started', 'aldı da'], ['to rain', 'bir yağmur']] },
        { th: 'Kâtibimin setresi uzun, eteği çamur', en: "my clerk's coat is long, its hem is mud", gloss: [["my clerk's", 'Kâtibimin'], ['coat', 'setresi'], ['is long', 'uzun'], ['its hem', 'eteği'], ['is mud', 'çamur']] },
        { th: 'Kâtip uykudan uyanmış, gözleri mahmur', en: 'the clerk has woken up, his eyes are sleepy', gloss: [['the clerk', 'Kâtip'], ['has woken up', 'uyanmış'], ['from sleep', 'uykudan'], ['his eyes', 'gözleri'], ['are sleepy', 'mahmur']] },
        { th: 'Kâtip benim, ben kâtibin, el ne karışır', en: "the clerk is mine, I am the clerk's: what business is it of strangers", gloss: [['the clerk', 'Kâtip'], ['is mine', 'benim'], ['I', 'ben'], ["am the clerk's", 'kâtibin'], ['what business is it', 'ne karışır'], ['of strangers', 'el']] },
      ] },
    ],
    words: [
      { id: 'song-on-the-way', en: 'while going', th: 'Gider iken' },
      { id: 'song-clerk', en: 'a clerk, a secretary (an old word)', th: 'Kâtip' },
      { id: 'song-mud', en: 'mud', th: 'Çamur' },
    ],
    more: [
      { id: 'song-woke', en: 'has woken up', th: 'Uyanmış' },
      { id: 'song-sleepy', en: 'sleepy, heavy-eyed', th: 'Mahmur' },
    ],
  },
  {
    id: 'istiklal',
    title: 'İstiklal Marşı',
    titleEn: 'The Independence March',
    artist: 'The national anthem of Turkey · Mehmet Akif Ersoy, 1921',
    source: '',
    video: '',
    about: 'Turkey’s national anthem, written in 1921 during the War of Independence. Schoolchildren sing this first verse every Monday morning: do not fear, the red flag will not fade. Its words are older and grander than everyday Turkish.',
    sections: [
      { name: 'First verse', lines: [
        { th: 'Korkma, sönmez bu şafaklarda yüzen al sancak', en: 'do not fear: the red flag waving in these dawns will not fade', gloss: [['do not fear', 'Korkma'], ['will not fade', 'sönmez'], ['waving', 'yüzen'], ['in these dawns', 'bu şafaklarda'], ['the red flag', 'al sancak']] },
        { th: 'Sönmeden yurdumun üstünde tüten en son ocak', en: 'before the last hearth burning in my homeland goes out', gloss: [['before goes out', 'Sönmeden'], ['the last', 'en son'], ['hearth', 'ocak'], ['burning', 'tüten'], ['in my homeland', 'yurdumun üstünde']] },
        { th: 'O benim milletimin yıldızıdır, parlayacak', en: 'it is the star of my nation, and it will shine', gloss: [['it', 'O'], ['is the star', 'yıldızıdır'], ['of my nation', 'benim milletimin'], ['it will shine', 'parlayacak']] },
        { th: 'O benimdir, o benim milletimindir ancak', en: 'it is mine, and it belongs only to my nation', gloss: [['it', 'O'], ['is mine', 'benimdir'], ['it', 'o'], ['belongs', 'milletimindir'], ['to my nation', 'benim'], ['only', 'ancak']] },
      ] },
    ],
    words: [
      { id: 'song-dont-fear', en: "don't be afraid (to a friend)", th: 'Korkma' },
      { id: 'song-flag', en: 'the red flag (an old, grand word)', th: 'Al sancak' },
      { id: 'song-nation', en: 'of my nation', th: 'Milletimin' },
    ],
    more: [
      { id: 'song-star', en: 'it is the star', th: 'Yıldızıdır' },
      { id: 'song-will-shine', en: 'it will shine', th: 'Parlayacak' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
