// Turkish sounds and spelling, for the Sounds tab. Turkish uses the Latin alphabet, with six letters of its
// own (ç ğ ı ö ş ü) and a few that do something else than in English: c is j, j is zh. Every letter has one
// sound, always, so once you know them Turkish is said exactly as it is written. Its vowels also go in
// pairs and fours (vowel harmony): the endings change their vowel to match the word. Each card teaches a
// sound: hear it, say it, and know which letters spell it.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Turkish voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'harmony' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Vowels',
        items: [
          S('a', 'vowel', 'a', 'ana', 'a', 'A is a, as in father, short and clear. Turkish vowels never glide: they stay the same from start to end', ex('Araba nerede?', "Where's the car?"), ['a']),
          S('e', 'vowel', 'e', 'ev', 'e', 'E is e, as in bed, even at the end of a word: anne, mother, is an-NEH', ex('Evet, evde.', "Yes, at home."), ['e']),
          S('i', 'vowel', 'i', 'iki', 'ee', 'I with a dot is ee, as in see, but short. Its capital keeps the dot: İ', ex('İki çay.', 'Two teas.'), ['i']),
          S('o', 'vowel', 'o', 'on', 'o', 'O is o, as in British hot, with rounded lips. Never oh', ex('Oda çok güzel.', 'The room is very nice.'), ['o']),
          S('u', 'vowel', 'u', 'su', 'oo', 'U is oo, as in food, but short', ex('Su, lütfen.', 'Water, please.'), ['u']),
        ],
      },
      {
        key: 'new-vowels', title: 'Sounds 2 · Three new vowels',
        items: [
          S('i-dotless', 'vowel', 'ı', 'kız', 'uh', 'I without a dot is a sound English has only in passing: say ee, then pull your tongue back without rounding your lips. Close to the a of about. Its capital has no dot: I', ex('Kızım burada.', 'My daughter is here.'), ['ı']),
          S('o-umlaut', 'vowel', 'ö', 'göz', 'er', 'Ö is the er of her, with no r, and rounded lips: say e, then round your lips. The guide writes it er', ex('Görüşürüz!', 'See you!'), ['ö']),
          S('u-umlaut', 'vowel', 'ü', 'gün', 'ew', 'Ü is the ew of few, without the y: say ee with rounded lips. The guide writes it ew', ex('Bugün güzel bir gün.', "Today's a lovely day."), ['ü']),
        ],
      },
      {
        key: 'letters', title: 'Sounds 3 · Letters that are not English',
        items: [
          S('c', 'cons', 'c', 'cami', 'j', 'C is always j, as in jam: cami, a mosque, is ja-MEE. Never k, never s', ex('Cuma camiye gidiyor.', 'He goes to the mosque on Friday.'), ['c']),
          S('c-cedilla', 'cons', 'ç', 'çay', 'ch', 'Ç, with a tail, is ch, as in church: çay, tea, is chay', ex('Bir çay, lütfen.', 'A tea, please.'), ['ç']),
          S('s-cedilla', 'cons', 'ş', 'şeker', 'sh', 'Ş, with a tail, is sh, as in shop: şeker, sugar', ex('Şekerli, lütfen.', 'Sweet, please.'), ['ş']),
          S('j', 'cons', 'j', 'mesaj', 'zh', 'J is zh, the s of pleasure, and only in words from French: mesaj, a message; bagaj, luggage', ex('Bagaj nerede?', "Where's the luggage?"), ['j']),
          S('soft-g', 'cons', 'ğ', 'dağ', '—', 'Ğ, the soft g, is never said as g. After a, ı, o, u it only makes the vowel before it longer: dağ, a mountain, is daa. Between e, i, ö, ü it is a light y: değil, is not, is deh-YEEL', ex('Soğuk değil.', "It isn't cold."), ['ğ']),
          S('r', 'cons', 'r', 'bir', 'r', 'R is tapped, as in Spanish pero. At the end of a word it is soft and breathy: bir, one', ex('Bir, iki, üç.', 'One, two, three.'), ['r']),
          S('h', 'cons', 'h', 'hava', 'h', 'H is always said, even in the middle or at the end of a word: kahve, coffee, is kah-VEH', ex('Hava sıcak.', "It's hot."), ['h']),
        ],
      },
      {
        key: 'harmony', title: 'Sounds 4 · Vowel harmony',
        items: [
          S('ler-lar', 'harmony', '-ler, -lar', 'evler', 'ler, lar', 'Endings change their vowel to match the word. The plural is -ler after e, i, ö, ü, and -lar after a, ı, o, u: evler, houses; kitaplar, books', ex('Evler ve arabalar.', 'Houses and cars.'), ['ler', 'lar']),
          S('de-da', 'harmony', '-de, -da', 'evde', 'de, da', 'In, at, on: -de after e, i, ö, ü, and -da after a, ı, o, u. Evde, at home; okulda, at school. After a hard sound like k or ş, it is -te, -ta: işte, at work', ex('Annem evde, babam işte.', "Mum's at home, dad's at work."), ['de', 'da', 'te']),
          S('mi-mu', 'harmony', 'mı, mi, mu, mü', 'mi', 'muh, mee, moo, mew', 'The question word has four vowels: mı after a or ı, mi after e or i, mu after o or u, mü after ö or ü. Su var mı? Güzel mi? Yok mu? Bugün mü?', ex('Güzel mi?', 'Is it nice?'), ['mi']),
          S('im-um', 'harmony', '-im, -ım, -um, -üm', 'adım', 'eem, uhm, oom, ewm', 'My has the same four: adım, my name; evim, my home; okulum, my school; gözüm, my eye', ex('Benim adım Elif.', 'My name is Elif.'), ['ım']),
        ],
      },
      {
        key: 'spelling', title: 'Sounds 5 · Spelling and stress',
        items: [
          S('dot-i', 'spell', 'İ, I', 'İstanbul', 'ee, uh', 'Two different letters: i with a dot, and ı without. Their capitals keep the difference: İstanbul starts with ee; Işık, a light, with uh', ex('İstanbul’da yaşıyorum.', 'I live in Istanbul.'), ['i']),
          S('apostrophe', 'spell', '’', 'İstanbul’da', 'is-TAN-bool-da', 'After a name, an ending is written after an apostrophe: İstanbul’da, in Istanbul; Ahmet’in, Ahmet’s. The name keeps its own stress', ex('Ahmet’in evi.', "Ahmet's house."), ['’']),
          S('k-g', 'spell', 'k → ğ', 'çocuğum', 'oo', 'A k at the end of a word becomes ğ before a vowel: çocuk, a child; çocuğum, my child. And t becomes d: kitap, but kitabı', ex('İki çocuğum var.', 'I have two children.'), ['ğ']),
          S('stress', 'spell', 'Teşekkürler', 'teşekkürler', 'te-shek-kewr-LER', 'The stress: most Turkish words are stressed on the last syllable, and it moves along as endings are added: ev-LER, ev-ler-DE. Places, many little words and some endings are the exceptions: İs-TAN-bul, MER-ha-ba', ex('Teşekkürler, görüşürüz!', 'Thanks, see you!'), ['ler']),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
