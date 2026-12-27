// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Turkish, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["açık", null, "Open"],
    ["bugün kapalı", null, "Closed today"],
    ["çıkış", null, "Exit"],
    ["tuvalet", null, "Toilet"],
    ["eczane", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Elif introduces herself", kind: "An introduction", lines: [
    ["merhaba! benim adım Elif.", null, "Hello! My name is Elif."],
    ["İstanbul’da yaşıyorum.", null, "I live in Istanbul."],
    ["otuz yaşındayım ve öğretmenim.", null, "I'm thirty, and I'm a teacher."],
    ["evliyim ve iki çocuğum var.", null, "I'm married and I have two children."],
    ["müziği severim.", null, "I like music."],
  ], questions: [
    ["How old is Elif?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["merhaba! özür dilerim, geç kaldım.", null, "Hi! Sorry, I'm late."],
    ["çok yağmur yağıyor.", null, "It's raining a lot."],
    ["otobüsteyim.", null, "I'm on the bus."],
    ["on dakika sonra kafedeyim.", null, "I'll be at the café in ten minutes."],
    ["çok acıktım! görüşürüz!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["lütfen pazara git.", null, "Please go to the market."],
    ["ekmek, süt ve yumurta lazım.", null, "We need bread, milk and eggs."],
    ["bir kilo da domates.", null, "And a kilo of tomatoes."],
    ["balık alma, çok pahalı.", null, "Don't buy fish: it's too expensive."],
    ["teşekkürler! akşam görüşürüz.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Izmir", kind: "A message", lines: [
    ["merhaba! şimdi İzmir’deyim.", null, "Hi! I'm in Izmir now."],
    ["buraya ilk defa geliyorum, çok güzel.", null, "This is my first time here, and it's very beautiful."],
    ["dün müzeye gittim.", null, "Yesterday I went to the museum."],
    ["yemekler çok lezzetli ve ucuz.", null, "The food is very good, and it's cheap."],
    ["yarın yağmur yağacak, o yüzden otelde kalacağım.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["seni özledim!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["merhaba canım! bugün nasılsın?", null, "Hello, my dear! How are you today?"],
    ["annen ateşin var diyor.", null, "Your mum says you have a fever."],
    ["çay iç ve çok uyu.", null, "Drink tea and sleep a lot."],
    ["yarın işe gitme.", null, "Don't go to work tomorrow."],
    ["senin için dua ediyorum.", null, "I'm praying for you."],
    ["geçmiş olsun! Allah’a emanet ol!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["bir gün Zeynep pazara gitti.", null, "One day Zeynep went to the market."],
    ["birden \"cüzdanım nerede?\" dedi.", null, "Suddenly she said: “Where is my wallet?”"],
    ["çok endişeliydi.", null, "She was very worried."],
    ["bir adam \"bu sizin cüzdanınız mı?\" dedi.", null, "A man said: “Is this your wallet?”"],
    ["\"evet! teşekkürler!\" dedi Zeynep.", null, "“Yes! Thank you!” said Zeynep."],
    ["sonunda mutluydu. \"Allah’a şükür!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Zeynep go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
