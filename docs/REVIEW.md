# Checking the Turkish: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Turkey actually say it this way?** The course teaches everyday Istanbul Turkish:
   *siz* with strangers, *sen* with friends, as each phrase's meaning says. If people would say it
   differently, change it.
2. **The pronunciation guide** under each phrase (*teşekkür ederim* → *te-shek-KEWR e-DE-reem*). It is
   made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong (a stress, a ğ), add it to
   the `SAID` or `STRESS` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **The stress page** in [app/tones.js](../app/tones.js): the chart, the exceptions, the sound changes
  (*dağ* said *daa*) and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js): please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `checkout` | Saat kaçta çıkış?: natural at a hotel desk, or do people say *check-out*? |
| `battery` | Şarjım bitti: right for "my battery is dead"? |
| `no-way` | Hadi ya!: right for "no way!"? |
| `in-the-end` | Sonunda: or *En sonunda*, for "in the end" in a story? |
| `shoes-off` | Ayakkabılarınızı çıkarın, lütfen: what a host would say, or something softer? |
| `exchange` | Döviz bürosu: or *döviz* on its own, as on the signs? |
| `stress` (song) | Vurgu hep sonda: a chant written for this course. Natural? |
| `dandini` (song) | Dandini dandini dastana: the words as mothers sing them? There are many versions. |
| `uskudar` (song) | Üsküdar’a gider iken: the first verse as it is sung? |
| `istiklal` (song) | The first verse of İstiklal Marşı: please check it word for word. |
| the guide: ğ | *dağ* → *daa*, *değil* → *de-YEEL*, *kâğıt* → *kya-UHT*: the way you'd teach it? |
| the guide: stress | *güle güle* comes out *gew-LEH gew-LEH*: or *GEW-leh GEW-leh*? And the places (*AN-ka-ra*, *ees-TAN-bool*), *nerede* (*NE-re-deh*), *-iyor* (*ge-LEE-yo-room*), the negative (*GEL-mee-yo-room*): all right? |
| the guide: vowels | ı as *uh*, ö as *er*, ü as *ew*: are these the best English hints? |
