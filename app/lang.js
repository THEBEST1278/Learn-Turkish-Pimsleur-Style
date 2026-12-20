// The language this app teaches: Turkish. Everything the engine (app.js) needs to know about Turkish is here.
//
// The pronunciation guide is made here from the spelling, so there is nothing to look up: Turkish is
// written exactly as it is said, one letter for one sound. The guide spells each word with English
// letters, the stressed syllable in capitals: teşekkürler teh-shek-kewr-LER, nasılsınız NA-suhl-suh-nuhz.
//   c is j, ç is ch, ş is sh, j is zh; ı is uh, ü is ew (as in few), ö is er (as in her, with no r);
//   ğ is not said: it makes the vowel before it a little longer, and between e, i, ö, ü it is a light y.
// The stress is on the last syllable of most words, and stays there as endings are added
// (ev, evler, evlerde: ev, ev-LER, ev-ler-DEH). The exceptions are of three kinds, all handled below:
//   - words listed in STRESS: places (İstanbul is-TAN-bool), adverbs (şimdi SHEEM-dee), and a few more;
//   - endings that are never stressed, so the stress stays just before them: the not of verbs (gelme,
//     GEL-meh, don't come), -iyor's yor (geliyorum geh-LEE-yo-room), you-are and it-is endings
//     (yorgunsun yor-GOON-soon, you're tired), and the question word mi (said with the word before it);
//   - a name with an ending after an apostrophe keeps its own stress (İstanbul'da is-TAN-bool-da).
(function () {
  const VOW = 'aeıioöuüâîû';
  const FRONT = 'eiöüî';
  const isV = c => VOW.includes(c);
  // Turkish capitals: I is the capital of ı, İ of i.
  const lower = s => String(s).replace(/I/g, 'ı').replace(/İ/g, 'i').toLowerCase();
  const upper = s => String(s).replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();

  // Words stressed on another syllable than the last: the syllable, counted from the end.
  const STRESS = {
    // places and countries
    'istanbul': 2, 'ankara': 3, 'türkiye': 3, 'izmir': 2, 'antalya': 2, 'bursa': 2, 'trabzon': 2, 'kapadokya': 2,
    'avrupa': 2, 'amerika': 3, 'ingiltere': 3, 'londra': 2, 'almanya': 2, 'fransa': 2, 'italya': 2, 'ispanya': 2,
    'yunanistan': 4, 'efes': 2, 'ayasofya': 2, 'taksim': 2, 'kadıköy': 3, 'galata': 3, 'beyoğlu': 3, 'üsküdar': 3,
    'boğaziçi': 2, 'kanada': 3, 'meksika': 3, 'rusya': 2, 'japonya': 2, 'çin': 1, 'mısır': 2, 'pamukkale': 4,
    'karadeniz': 3, 'akdeniz': 3, 'eminönü': 3, 'beşiktaş': 3, 'karaköy': 3, 'bodrum': 2, 'konya': 2,
    // names
    'emre': 2, 'ahmet': 2, 'ayşe': 2, 'mehmet': 2, 'zeynep': 2, 'ali': 1, 'can': 1, 'deniz': 1, 'elif': 1, 'murat': 1,
    // adverbs, little words and greetings
    'şimdi': 2, 'yarın': 2, 'sonra': 2, 'belki': 2, 'nerede': 3, 'nereye': 3, 'nereden': 3, 'nereli': 3, 'nerelisin': 4,
    'nerelisiniz': 5, 'nasıl': 2, 'neden': 2, 'niye': 2, 'niçin': 2, 'hangi': 2, 'ama': 2, 'fakat': 2, 'ancak': 2,
    'evet': 2, 'hayır': 2, 'lütfen': 2, 'merhaba': 3, 'burada': 3, 'orada': 3, 'şurada': 3, 'burası': 3, 'orası': 3,
    'şurası': 3, 'buraya': 3, 'oraya': 3, 'buradan': 3, 'oradan': 3, 'şöyle': 2, 'böyle': 2, 'öyle': 2, 'bugün': 2,
    'yine': 2, 'bile': 2, 'sadece': 3, 'gerçekten': 2, 'maalesef': 3, 'efendim': 2, 'affedersiniz': 3, 'hepsi': 2,
    'kimse': 2, 'hiçbir': 2, 'herkes': 2, 'hemen': 2, 'çünkü': 2, 'sanki': 2, 'yani': 2, 'hani': 2, 'galiba': 3,
    'tabii': 3, 'mesela': 3, 'aslında': 3, 'özellikle': 2, 'genellikle': 2, 'tabi': 2, 'eyvah': 2, 'haydi': 2,
    'hadi': 2, 'aferin': 3, 'bazen': 2, 'daima': 3, 'henüz': 2, 'artık': 2, 'nasılsın': 3, 'nasılsınız': 4,
    'şey': 1, 'kadar': 2, 'önce': 2, 'beraber': 2, 'birlikte': 2, 'yukarı': 3, 'aşağı': 3, 'dışarı': 3, 'içeri': 3,
    'yukarıda': 4, 'aşağıda': 4, 'dışarıda': 4, 'içeride': 4, 'aynen': 2, 'kesinlikle': 3, 'biraz': 2, 'bazı': 2,
    'acaba': 3, 'tamam': 1, 'buyurun': 3, 'buyur': 2, 'nerde': 2, 'sağ': 1, 'güzel': 1, 'ayrıca': 3, 'bence': 2,
    'sence': 2, 'yoksa': 2, 'ondan': 2, 'bundan': 2, 'onun': 2, 'bunun': 2, 'şunun': 2, 'çoğu': 2, 'şimdiye': 3,
    'şimdilik': 3, 'hoşça': 2, 'bayağı': 3, 'gerçi': 2, 'ayrı': 2, 'neyse': 2, 'eğer': 2, 'çok': 1,
    'mutlaka': 3, 'hala': 2, 'hâlâ': 2, 'hiç': 1, 'nadiren': 3, 'nedense': 2,
    // languages and peoples in -ce, -ca (said with the stress before the ending)
    'türkçe': 2, 'ingilizce': 2, 'almanca': 2, 'fransızca': 2, 'ispanyolca': 2, 'rusça': 2, 'japonca': 2,
    'arapça': 2, 'italyanca': 2, 'çince': 2, 'yunanca': 2,
    // imperatives with -in, -yin (polite: come, look, say), stressed before the ending
    'gelin': 2, 'bakın': 2, 'söyleyin': 3, 'oturun': 3, 'bekleyin': 3, 'girin': 2, 'alın': 2, 'verin': 2,
    'durun': 2, 'yazın': 2, 'tekrarlayın': 3, 'gösterin': 3, 'getirin': 3, 'dinleyin': 3, 'yardım': 1,
    // you-are and to-be endings after another vowel, or negatives the rules miss
    'değilim': 2, 'değilsin': 2, 'değiliz': 2, 'değilsiniz': 3, 'değildir': 2, 'olmaz': 2, 'bilmem': 2,
    'yapma': 2, 'gitme': 2, 'gelme': 2, 'etme': 2, 'korkma': 2, 'üzülme': 2, 'merak': 1, 'kusura': 1,
    'bakma': 2, 'anlamam': 2, 'sevmem': 2, 'olmasın': 3, 'sönmeden': 3, 'iken': 2,
    // aorist (I usually do) with a person ending: the person ending is not stressed
    'ederim': 2, 'severim': 2, 'gelirim': 2, 'içerim': 2, 'yerim': 2, 'alırım': 2, 'okurum': 2, 'giderim': 2,
    'isterim': 2, 'çalışırım': 2, 'kalkarım': 2, 'yaparım': 2, 'bilirim': 2, 'konuşurum': 2, 'yüzerim': 2,
    'uyurum': 2, 'pişiririm': 2, 'dinlerim': 2, 'oynarım': 2, 'izlerim': 2, 'yazarım': 2, 'gezerim': 2,
    // I am, we are on a noun or adjective: the ending is not stressed
    'öğretmenim': 2, 'öğrenciyim': 2, 'doktorum': 2, 'mühendisim': 2, 'yorgunum': 2, 'açım': 2, 'hastayım': 2,
    'evliyim': 2, 'bekarım': 2, 'mutluyum': 2, 'iyiyim': 2, 'üzgünüm': 2, 'memnunum': 2, 'meşgulüm': 2,
    'amerikalıyım': 2, 'kanadalıyım': 2, 'ingilizim': 2, 'türküm': 2, 'emin': 1, 'eminim': 2, 'hazırım': 2,
    'buradayım': 2, 'yoldayım': 2, 'evdeyim': 2, 'işteyim': 2, 'susadım': 1, 'kızgınım': 2, 'heyecanlıyım': 2,
    'aşığım': 2, 'mimarım': 2, 'aşçıyım': 2, 'hemşireyim': 2, 'emekliyim': 2, 'yalnızım': 2, 'yaşındayım': 2,
    'üşüyorum': 3, 'vejetaryenim': 2, 'güzeldi': 2, 'harikaydı': 2,
    // more polite imperatives, aorists with a person ending, borrowed words and the days of the week
    'gidin': 2, 'dönün': 2, 'götürün': 2, 'kalın': 2, 'çağırın': 2, 'çıkarın': 2, 'edin': 2,
    'ararım': 2, 'atarım': 2, 'dilerim': 2, 'gideriz': 2, 'yapamam': 2, 'anlatsana': 3, 'buralarda': 4,
    'hangisi': 3, 'kesin': 1, 'kışın': 2, 'namaz': 1, 'ramazan': 1, 'taksi': 2, 'lira': 2, 'metro': 2,
    'metroyla': 3, 'pazartesi': 3, 'çarşamba': 2, 'perşembe': 2, 'cuma': 2, 'cumartesi': 3, 'iyiyiz': 2, 'yorgunuz': 2, 'hazırız': 2, 'evliyiz': 2, 'buradayız': 2, 'zengin': 1,
  };
  // Words said other than their letters suggest: the guide, syllables split with '-', stress in capitals,
  // then after | the same syllables as written.
  const SAID = {
    'saat': 'sa-AT|sa-at', 'ruh': 'rooh', 'allah': 'al-LAH|al-lah', 'inşallah': 'een-SHAL-lah|in-şal-lah',
    'maşallah': 'MA-shal-lah|ma-şal-lah', 'ağabey': 'a-BEE|ağa-bey', 'abi': 'a-BEE|a-bi', 'abla': 'AB-la|ab-la',
    'hanım': 'ha-NUHM|ha-nım', 'bey': 'bay', 'tabii': 'ta-BEE|ta-bii',
  };

  // ---- letters to sounds ----
  // Each sound: { s: the letters it is written with, v: is it a vowel, c: the letter }.
  function sounds(w) {
    const out = [];
    for (const c of w) {
      if (c === "'" || c === '’') { if (out.length) out[out.length - 1].s += c, out[out.length - 1].apos = true; continue; }
      out.push({ s: c, c, v: isV(c) });
    }
    return out;
  }
  // Syllables: one consonant between vowels starts the next syllable; of two or more, the last starts it
  // (Türk-çe, is-tan-bul). Two vowels side by side are two syllables (sa-at).
  function split(t) {
    const nuc = t.map((x, i) => (x.v ? i : -1)).filter(i => i >= 0);
    const cuts = [];
    for (let j = 0; j + 1 < nuc.length; j++) {
      const a = nuc[j], b = nuc[j + 1], n = b - a - 1;
      cuts.push(n === 0 ? b : b - 1);
    }
    return { cuts, nuc };
  }
  // Each sound in English letters.
  const CONS = { c: 'j', ç: 'ch', ş: 'sh', j: 'zh', y: 'y', ğ: '' };
  function spellVowel(t, k, end) {
    const c = t[k].c;
    if (c === 'e') return end ? 'eh' : 'e';
    if (c === 'â') return 'a';
    if (c === 'î') return 'ee';
    if (c === 'û') return 'oo';
    return { a: 'a', ı: 'uh', i: 'ee', o: 'o', ö: 'er', u: 'oo', ü: 'ew' }[c];
  }
  function spellCons(t, k) {
    const c = t[k].c;
    if (c === 'ğ') {
      const a = t[k - 1], b = t[k + 1];
      // between front vowels, a light y (değil deh-YEEL); after e before a consonant or at the end, y too (eğlence)
      if (a && a.v && FRONT.includes(a.c) && (!b || !b.v || FRONT.includes(b.c)) && a.c !== 'ö' && a.c !== 'ü') return 'y';
      if (a && a.v && b && b.v && FRONT.includes(a.c) && FRONT.includes(b.c)) return 'y';
      // after a, before a consonant or at the end: a long a (dağ daa, yağmur yaa-MOOR)
      if (a && a.c === 'a' && (!b || !b.v)) return 'a';
      return '';
    }
    // k and g before â: a little y after them (kâr kyar)
    if ('kg'.includes(c) && t[k + 1] && t[k + 1].c === 'â') return c + 'y';
    return CONS[c] !== undefined ? CONS[c] : c;
  }

  // Which syllable (counted from the start) is stressed: null for none (the question word mi).
  const Q = /^m[ıiuü](y[ıiuü][mz]|s[ıiuü]n|s[ıiuü]n[ıiuü]z|yd[ıiuü]|yd[ıiuü][mnk]|yd[ıiuü]n[ıiuü]z|ym[ıiuü]ş|yken)?$/;
  function syllableAt(cuts, letterIndex) {
    let s = 0;
    for (const c of cuts) if (letterIndex >= c) s++;
    return s;
  }
  function stressOf(w, t, cuts, n) {
    if (n < 2) return 0;
    if (Q.test(w)) return null;
    if (STRESS[w] != null) return Math.max(0, n - STRESS[w]);
    // a name before an apostrophe keeps its stress; the endings after it are not stressed
    const ap = t.findIndex(x => x.apos);
    if (ap >= 0) {
      const stemT = t.slice(0, ap + 1).map(x => ({ ...x, apos: false }));
      const stem = stemT.map(x => x.c).join('');
      const st = split(stemT);
      const s = stressOf(stem, stemT, st.cuts, st.nuc.length);
      return s == null ? 0 : s;
    }
    const letters = t.map(x => x.c).join('');
    let m;
    // -iyor (doing now): stressed just before yor; with the not of verbs (-mi-yor), just before the m
    if ((m = /(m)?[ıiuü]yor/.exec(letters))) {
      if (m[1] && m.index > 0) return Math.max(0, syllableAt(cuts, m.index) - 1);
      return syllableAt(cuts, m.index + (m[1] ? 1 : 0));
    }
    // the not of verbs before a tense: -me-di (didn't), -me-ye-cek (won't), -mez (doesn't), -me-li (must) is stressed on me
    if ((m = /m[ae]l[ıi]/.exec(letters)) && m.index > 1) return syllableAt(cuts, m.index);
    if ((m = /m[ae](d[ıi]|y[ae]c[ae][kğ]|z|y[ıi]n|s[ıiuü]n)/.exec(letters)) && m.index > 1 && cuts.length) {
      return Math.max(0, syllableAt(cuts, m.index) - 1);
    }
    // you-are and it-is endings are not stressed: the stem keeps its stress (yorgun-sun, nasıl-sınız)
    if ((m = /(s[ıiuü]n[ıiuü]z|s[ıiuü]n|d[ıiuü]r|y[ıiuü][mz])$/.exec(letters)) && m.index > 1) {
      const stemT = t.slice(0, m.index);
      if (m[1][0] === 'y' && !stemT[stemT.length - 1].v) { /* -yım needs a vowel before it */ } else {
        const stem = stemT.map(x => x.c).join('');
        const st = split(stemT);
        if (st.nuc.length) { const s = stressOf(stem, stemT, st.cuts, st.nuc.length); return s == null ? 0 : s; }
      }
    }
    return n - 1;
  }

  function syllablesOf(word) {
    const w = lower(word).replace(/[’]/g, "'");
    const bare = w.replace(/'/g, '');
    if (SAID[bare]) {
      const [guide, letters] = SAID[bare].split('|');
      const g = guide.split('-'), l = (letters || bare).split('-');
      let pos = 0;
      return g.map((s, i) => {
        const ch = g.length === 1 ? word : word.slice(pos, pos + l[i].length);
        pos += (l[i] || '').length;
        return { ch, text: s.toLowerCase(), stressed: g.length < 2 || s !== s.toLowerCase() };
      });
    }
    const t = sounds(w);
    const { cuts, nuc } = split(t);
    if (!nuc.length) return [{ ch: word, text: t.map((x, k) => spellCons(t, k)).join(''), stressed: true }];
    const bounds = [0, ...cuts, t.length];
    const st = stressOf(bare, t, cuts, nuc.length);
    const out = [];
    let pos = 0;
    for (let j = 0; j + 1 < bounds.length; j++) {
      let text = '';
      for (let k = bounds[j]; k < bounds[j + 1]; k++) text += t[k].v ? spellVowel(t, k, k === t.length - 1) : spellCons(t, k);
      const letters = t.slice(bounds[j], bounds[j + 1]).map(x => x.s).join('');
      out.push({ ch: word.slice(pos, pos + letters.length), text, stressed: st != null && j === st });
      pos += letters.length;
    }
    return out;
  }
  // One word in the guide: its syllables joined with hyphens, the stressed one in capitals.
  function word(wd) {
    if (!/[a-zçğıöşüâîû]/i.test(lower(wd))) return wd;
    const parts = wd.split('-').filter(Boolean).map(p => {
      const s = syllablesOf(p);
      return s.map(x => (s.length > 1 && x.stressed ? x.text.toUpperCase() : x.text)).filter(Boolean).join('-');
    });
    return parts.join(' ');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/tr.py reads this list too.
  const NAMES = ['emre', 'elif', 'ahmet', 'ayşe', 'mehmet', 'zeynep', 'ali', 'can', 'deniz', 'murat', 'türkiye', 'istanbul',
    'ankara', 'izmir', 'antalya', 'bursa', 'trabzon', 'kapadokya', 'avrupa', 'amerika', 'ingiltere', 'londra', 'almanya',
    'efes', 'ayasofya', 'taksim', 'kadıköy', 'galata', 'beyoğlu', 'üsküdar', 'boğaziçi', 'kanada', 'türk', 'türkçe',
    'ingilizce', 'allah', 'karadeniz', 'akdeniz', 'eminönü', 'beşiktaş', 'karaköy', 'bodrum', 'konya', 'pamukkale',
    'ramazan', 'bayram', 'kurban', 'cumhuriyet', 'atatürk', 'tanrı', 'mısır', 'japonya', 'rusya', 'fransa', 'italya',
    'ispanya', 'yunanistan', 'meksika', 'çin'];
  const LET = 'A-Za-zÇçĞğİıÖöŞşÜüÂâÎîÛû';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'tr',
    bcp47: 'tr-TR',
    name: 'Turkish',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Ahmet and Emel, until native
    // recordings replace them).
    speakers: { male: 'Emre', female: 'Elif' },
    testPhrase: 'Merhaba! Nasılsınız?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation (and with î, â, û as i, a, u).
    speechNorm: s => lower(s).replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u').replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-turkish-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ş']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: the Turkish letters English does not have, and the sounds they spell.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', harmony: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letter spells this sound? Picture it.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Turkish sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÇĞİÖŞÜ]/.test(w) && !NAMES.includes(bare) && !/^[A-Z]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word, for the Stress page: [{ ch, text, stressed }] (ch as written, text in the guide).
    syllables(w) { return syllablesOf(w); },
    word,

    // Turkish does not change for a man or a woman, speaking or spoken to. The forms below are kept for
    // the learner's own name in the lessons ({Emre|Elif}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
