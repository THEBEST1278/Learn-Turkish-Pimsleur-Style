// Stress and tricky sounds of Turkish, for the Stress page (Sounds › Stress), Listen › Hear the stress
// and Listen › Tricky sounds.
//
// Most Turkish words are stressed on the last syllable, and as endings are added the stress moves along
// to the new last one: EV, ev-LER, ev-ler-DE. The exceptions are of three kinds: places and many little
// words (is-TAN-bul, MER-ha-ba, NE-re-de); endings that are never stressed, so the stress stays just
// before them (GEL-me, don't come; ge-LI-yor, he is coming); and a name with an ending after an
// apostrophe, which keeps its own stress. Turkish stress is lighter than English: a little higher, not
// much louder. The guide shows the stressed syllable in capitals.
//
//   check(word)        the stress of a word: its syllables, which one is stressed, and how it is said
//   CHART              words of two, three and four syllables, by stressed syllable
//   CONTRASTS          words whose stress moves (or stays) as they grow, for the Stress page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // The patterns are the stressed syllable, counted from the start. The ear drill asks which syllable
  // of the word it is (BY_SYLLABLE): one button per syllable.
  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Stress on the 1st', 2: 'Stress on the 2nd', 3: 'Stress on the 3rd', 4: 'Stress on the 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'first-syllable', 2: 'second-syllable', 3: 'third-syllable', 4: 'fourth-syllable' };
  const TONE_HOW = { 1: 'the first syllable is the strong one', 2: 'the second syllable is the strong one', 3: 'the third syllable is the strong one', 4: 'the fourth syllable is the strong one' };
  // A little drawing for each: a line with a peak at the stressed syllable.
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // The stress of a word. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^A-Za-zÇçĞğİıÖöŞşÜüÂâÎîÛû'’]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (k < 0) k = n - 1;
    const syls = parts.map((s, i) => ({ ch: s.ch || s.text, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(k + 1);
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const regular = n < 2 || k === n - 1;
    a.why = n < 2
      ? 'One syllable: nothing to choose, it is the stressed one.'
      : `${n} syllables (${syls.map(s => s.ch).join('·')}): the stress is on the ${ORD[k + 1]}, ${syls[k].ch}. ` +
        (regular ? 'The last, as in most Turkish words.' : 'Not the last: a place, a little word, or an ending that is never stressed.') +
        ` Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables', '4 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'stress first' },
      { key: '2', label: '2nd', sub: 'stress second' },
      { key: '3', label: '3rd', sub: 'stress third' },
      { key: '4', label: '4th', sub: 'stress fourth' },
    ],
    rows: {
      '2 syllables': { 1: [W('şimdi', null, 'now'), W('lütfen', null, 'please')], 2: [W('kitap', null, 'a book'), W('güzel', null, 'beautiful')], 3: [], 4: [] },
      '3 syllables': { 1: [W('merhaba', null, 'hello'), W('nerede', null, 'where?')], 2: [W('İstanbul', null, 'Istanbul'), W('geliyor', null, 'he is coming')], 3: [W('kitaplar', null, 'books'), W('arkadaş', null, 'a friend')], 4: [] },
      '4 syllables': { 1: [W('nasılsınız', null, 'how are you?')], 2: [W('geliyorum', null, "I'm coming"), W('Amerika', null, 'America')], 3: [W('Kapadokya', null, 'Cappadocia')], 4: [W('teşekkürler', null, 'thanks'), W('kitaplarda', null, 'in books')] },
    },
  };

  // Words whose stress moves along as they grow, or stays where it was. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'ev', title: 'ev, evler, evlerde', note: 'A house, houses, in houses: EV, ev-LER, ev-ler-DE. Each new ending takes the stress.', words: [W('ev', null, 'a house'), W('evler', null, 'houses'), W('evlerde', null, 'in houses')] },
    { key: 'gelmiyor', title: 'geliyor, gelmiyor', note: 'He is coming: ge-LI-yor. He is not coming: GEL-mi-yor. The not, -me or -mi, is never stressed, and pulls the stress to the syllable before it.', words: [W('geliyor', null, 'he is coming'), W('gelmiyor', null, 'he is not coming')] },
    { key: 'ankara', title: 'Ankara, Ankaralı', note: 'The city: AN-ka-ra, stressed at the start like most places. Someone from Ankara: an-ka-ra-LI, an ordinary word again, stressed at the end.', words: [W('Ankara', null, 'Ankara'), W('Ankaralı', null, 'someone from Ankara')] },
    { key: 'nerede', title: 'nerede, neredesin', note: 'Where: NE-re-de. Where are you: NE-re-de-sin. The you-are ending, -sin, never takes the stress.', words: [W('nerede', null, 'where?'), W('neredesin', null, 'where are you?')] },
    { key: 'istanbul', title: 'İstanbul, İstanbul’da', note: 'is-TAN-bul, and is-TAN-bul-da, in Istanbul: after the apostrophe, the ending does not take the stress.', words: [W('İstanbul', null, 'Istanbul'), W('İstanbul’da', null, 'in Istanbul')] },
    { key: 'geliyor', title: 'geliyor, geliyorum', note: 'He is coming: ge-LI-yor. I am coming: ge-LI-yo-rum. The -yor ending keeps the stress just before it.', words: [W('geliyor', null, 'he is coming'), W('geliyorum', null, "I'm coming")] },
    { key: 'yorgun', title: 'yorgun, yorgunum', note: 'Tired: yor-GUN. I am tired: yor-GUN-um. I am, -um, is never stressed.', words: [W('yorgun', null, 'tired'), W('yorgunum', null, "I'm tired")] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Stress page, one card each.
  const CHANGES = [
    { key: 'last', title: 'The last syllable', note: 'Most Turkish words are stressed there: ki-TAP, gü-ZEL, te-şek-kür-LER. As endings are added, the stress moves to the new end.',
      words: [W('kitap', null, 'a book'), W('kitaplar', null, 'books'), W('güzel', null, 'beautiful'), W('teşekkürler', null, 'thanks')] },
    { key: 'places', title: 'Places and little words', note: 'Names of places, and many little words like now, where and but, are stressed near the start: AN-ka-ra, is-TAN-bul, ŞİM-di, NE-re-de, A-ma.',
      words: [W('Ankara', null, 'Ankara'), W('İstanbul', null, 'Istanbul'), W('şimdi', null, 'now'), W('nerede', null, 'where?')] },
    { key: 'not', title: 'The not of verbs', note: 'The not, -me or -ma, is never stressed, and the stress falls just before it: an-LA-ma-dım, I didn’t understand; GEL-mi-yor, he is not coming.',
      words: [W('anlamadım', null, "I didn't understand"), W('bilmiyorum', null, "I don't know"), W('gitmedim', null, "I didn't go"), W('olmaz', null, "it won't do")] },
    { key: 'mi', title: 'The question word mi', note: 'Mi, mı, mu and mü are written apart, but said with the word before them, and the stress falls on that word: gü-ZEL mi? is it nice?',
      words: [W('Güzel mi?', null, 'is it nice?'), W('Var mı?', null, 'is there any?'), W('Doğru mu?', null, 'is it true?')] },
    { key: 'soft-g', title: 'ğ is not said', note: 'The soft g only lengthens the vowel before it: dağ is daa, soğuk so-OOK, yağmur ya-MOOR. Between e, i, ö, ü it is a light y: değil, deh-YEEL.',
      words: [W('dağ', null, 'a mountain'), W('soğuk', null, 'cold'), W('yağmur', null, 'rain'), W('değil', null, 'is not')] },
    { key: 'c', title: 'c is j', note: 'Always: cami, a mosque, is ja-MEE; cuma, Friday, JOO-ma; ceket, a jacket, je-KET. The ch sound is spelled ç.',
      words: [W('cami', null, 'a mosque'), W('cuma', null, 'Friday'), W('çocuk', null, 'a child'), W('gece', null, 'night')] },
    { key: 'double', title: 'Double letters are held', note: 'Two of the same letter are said longer: anne, mother, is an-NE, held on the n; elli, fifty, el-Lİ. Hear it against ana, a mother (old word), with one n.',
      words: [W('anne', null, 'a mother'), W('elli', null, 'fifty'), W('teşekkür', null, 'thanks'), W('ana', null, 'mother (old); main')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'kir', kind: 'ii', title: 'kır or kir', words: [W('kır', null, 'the countryside'), W('kir', null, 'dirt')] },
    { key: 'kil', kind: 'ii', title: 'kıl or kil', words: [W('kıl', null, 'a hair'), W('kil', null, 'clay')] },
    { key: 'ol', kind: 'oo', title: 'ol or öl', words: [W('ol', null, 'be! become!'), W('öl', null, 'die!')] },
    { key: 'kor', kind: 'oo', title: 'kor or kör', words: [W('kor', null, 'an ember'), W('kör', null, 'blind')] },
    { key: 'uc', kind: 'uu', title: 'uç or üç', words: [W('uç', null, 'a tip; fly!'), W('üç', null, 'three')] },
    { key: 'kul', kind: 'uu', title: 'kul or kül', words: [W('kul', null, 'a servant'), W('kül', null, 'ash')] },
    { key: 'cam', kind: 'cc', title: 'cam or çam', words: [W('cam', null, 'glass'), W('çam', null, 'a pine tree')] },
    { key: 'can', kind: 'cc', title: 'can or çan', words: [W('can', null, 'life, soul'), W('çan', null, 'a bell')] },
    { key: 'kas', kind: 'ss', title: 'kas or kaş', words: [W('kas', null, 'a muscle'), W('kaş', null, 'an eyebrow')] },
    { key: 'sis', kind: 'ss', title: 'sis or şiş', words: [W('sis', null, 'fog'), W('şiş', null, 'a skewer; swollen')] },
    { key: 'el', kind: 'ea', title: 'el or al', words: [W('el', null, 'a hand'), W('al', null, 'take!')] },
    { key: 'kel', kind: 'ea', title: 'kel or kal', words: [W('kel', null, 'bald'), W('kal', null, 'stay!')] },
  ];
  const KINDS = { ii: 'ı or i', oo: 'o or ö', uu: 'u or ü', cc: 'c or ç', ss: 's or ş', ea: 'e or a' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
