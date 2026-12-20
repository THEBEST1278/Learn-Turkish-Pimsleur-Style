// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Turkish, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['İyi akşamlar! Nasılsın?', 'Good evening! How are you?'], ['Teşekkürler, iyiyim.', "Thanks, I'm fine."], ['Merhaba! Görüşürüz!', 'Hello! See you!'], ['İyi geceler, anne.', 'Good night, mum.']),
  S('getting-by', ['Türkçe bilmiyorum.', "I don't speak Turkish."], ['Anladın mı?', 'Did you understand?'], ['Lütfen daha yavaş.', 'Please, more slowly.'], ['Bu ne, bilmiyorum.', "I don't know what this is."]),
  S('numbers', ['Yirmi yaşındayım.', "I'm twenty."], ['Üç ve dört, yedi.', 'Three and four, seven.'], ['Yüz bir.', 'A hundred and one.'], ['Kaç? Beş mi?', 'How many? Five?']),
  S('money', ['Bu çok ucuz.', 'This is very cheap.'], ['Kartla mı, nakit mi?', 'By card or in cash?'], ['Yüz lira, lütfen.', 'A hundred lira, please.'], ['Son fiyat elli lira.', 'The best price is fifty lira.']),
  S('want-have-can', ['Zamanım var.', 'I have time.'], ['Bunu istemiyorum.', "I don't want this one."], ['Arabam yok.', "I don't have a car."], ['Su lazım mı?', 'Is water needed?']),
  S('question-words', ['Bu kim?', 'Who is this?'], ['Ne zaman geliyorsun?', 'When are you coming?'], ['Tuvalet nerede, biliyor musunuz?', 'Do you know where the toilet is?'], ['Nasıl? Neden?', 'How? Why?']),
  S('cafe', ['İki çay, lütfen.', 'Two teas, please.'], ['Bir kahve ve bir su.', 'A coffee and a water.'], ['Hesap ne kadar?', 'How much is the bill?'], ['Şekerli, lütfen.', 'Sweet, please.']),
  S('food', ['Et çok lezzetli.', 'The meat is delicious.'], ['Balık yemiyorum.', "I don't eat fish."], ['Kahvaltı hazır mı?', 'Is breakfast ready?'], ['Biraz su, lütfen.', 'A little water, please.']),
  S('market', ['Mavisi var mı?', 'Is there a blue one?'], ['Bu taze değil.', "This isn't fresh."], ['Yarım kilo, lütfen.', 'Half a kilo, please.'], ['Saat kaçta açık?', 'What time is it open?']),
  S('directions', ['Otel nerede?', 'Where is the hotel?'], ['Burası çok uzak.', 'This place is very far.'], ['Sola dönün, sonra düz gidin.', 'Turn left, then go straight on.'], ['Müze otelin yanında.', 'The museum is next to the hotel.']),
  S('transport', ['Bu vapur nereye gidiyor?', 'Where does this ferry go?'], ['İki bilet, lütfen.', 'Two tickets, please.'], ['Otobüs ne zaman geliyor?', 'When does the bus come?'], ['Taksiyle gidelim.', "Let's go by taxi."]),
  S('airport', ['Bavulum nerede?', 'Where is my suitcase?'], ['Bir hafta kalacağım.', "I'll stay one week."], ['İş için mi geldiniz?', 'Have you come for work?'], ['Pasaportum burada.', 'My passport is here.']),
  S('hotel', ['İki gece için.', 'For two nights.'], ['Oda çok sıcak.', 'The room is very hot.'], ['Havlu yok.', "There's no towel."], ['Asansör çalışmıyor.', "The lift doesn't work."]),
  S('about-you', ['Ben öğretmenim, sen?', "I'm a teacher, and you?"], ['Evli değilim.', "I'm not married."], ['Ankara’da yaşıyorum.', 'I live in Ankara.'], ['Ne iş yapıyorsun?', 'What do you do?']),
  S('family', ['Babam öğretmen.', 'My father is a teacher.'], ['Oğlum yedi yaşında.', 'My son is seven.'], ['Kızın var mı?', 'Do you have a daughter?'], ['Annem ve babam evde.', 'My mother and father are at home.']),
  S('free-time', ['Futbol oynar mısın?', 'Do you play football?'], ['Film izlemeyi severim.', 'I like watching films.'], ['Hafta sonu denize gidiyorum.', "I'm going to the sea at the weekend."], ['Tavla oynayalım mı?', 'Shall we play backgammon?']),
  S('days', ['Bugün pazartesi.', "Today's Monday."], ['Dün pazardı.', 'Yesterday was Sunday.'], ['Her cuma camiye gidiyor.', 'He goes to the mosque every Friday.'], ['Yarın salı mı?', 'Is tomorrow Tuesday?']),
  S('telling-time', ['Saat beş buçuk.', "It's half past five."], ['Saat kaçta geliyorsun?', 'What time are you coming?'], ['Sabah erken.', 'Early in the morning.'], ['Beş dakika geç kaldım.', "I'm five minutes late."]),
  S('weather', ['Bugün hava sıcak.', "It's hot today."], ['Yarın kar yağacak mı?', 'Is it going to snow tomorrow?'], ['Hava çok güneşli.', "It's very sunny."], ['Kışın çok soğuk.', "It's very cold in winter."]),
  S('feelings', ['Çok mutluyum!', "I'm very happy!"], ['Yorgun musun?', 'Are you tired?'], ['Annemi özledim.', 'I missed my mother.'], ['Merak etme, iyiyim.', "Don't worry, I'm fine."]),
  S('health', ['Başım çok ağrıyor.', 'My head hurts a lot.'], ['Hastane nerede?', 'Where is the hospital?'], ['Ateşin var mı?', 'Do you have a temperature?'], ['Bu ilaç iyi mi?', 'Is this medicine good?']),
  S('phone', ['Seni sonra ararım.', "I'll call you later."], ['Numaram yanlış.', 'My number is wrong.'], ['Sizi duyuyorum.', 'I can hear you.'], ['Ahmet Bey burada değil.', "Mr Ahmet isn't here."]),
  S('city', ['Cami çok güzel.', 'The mosque is very beautiful.'], ['En yakın fırın nerede?', 'Where is the nearest bakery?'], ['Müze bugün kapalı.', 'The museum is closed today.'], ['Fotoğraf çekelim mi?', 'Shall we take a photo?']),
  S('faith', ['Ramazan’da oruç tutuyorum.', "I'm fasting during Ramadan."], ['Bayramınız kutlu olsun!', 'Happy holiday to you!'], ['İnşallah yarın gelirim.', "Hopefully I'll come tomorrow."], ['Ezan okunuyor.', 'The call to prayer is being sung.']),
  S('reactions', ['Gerçekten çok komik!', "It's really very funny!"], ['Ne güzel bir fikir!', 'What a lovely idea!'], ['Yazık, olmaz.', "What a pity, it can't be done."], ['Olabilir, bilmiyorum.', "It could be, I don't know."]),
  S('home', ['Mutfak çok büyük.', 'The kitchen is very big.'], ['Kapıyı aç, lütfen.', 'Open the door, please.'], ['Banyo nerede?', 'Where is the bathroom?'], ['Komşumuz çok iyi.', 'Our neighbour is very nice.']),
  S('problems', ['Cüzdanımı kaybettim.', "I've lost my wallet."], ['Telefon bozuldu.', 'The phone broke.'], ['Kapı kilitli değil.', "The door isn't locked."], ['Bir yanlışlık var.', "There's a mistake."]),
  S('opinions', ['Bence çok pahalı.', "I think it's very expensive."], ['Sence güzel mi?', 'Do you think it’s nice?'], ['Filmi beğendim.', 'I liked the film.'], ['Kahveyi tercih ederim.', 'I prefer coffee.']),
  S('work', ['Bugün işim yok.', "I don't have work today."], ['Saat altıda bitiriyorum.', 'I finish at six.'], ['Patronum çok iyi.', 'My boss is very nice.'], ['Toplantı ne zaman?', 'When is the meeting?']),
  S('describing', ['Araba çok eski.', 'The car is very old.'], ['Bu kolay değil.', "This isn't easy."], ['Yeni bir ev.', 'A new house.'], ['Oda temiz ve büyük.', 'The room is clean and big.']),
  S('past', ['Dün sinemaya gittin mi?', 'Did you go to the cinema yesterday?'], ['Erken uyudum.', 'I went to sleep early.'], ['Kitabı unuttum.', 'I forgot the book.'], ['Çok iyi uyudum.', 'I slept very well.']),
  S('future', ['Yarın denize gideceğiz.', "We're going to go to the sea tomorrow."], ['Seni yarın arayacağım.', "I'll call you tomorrow."], ['Gelecek yıl Türkçe öğreneceğim.', "Next year I'm going to learn Turkish."], ['Akşam buluşalım.', "Let's meet in the evening."]),
  S('doing-now', ['Çocuklar uyuyor mu?', 'Are the children asleep?'], ['Seni dinliyorum.', "I'm listening to you."], ['Kitap okuyor.', "She's reading a book."], ['Ne arıyorsun?', 'What are you looking for?']),
  S('comparing', ['Kahve çaydan daha pahalı.', 'Coffee is more expensive than tea.'], ['Bu en iyi otel.', 'This is the best hotel.'], ['İkisi aynı.', 'The two are the same.'], ['Daha az şeker, lütfen.', 'Less sugar, please.']),
  S('connectors', ['Çay mı istersin, kahve mi?', 'Would you like tea or coffee?'], ['Hastayım ama çalışıyorum.', "I'm ill but I'm working."], ['Yorgunum, o yüzden evdeyim.', "I'm tired, so I'm at home."], ['Hem güzel hem ucuz.', 'Both nice and cheap.']),
  S('story', ['Bir gün eve döndüm.', 'One day I went back home.'], ['Sonunda her şey güzel oldu.', 'In the end everything was fine.'], ['Önce çay içtik.', 'First we drank tea.'], ['Birden yağmur yağdı.', 'Suddenly it rained.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
