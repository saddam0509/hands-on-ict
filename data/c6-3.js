/* Class 6, Chapter 3: Using ICT safely.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }

  window.ICT.chapters["6-3"] = {
    cls: "6", n: 3, mins: 80,
    title: b("তথ্য ও যোগাযোগ প্রযুক্তির নিরাপদ ব্যবহার", "Using ICT safely"),
    blurb: b("ঠিকভাবে বসা আর চোখের যত্ন, বিদ্যুতের নিরাপত্তা, অনলাইনে নিজের তথ্য গোপন রাখা, শক্ত পাসওয়ার্ড, ভাইরাস থেকে সাবধান থাকা, আর বিপদে পড়লে কী করবে।", "Sitting well and caring for your eyes, electrical safety, keeping your details private online, strong passwords, avoiding viruses, and what to do if something goes wrong."),
    outcomes: [
      b("কম্পিউটার ও মোবাইল ব্যবহারে স্বাস্থ্যকর অভ্যাস মেনে চলতে পারবে", "Follow healthy habits when using computers and phones"),
      b("যন্ত্র ব্যবহারে বিদ্যুৎ-সংক্রান্ত সাবধানতা বলতে পারবে", "Describe electrical safety with devices"),
      b("কোন তথ্য অনলাইনে দেওয়া যায় না, তা চিনতে পারবে", "Recognise which details must not be shared online"),
      b("শক্ত পাসওয়ার্ড বানাতে পারবে", "Make a strong password"),
      b("অনলাইনে বিপদে পড়লে কার কাছে যেতে হবে জানবে", "Know who to go to if something goes wrong online")
    ],
    summary: [
      b("পিঠ সোজা রেখে বসো, পর্দা থেকে অন্তত এক হাত দূরে থাকো, আর মাঝে মাঝে বিরতি নাও।", "Sit with your back straight, keep at least an arm's length from the screen, and take breaks."),
      b("ভেজা হাতে যন্ত্র ধরবে না, এক সকেটে অনেক প্লাগ লাগাবে না।", "Don't touch devices with wet hands, and don't plug too many things into one socket."),
      b("নিজের পুরো নাম, ঠিকানা, স্কুল, ফোন নম্বর আর পাসওয়ার্ড অচেনা কাউকে দেবে না।", "Never give a stranger your full name, address, school, phone number or password."),
      b("শক্ত পাসওয়ার্ড লম্বা হয় আর সহজে অনুমান করা যায় না।", "A strong password is long and hard to guess."),
      b("অচেনা লিংক বা ফাইল খুলবে না; তাতে ভাইরাস থাকতে পারে।", "Don't open unknown links or files; they can carry viruses."),
      b("অনলাইনে কিছু ভয় পাওয়ার মতো বা খারাপ লাগার মতো ঘটলে মা-বাবা বা শিক্ষককে জানাও।", "If anything online scares or upsets you, tell a parent or teacher.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: গেমের চ্যাটে অচেনা বন্ধু।", "First question: a stranger in a game chat.")},
        {m: 12, t: b("শরীর আর চোখের যত্ন; ভালো-খারাপ অভ্যাসের বাছাই। শিক্ষার্থীদের দাঁড়িয়ে ঠিকভাবে বসার ভঙ্গি করে দেখাতে বলুন।", "Caring for body and eyes; the good-or-bad habits sort. Have students demonstrate good sitting posture.")},
        {m: 8, t: b("বিদ্যুতের নিরাপত্তা।", "Electrical safety.")},
        {m: 15, t: b("নিজের তথ্য আর পাসওয়ার্ড ল্যাব।", "Personal details and the password lab.")},
        {m: 12, t: b("ভাইরাস আর বিপদে পড়লে কী করবে; ক্রম মেলানো।", "Viruses and what to do if something goes wrong; the ordering game.")},
        {m: 25, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন জোড়ায়।", "MCQs together; the creative question in pairs.")}
      ],
      discuss: [
        b("কেউ অনলাইনে তোমাকে নিয়ে খারাপ কথা লিখলে তুমি কী করবে? চুপ থাকা কি ঠিক?", "If someone wrote nasty things about you online, what would you do? Is staying quiet right?"),
        b("একই পাসওয়ার্ড সব জায়গায় দিলে কী সমস্যা হতে পারে?", "What could go wrong if you use the same password everywhere?"),
        b("তুমি দিনে কতক্ষণ পর্দার সামনে থাকো? সেটা কি বেশি?", "How long do you spend in front of a screen each day? Is it too much?")
      ],
      homework: b("পরিবারের সাথে মিলে \"আমাদের বাড়ির পর্দার নিয়ম\" নামে পাঁচটি নিয়ম লেখো। যেমন: খাওয়ার সময় ফোন নয়, ঘুমের এক ঘণ্টা আগে পর্দা বন্ধ।", "With your family, write five rules called \"Our home screen rules\". For example: no phones at meals; screens off an hour before bed.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("গেমের নতুন বন্ধু", "A new friend in a game"),
        mock: {type: "sms", from: b("গেমের চ্যাট: StarKing99", "Game chat: StarKing99"), msgs: [
          {t: b("তুমি তো খুব ভালো খেলো! আমিও তোমার বয়সী 😊", "You're really good at this! I'm your age too 😊"), time: b("বিকাল ৪:০৫", "4:05 pm")},
          {t: b("তুমি কোন স্কুলে পড়ো? তোমার একটা ছবি পাঠাও না, আর বাসার ঠিকানাটা দাও, একটা গিফট পাঠাব!", "Which school do you go to? Send me a photo of you, and your home address, I'll send you a gift!"), time: b("বিকাল ৪:০৬", "4:06 pm")}
        ]},
        q: b("তুমি কী করবে?", "What will you do?"),
        opts: [
          {t: b("উপহার পাওয়া যাবে, তাই ঠিকানা আর ছবি পাঠিয়ে দেব", "There's a gift, so I'll send my address and a photo"), s: 0,
            res: b("এটা খুব বিপজ্জনক। অনলাইনে কেউ নিজেকে তোমার বয়সী বললেই সে তা নয়। ঠিকানা আর ছবি দিলে অচেনা মানুষ তোমাকে খুঁজে বের করতে পারে।", "That's very dangerous. Someone saying they're your age online doesn't make it true. With your address and photo, a stranger could find you.")},
          {t: b("শুধু স্কুলের নাম বলব, ঠিকানা দেব না", "Tell them my school but not my address"), s: 0,
            res: b("স্কুলের নাম দিয়েও তোমাকে খুঁজে পাওয়া যায়। অচেনা কাউকে নিজের কোনো পরিচয়ের তথ্যই দেবে না।", "Your school's name is enough to find you too. Don't give a stranger any details about who you are.")},
          {t: b("কিছুই পাঠাব না, চ্যাট বন্ধ করে মা-বাবাকে দেখাব", "Send nothing, leave the chat and show a parent"), s: 2,
            res: b("একদম ঠিক। উপহারের লোভ দেখিয়ে ব্যক্তিগত তথ্য চাওয়া একটা পুরোনো ফাঁদ। এমন বার্তা পেলে উত্তর দিও না, বড়দের দেখাও আর ওই খেলোয়াড়কে ব্লক বা রিপোর্ট করো। আজ শিখবে কীভাবে আইসিটি নিরাপদে ব্যবহার করতে হয়।", "Exactly right. Asking for personal details with the promise of a gift is an old trap. If you get a message like this, don't reply, show an adult, and block or report the player. Today you'll learn how to use ICT safely.")}
        ]},

      {id: "body", type: "lesson", tag: b("শরীরের যত্ন", "Looking after your body"),
        h: b("ঠিকভাবে বসো, চোখকে বিশ্রাম দাও", "Sit well and rest your eyes"),
        p: b("অনেকক্ষণ ভুলভাবে বসে কম্পিউটার বা মোবাইল চালালে ঘাড়, পিঠ আর চোখে ব্যথা হয়। কয়েকটা সহজ অভ্যাস এসব এড়াতে সাহায্য করে।", "Using a computer or phone for a long time while sitting badly causes neck, back and eye pain. A few simple habits help you avoid this."),
        terms: [
          [b("বসার ভঙ্গি", "Posture"), b("পিঠ সোজা রেখে চেয়ারে হেলান দিয়ে বসো, পা মাটিতে রাখো।", "Sit back in the chair with your back straight and your feet on the floor.")],
          [b("পর্দার দূরত্ব", "Screen distance"), b("মনিটর থেকে অন্তত এক হাত দূরে বসো, পর্দা চোখের সমান বা একটু নিচে রাখো।", "Sit at least an arm's length from the monitor, with the screen at eye level or a little lower.")],
          [b("আলো", "Light"), b("অন্ধকার ঘরে উজ্জ্বল পর্দা দেখবে না, ঘরে আলো জ্বেলে রাখো।", "Don't look at a bright screen in a dark room; keep a light on.")],
          [b("বিরতি", "Breaks"), b("কিছুক্ষণ পরপর পর্দা থেকে চোখ সরিয়ে দূরে তাকাও, উঠে একটু হাঁটো।", "Every so often look away from the screen into the distance, and get up and walk a little.")],
          [b("ঘুম", "Sleep"), b("ঘুমানোর আগে অনেকক্ষণ মোবাইল দেখলে ঘুম আসতে দেরি হয়।", "Looking at a phone for a long time before bed makes it harder to fall asleep.")]
        ]},

      {id: "habitSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("ভালো অভ্যাস না খারাপ?", "Good habit or bad?"),
        buckets: [b("ভালো অভ্যাস", "Good habit"), b("খারাপ অভ্যাস", "Bad habit")],
        items: [
          {t: b("বিছানায় শুয়ে কাত হয়ে মোবাইল দেখা", "Lying sideways in bed looking at a phone"), b: 1},
          {t: b("কিছুক্ষণ পরপর জানালা দিয়ে দূরে তাকানো", "Looking far out of the window every so often"), b: 0},
          {t: b("পর্দার খুব কাছে মুখ নিয়ে পড়া", "Reading with your face right up to the screen"), b: 1},
          {t: b("পিঠ সোজা রেখে চেয়ারে বসা", "Sitting in a chair with a straight back"), b: 0},
          {t: b("অন্ধকার ঘরে গভীর রাত পর্যন্ত গেম খেলা", "Gaming late into the night in a dark room"), b: 1},
          {t: b("ঘুমের আগে ফোন দূরে রাখা", "Putting the phone away before bed"), b: 0}
        ]},

      {id: "power", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("ভেজা হাত আর চার্জার", "Wet hands and a charger"),
        p: b("হাত ধুয়ে এসে তুমি দেখলে ফোনের চার্জ শেষ। হাত এখনো ভেজা, আর চার্জারের প্লাগটা এমন একটা মাল্টিপ্লাগে লাগাতে হবে যেখানে আগে থেকেই টিভি, ফ্রিজ আর ইস্ত্রি লাগানো।", "You come back from washing your hands and find your phone's battery is flat. Your hands are still wet, and the charger has to go into a multi-plug that already has the TV, fridge and iron in it."),
        q: b("কী করা উচিত?", "What should you do?"),
        opts: [
          {t: b("তাড়াতাড়ি ভেজা হাতেই প্লাগটা লাগিয়ে দেব", "Quickly plug it in with wet hands"), s: 0,
            res: b("পানি বিদ্যুৎ পরিবহন করে। ভেজা হাতে প্লাগ ধরলে বিদ্যুতের শক লাগতে পারে, যা খুব বিপজ্জনক।", "Water conducts electricity. Touching a plug with wet hands can give you an electric shock, which is very dangerous.")},
          {t: b("হাত ভালো করে মুছে নেব, তবে একই মাল্টিপ্লাগে লাগাব", "Dry my hands well, but use the same multi-plug"), s: 1,
            res: b("হাত শুকানো ঠিক কাজ। কিন্তু এক সকেটে অনেক যন্ত্র চালালে তার অতিরিক্ত গরম হয়ে আগুন লাগতে পারে।", "Drying your hands is right. But running lots of devices from one socket can overheat the wires and start a fire.")},
          {t: b("হাত শুকিয়ে অন্য একটা খালি সকেটে চার্জার লাগাব", "Dry my hands and use a different, free socket"), s: 2,
            res: b("ঠিক। শুকনো হাত আর ফাঁকা সকেট, দুটোই নিরাপত্তার জন্য জরুরি। কোনো তার ছেঁড়া বা পোড়া দেখলে নিজে না ধরে বড়দের জানাও।", "Right. Dry hands and a free socket both matter for safety. If you see a frayed or burnt wire, don't touch it; tell an adult.")}
        ]},

      {id: "infoSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন তথ্য অনলাইনে দেওয়া যায়?", "What can you share online?"),
        p: b("অচেনা মানুষের সাথে অনলাইনে কথা বলার সময় কোনটা বলা যায়, আর কোনটা কখনোই নয়?", "When talking online with someone you don't know, what's fine to say, and what never is?"),
        buckets: [b("বলা যায়", "Fine to share"), b("কখনো বলব না", "Never share")],
        items: [
          {t: b("প্রিয় রং", "Your favourite colour"), b: 0},
          {t: b("বাসার ঠিকানা", "Your home address"), b: 1},
          {t: b("প্রিয় খেলা", "Your favourite sport"), b: 0},
          {t: b("পাসওয়ার্ড", "Your password"), b: 1},
          {t: b("স্কুলের নাম আর ক্লাস", "Your school and class"), b: 1},
          {t: b("মা-বাবার ফোন নম্বর", "Your parents' phone number"), b: 1},
          {t: b("কোন বই পড়তে ভালো লাগে", "Which books you like"), b: 0}
        ]},

      {id: "pw", type: "lesson", tag: b("পাসওয়ার্ড", "Passwords"),
        h: b("ঘরের তালার চাবির মতো", "Like the key to your front door"),
        p: b("পাসওয়ার্ড হলো তোমার অ্যাকাউন্টের চাবি। কেউ জেনে গেলে সে তোমার নামে মেসেজ পাঠাতে পারে, তোমার ছবি দেখতে পারে।", "A password is the key to your account. Anyone who knows it can send messages in your name and see your photos."),
        terms: [
          [b("লম্বা করো", "Make it long"), b("অন্তত ১২টি অক্ষর। কয়েকটা শব্দ জুড়ে দিলে মনে রাখাও সহজ।", "At least 12 characters. Joining a few words makes it easy to remember too.")],
          [b("সহজে অনুমেয় নয়", "Hard to guess"), b("নিজের নাম, জন্মদিন, 123456 বা password ব্যবহার করবে না।", "Don't use your name, your birthday, 123456 or password.")],
          [b("গোপন রাখো", "Keep it secret"), b("প্রিয় বন্ধুকেও বলবে না। শুধু মা-বাবা জানতে পারেন।", "Don't tell even your best friend. Only your parents may know it.")],
          [b("আলাদা রাখো", "Keep them separate"), b("সব জায়গায় একই পাসওয়ার্ড দিলে একটা ফাঁস হলেই সব খুলে যায়।", "If you use one password everywhere, one leak opens everything.")]
        ]},

      {id: "pwlab", type: "lab", lab: "password", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("তোমার পাসওয়ার্ড কত শক্ত?", "How strong is your password?"),
        tnote: b("শিক্ষার্থীদের আসল পাসওয়ার্ড লিখতে নিষেধ করুন। বানানো উদাহরণ দিয়ে পরীক্ষা করতে বলুন।", "Tell students not to type their real passwords. Ask them to test made-up examples.")},

      {id: "virus", type: "lesson", tag: b("ভাইরাস", "Viruses"),
        h: b("কম্পিউটারের অসুখ", "Computers can catch bugs too"),
        p: b("কম্পিউটার ভাইরাস হলো ক্ষতিকর ছোট প্রোগ্রাম। এটা ফাইল নষ্ট করে, কম্পিউটার ধীর করে দেয়, এমনকি তথ্য চুরিও করতে পারে। মানুষের অসুখের মতোই এটা এক যন্ত্র থেকে আরেক যন্ত্রে ছড়ায়।", "A computer virus is a small harmful program. It can damage files, slow the computer down and even steal information. Like an illness, it spreads from one device to another."),
        terms: [
          [b("কীভাবে ছড়ায়", "How it spreads"), b("অচেনা লিংক, অচেনা ইমেইলের ফাইল, অন্যের পেনড্রাইভ, আর ফ্রি গেম বা সফটওয়্যারের নামে ভুয়া ফাইল থেকে।", "Through unknown links, files in unknown emails, other people's pen drives, and fake \"free game\" or software downloads.")],
          [b("কীভাবে বাঁচবে", "How to stay safe"), b("অচেনা কিছু খুলবে না, অ্যান্টিভাইরাস রাখবে, পেনড্রাইভ লাগানোর পর আগে স্ক্যান করবে।", "Don't open unknown things, keep antivirus software, and scan a pen drive before opening it.")],
          [b("অ্যান্টিভাইরাস", "Antivirus"), b("এমন সফটওয়্যার যা ভাইরাস খুঁজে বের করে আর মুছে দেয়। একে নিয়মিত হালনাগাদ রাখতে হয়।", "Software that finds and removes viruses. It needs regular updates.")]
        ]},

      {id: "help", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("অনলাইনে খারাপ কিছু ঘটলে", "If something bad happens online"),
        p: b("কেউ অনলাইনে তোমাকে নিয়ে বাজে কথা লিখছে বা ভয় দেখাচ্ছে। ঠিক ক্রমে সাজাও।", "Someone online is writing nasty things about you or trying to scare you. Put the steps in order."),
        steps: [
          b("উত্তর দেবে না, রাগ করে পাল্টা কিছু লিখবে না", "Don't reply, and don't write anything back in anger"),
          b("মেসেজগুলোর স্ক্রিনশট রেখে দেবে", "Keep screenshots of the messages"),
          b("মা-বাবা বা শিক্ষককে জানাবে", "Tell a parent or teacher"),
          b("বড়দের সাহায্যে ওই অ্যাকাউন্ট ব্লক আর রিপোর্ট করবে", "With an adult's help, block and report the account")],
        after: b("মনে রাখো, এটা তোমার দোষ নয়, আর একা সহ্য করারও দরকার নেই। অনলাইনে কাউকে হেয় করা বা ভয় দেখানোকে সাইবার বুলিং বলে। নিজেও কখনো কারও সাথে এমন কোরো না।", "Remember, it isn't your fault, and you don't have to put up with it alone. Putting someone down or scaring them online is called cyberbullying. Never do it to anyone yourself.")},

      {id: "safeRace", type: "game", game: "race", secs: 14, tag: b("খেলা", "Game"),
        h: b("নিরাপদ অভ্যাসের রেস", "Safe habits race"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে।", "Read each statement and say quickly whether it's true or false. You have three hearts."),
        qs: [
          {t: b("কম্পিউটারে বসলে পিঠ সোজা রাখা ভালো।", "Sitting with a straight back at a computer is good."), a: true},
          {t: b("পাসওয়ার্ড প্রিয় বন্ধুকে বলে রাখা যায়।", "You can tell your best friend your password."), a: false, why: b("পাসওয়ার্ড নিজের কাছেই রাখো।", "Keep your password to yourself.")},
          {t: b("২০ মিনিট পরপর দূরে তাকিয়ে চোখকে বিশ্রাম দেওয়া উচিত।", "Every 20 minutes you should look far away to rest your eyes."), a: true},
          {t: b("অচেনা পেনড্রাইভ পেলে সাথে সাথে খুলে দেখা ভালো।", "If you find an unknown pen drive, open it straight away."), a: false, why: b("ভাইরাস থাকতে পারে।", "It may carry a virus.")},
          {t: b("অ্যান্টিভাইরাস হালনাগাদ রাখা দরকার।", "Antivirus should be kept up to date."), a: true},
          {t: b("রাতে অন্ধকারে খুব কাছ থেকে ফোন দেখা চোখের জন্য ভালো।", "Looking at a phone up close in the dark is good for your eyes."), a: false, why: b("চোখে চাপ পড়ে, ঘুমও কমে।", "It strains your eyes and cuts your sleep.")},
          {t: b("ভালো পাসওয়ার্ডে অক্ষর, সংখ্যা আর চিহ্ন মেশানো থাকে।", "A good password mixes letters, numbers and symbols."), a: true}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কম্পিউটারের পর্দা থেকে কমপক্ষে কত দূরে বসা উচিত?", "At least how far from a computer screen should you sit?"),
            o: [b("এক আঙুল", "One finger's width"), b("এক হাত", "An arm's length"), b("এক বিঘত", "One hand span"), b("দশ হাত", "Ten arm's lengths")], a: 1,
            why: b("কাছে বসলে চোখে চাপ পড়ে।", "Sitting closer strains your eyes.")},
          {q: b("নিচের কোনটি শক্ত পাসওয়ার্ড?", "Which of these is a strong password?"),
            o: [b("123456", "123456"), b("rafi2013", "rafi2013"), b("megh-nodi-pakhi-71!", "megh-nodi-pakhi-71!"), b("password", "password")], a: 2,
            why: b("লম্বা, কয়েকটা শব্দ আর চিহ্ন মেশানো।", "Long, several words, and a symbol mixed in.")},
          {q: b("ভেজা হাতে প্লাগ ধরলে কী হতে পারে?", "What can happen if you touch a plug with wet hands?"),
            o: [b("বিদ্যুতের শক", "An electric shock"), b("ফোন দ্রুত চার্জ হবে", "The phone charges faster"), b("ভাইরাস ঢুকবে", "A virus gets in"), b("কিছুই হবে না", "Nothing")], a: 0,
            why: b("পানি বিদ্যুৎ পরিবহন করে।", "Water conducts electricity.")},
          {q: b("ভাইরাস খুঁজে মুছে দেয় কোন সফটওয়্যার?", "Which software finds and removes viruses?"),
            o: [b("ওয়ার্ড প্রসেসর", "Word processor"), b("ওয়েব ব্রাউজার", "Web browser"), b("গেম", "A game"), b("অ্যান্টিভাইরাস", "Antivirus")], a: 3,
            why: b("এর কাজই ভাইরাস ঠেকানো।", "Stopping viruses is its whole job.")},
          {q: b("অনলাইনে অচেনা কেউ তোমার ঠিকানা চাইলে কী করবে?", "What should you do if a stranger online asks for your address?"),
            o: [b("দিয়ে দেব", "Give it"), b("অর্ধেক দেব", "Give half of it"), b("দেব না, বড়দের জানাব", "Not give it, and tell an adult"), b("বন্ধুর ঠিকানা দেব", "Give a friend's address")], a: 2,
            why: b("ব্যক্তিগত তথ্য অচেনা কাউকে দেওয়া বিপজ্জনক।", "Giving personal details to strangers is dangerous.")},
          {q: b("অনলাইনে কাউকে হেয় করা বা ভয় দেখানোকে কী বলে?", "What is putting someone down or scaring them online called?"),
            o: [b("সাইবার বুলিং", "Cyberbullying"), b("ব্যাকআপ", "Backup"), b("স্ক্যানিং", "Scanning"), b("ব্রাউজিং", "Browsing")], a: 0,
            why: b("সাইবার মানে অনলাইন জগৎ।", "Cyber means the online world.")},
          {q: b("কম্পিউটারে ভাইরাস ছড়ায় কীভাবে?", "How do viruses get onto a computer?"),
            o: [b("মনিটর মুছলে", "By wiping the monitor"), b("অচেনা পেনড্রাইভ বা লিংক থেকে", "From unknown pen drives or links"), b("কি-বোর্ড জোরে চাপলে", "By pressing keys hard"), b("কম্পিউটার বন্ধ করলে", "By shutting the computer down")], a: 1,
            why: b("ক্ষতিকর ফাইল ঢুকলেই ভাইরাস ছড়ায়।", "A virus spreads when a harmful file gets in.")},
          {q: b("ঘুমানোর আগে অনেকক্ষণ মোবাইল দেখলে কী হয়?", "What happens if you look at a phone for a long time before bed?"),
            o: [b("চোখ ভালো হয়", "Your eyes get better"), b("পড়া মনে থাকে", "You remember your lessons"), b("ফোনের চার্জ বাড়ে", "The battery charges up"), b("ঘুম আসতে দেরি হয়", "It takes longer to fall asleep")], a: 3,
            why: b("পর্দার উজ্জ্বল আলো মস্তিষ্ককে জাগিয়ে রাখে।", "The bright screen keeps the brain awake.")}
        ]},

      {id: "cq", type: "cq", h: b("সাকিবের নতুন অ্যাকাউন্ট", "Sakib's new account"),
        stem: [b("সাকিব নতুন একটা গেমের অ্যাকাউন্ট খুলেছে। পাসওয়ার্ড দিয়েছে sakib2014, কারণ এটা মনে রাখা সহজ। সে রোজ রাত ১২টা পর্যন্ত বিছানায় শুয়ে খেলে। একদিন বন্ধু একটা পেনড্রাইভ দিয়ে বলল, \"এতে ফ্রি গেম আছে, তোর কম্পিউটারে চালিয়ে দেখ।\"", "Sakib opened a new game account. He chose the password sakib2014 because it's easy to remember. Every night he plays in bed until midnight. One day a friend gave him a pen drive and said, \"There's a free game on this, run it on your computer.\"")],
        parts: [
          {lv: "k", m: 1, q: b("কম্পিউটার ভাইরাস কী?", "What is a computer virus?"),
            ans: b("কম্পিউটার ভাইরাস হলো এক ধরনের ক্ষতিকর প্রোগ্রাম, যা ফাইল নষ্ট করে, কম্পিউটার ধীর করে দেয় আর এক যন্ত্র থেকে আরেক যন্ত্রে ছড়ায়।", "A computer virus is a harmful program that damages files, slows the computer down and spreads from one device to another.")},
          {lv: "u", m: 2, q: b("পাসওয়ার্ড গোপন রাখা জরুরি কেন?", "Why must a password be kept secret?"),
            ans: b("পাসওয়ার্ড অ্যাকাউন্টের চাবির মতো। কেউ জেনে গেলে সে অ্যাকাউন্টে ঢুকে তোমার নামে মেসেজ পাঠাতে, তথ্য দেখতে বা বদলে দিতে পারে। তাই একে গোপন রাখতে হয়।", "A password is like the key to an account. Anyone who learns it can get in, send messages in your name, and see or change your information. So it must stay secret."),
            pts: [b("চাবির সাথে তুলনা", "Compares it to a key"), b("ফাঁস হলে কী ক্ষতি", "What harm a leak causes")]},
          {lv: "a", m: 3, q: b("সাকিবের পাসওয়ার্ডটি কেন দুর্বল, আর কীভাবে এটাকে শক্ত করা যায়, ব্যাখ্যা করো।", "Explain why Sakib's password is weak and how to make it strong."),
            ans: b("sakib2014-এ আছে তার নিজের নাম আর সম্ভবত জন্মসাল। যে সাকিবকে চেনে, সে সহজেই এটা অনুমান করতে পারবে, আর এটা ছোটও। শক্ত করতে হলে তার নাম বা জন্মসাল বাদ দিয়ে কয়েকটা অসম্পর্কিত শব্দ, সংখ্যা আর চিহ্ন মিলিয়ে অন্তত ১২ অক্ষরের পাসওয়ার্ড বানাতে হবে, যেমন kathal-brishti-tara-58!। এটা মনে রাখাও সহজ, আবার অনুমান করাও কঠিন।", "sakib2014 contains his own name and probably his birth year. Anyone who knows Sakib could guess it, and it's short too. To make it strong, drop his name and birth year and join a few unrelated words, a number and a symbol into at least 12 characters, like kathal-brishti-tara-58!. That's easy to remember but hard to guess."),
            pts: [b("দুর্বলতার কারণ: নাম ও সাল", "Why it's weak: name and year"), b("শক্ত পাসওয়ার্ডের নিয়ম", "Rules for a strong one"), b("উদাহরণ", "An example")]},
          {lv: "h", m: 4, q: b("সাকিবের অভ্যাস আর বন্ধুর প্রস্তাব বিশ্লেষণ করে তাকে কী পরামর্শ দেবে?", "Analyse Sakib's habits and his friend's offer. What advice would you give him?"),
            ans: [b("রাত ১২টা পর্যন্ত বিছানায় শুয়ে খেলা দুই দিক থেকে ক্ষতিকর: শোয়ার ভঙ্গিতে ঘাড় ও চোখে চাপ পড়ে, আর দেরিতে ঘুমানোয় পরদিন পড়ায় মন বসে না। তাকে চেয়ারে বসে, আলো জ্বেলে, নির্দিষ্ট সময় পর্যন্ত খেলতে আর ঘুমের আগে ফোন দূরে রাখতে বলব।", "Playing in bed until midnight hurts him two ways: lying down strains his neck and eyes, and late nights make it hard to concentrate at school. I'd tell him to play sitting in a chair with a light on, stop at a set time, and put the phone away before bed."),
              b("বন্ধুর পেনড্রাইভের \"ফ্রি গেম\" ভাইরাস ছড়ানোর একটা সাধারণ উপায়। বন্ধু হয়তো জানেই না যে এতে ভাইরাস আছে। তাই সরাসরি চালানো উচিত নয়; আগে অ্যান্টিভাইরাস দিয়ে স্ক্যান করা আর মা-বাবাকে জানানো উচিত। দরকার হলে গেমটা অফিশিয়াল জায়গা থেকে নামানোই নিরাপদ।", "A \"free game\" on a friend's pen drive is a common way viruses spread. The friend may not even know it's infected. So he shouldn't run it directly; he should scan it with antivirus first and tell his parents. If he wants the game, getting it from an official source is safer.")],
            pts: [b("রাতে খেলার ক্ষতি", "Harm of late-night play"), b("স্বাস্থ্যকর পরামর্শ", "Healthy advice"), b("পেনড্রাইভের ঝুঁকি", "The pen drive risk"), b("নিরাপদ বিকল্প", "A safe alternative")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
