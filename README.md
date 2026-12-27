# Learn Turkish by Ear

*Kulaktan Türkçe*

A free, audio-first course in **Turkish** (everyday Istanbul Turkish, with the polite *siz* for people
you don't know and *sen* for friends) for English speakers. It works like Pimsleur and Anki combined:
**you learn by listening and speaking, with no reading required at the start**. Turkish is said exactly
as it is written, but some of its letters say other things than in English (c is j, ç is ch, ş is sh,
ğ is not said), so **every phrase comes with a pronunciation guide in English letters, the stressed
syllable in capitals**: *teşekkür ederim* is *te-shek-KEWR e-DE-reem*, *merhaba* *MER-ha-ba*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear and Learn Polish by Ear: the same method and engine, adapted for Turkish.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** What each Turkish letter says, and vowel harmony, a few minutes a day.
4. **A few minutes, when you can: Listen › Hear the stress and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the spelling by `app/lang.js`, so there is nothing to keep
  in step by hand. It knows the rules a beginner can't see: ğ, which is not said but lengthens the vowel
  before it (*dağ* is *daa*) or sounds like y between front vowels (*değil* *de-YEEL*); the new vowels ı
  (*uh*), ö (*er*) and ü (*ew*); and k and g before â (*kâğıt* *kya-UHT*). A short table (`SAID`) holds
  the few words said otherwise than spelled (*saat*, *inşallah*, *abi*).
- **The stress** is on the last syllable of most words, and moves along as endings are added
  (*şekersiz* *she-ker-SEEZ*). The guide shows it in capitals. The exceptions are in `app/lang.js` too:
  place names and many adverbs (*Ankara* *AN-ka-ra*, *nerede* *NE-re-deh*), endings that never take the
  stress (the question word *mi*, the *-me-* of a negative: *gelmiyorum* *GEL-mee-yo-room*, the *-yim*
  of *I am*), and the *-iyor* ending, stressed on the vowel before it (*geliyorum* *ge-LEE-yo-room*).
- **Sounds** ([app/letters.js](app/letters.js)): 23 cards in 5 groups: the vowels, the three new vowels
  ı ö ü, the letters that are not English (c, ç, ş, ğ, j, r, h), vowel harmony, and spelling and stress.
  **Sounds › Stress** shows where the stress falls, how it moves as a word grows, the exceptions, and
  the sound changes. **Read** shows phrases you know by ear in plain Turkish.
- **Listen › Tricky sounds:** 12 pairs one sound apart: ı or i (*kır* / *kir*), o or ö, u or ü
  (*uç* / *üç*), c or ç, s or ş, e or a.

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Turkish → English) and *How do you say…?* (English → Turkish).
- **Two yous.** Turkish words don't change for men and women, but there are two yous: *siz* for people
  you don't know, *sen* for friends, children and family. Each phrase's meaning says which one it is.
  The learner picks the voice they answer with, Emre's or Elif's.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word families and stories** (Words › Families): Turkish builds words by adding endings to a root,
  so *göz*, an eye, gives *gözlük*, glasses, and *gözlükçü*, an optician; *kahvaltı*, breakfast, is
  "under the coffee".
- **Songs:** a stress chant, the lullaby *Dandini dandini dastana*, the folk song *Üsküdar’a gider iken*,
  and the first verse of the national anthem, *İstiklal Marşı*.

### The voices

Microsoft's Turkish neural voices, Ahmet (called Emre here) and Emel (Elif), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 529 phrases, 36 conversations, 144 new sentences for
  listening, 4 songs, 23 sound cards, 12 sound pairs, 25 word stories and 8 word families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Turkish the engine needs: voices, pronunciation guide, stress
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          Turkish sounds, spelling and vowel harmony, for the Sounds tab
app/tones.js            the stress chart, stress sets, sound changes and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/tr.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('want-tea', 'tea, please', 'Bir çay, lütfen.'),
I('your-name', "what's your name? (politely)", 'Adınız ne?'),
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
