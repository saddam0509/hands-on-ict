/* Class 6, Chapter 1: Introducing ICT.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }

  window.ICT.chapters["6-1"] = {
    cls: "6", n: 1, mins: 80,
    title: b("তথ্য ও যোগাযোগ প্রযুক্তি পরিচিতি", "Introducing ICT"),
    blurb: b("তথ্য কী, যোগাযোগ কীভাবে বদলেছে, আর পড়ালেখা, চিকিৎসা, চাষাবাদ ও ঘরের কাজে আইসিটি কীভাবে সাহায্য করে।", "What information is, how communication has changed, and how ICT helps with study, health, farming and life at home."),
    outcomes: [
      b("তথ্য, যোগাযোগ ও প্রযুক্তি কী তা বলতে পারবে", "Say what information, communication and technology mean"),
      b("আইসিটির কয়েকটি যন্ত্র চিনতে পারবে", "Recognise some ICT devices"),
      b("যোগাযোগের মাধ্যম কীভাবে বদলেছে, ক্রম অনুযায়ী বলতে পারবে", "Describe, in order, how ways of communicating have changed"),
      b("দৈনন্দিন জীবনে আইসিটির ব্যবহারের উদাহরণ দিতে পারবে", "Give examples of ICT in everyday life"),
      b("খবর শেয়ার করার আগে যাচাই করার গুরুত্ব বুঝবে", "Understand why news should be checked before sharing")
    ],
    summary: [
      b("তথ্য হলো এমন কথা, সংখ্যা, ছবি বা শব্দ, যা থেকে আমরা কিছু জানতে পারি।", "Information is words, numbers, pictures or sounds that tell us something."),
      b("যোগাযোগ মানে একজনের তথ্য আরেকজনের কাছে পৌঁছানো।", "Communication means getting information from one person to another."),
      b("যে প্রযুক্তি দিয়ে তথ্য সংগ্রহ, সংরক্ষণ, প্রক্রিয়া ও আদান-প্রদান করা হয়, সেটাই তথ্য ও যোগাযোগ প্রযুক্তি (আইসিটি)।", "Technology used to collect, store, process and share information is information and communication technology (ICT)."),
      b("রেডিও, টেলিভিশন, ফোন, কম্পিউটার আর ইন্টারনেট আইসিটির পরিচিত উদাহরণ।", "Radio, television, phones, computers and the internet are familiar examples of ICT."),
      b("শিক্ষা, চিকিৎসা, কৃষি, ব্যবসা আর সরকারি সেবায় আইসিটি সময় ও খরচ বাঁচায়।", "In education, health, farming, business and public services, ICT saves time and money."),
      b("ভুল তথ্যও দ্রুত ছড়ায়, তাই শেয়ার করার আগে যাচাই করতে হয়।", "Wrong information spreads fast too, so check before you share.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: ধানক্ষেতে পোকা। শিক্ষার্থীরা কে কোনটা বাছল, হাত তুলে দেখান।", "First question: pests in the rice field. Let students show their pick by raising hands.")},
        {m: 12, t: b("তথ্য, যোগাযোগ, প্রযুক্তি। বোর্ডে তিনটি শব্দ লিখে উদাহরণ চান।", "Information, communication, technology. Write the three words on the board and ask for examples.")},
        {m: 12, t: b("যোগাযোগের ইতিহাস: ক্রম মেলানোর খেলা। পরিবারের বয়স্কদের অভিজ্ঞতা জিজ্ঞেস করুন।", "History of communication: the ordering game. Ask about older relatives' experiences.")},
        {m: 15, t: b("দৈনন্দিন জীবনে আইসিটি আর বাছাই খেলা।", "ICT in everyday life and the sorting game.")},
        {m: 8, t: b("গুজবের খবর: সিদ্ধান্ত নেওয়ার প্রশ্ন।", "The rumour: the decision question.")},
        {m: 25, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন জোড়ায় জোড়ায়।", "MCQs together; the creative question in pairs.")}
      ],
      discuss: [
        b("তোমার বাড়িতে কোন কোন আইসিটি যন্ত্র আছে? কোনটা সবচেয়ে বেশি কাজে লাগে?", "Which ICT devices are in your home? Which is the most useful?"),
        b("তোমার দাদা-দাদি বা নানা-নানি ছোটবেলায় দূরের আত্মীয়ের খবর কীভাবে পেতেন?", "How did your grandparents get news of faraway relatives when they were young?"),
        b("মোবাইল ফোন না থাকলে তোমার এক দিন কেমন হতো?", "What would one day of yours be like without a mobile phone?")
      ],
      homework: b("বাড়ির বড়দের জিজ্ঞেস করে তিনটি কাজের তালিকা বানাও, যা আগে অনেক সময় নিত কিন্তু এখন আইসিটির কারণে দ্রুত হয়। প্রতিটির পাশে লেখো আগে কীভাবে হতো আর এখন কীভাবে হয়।", "Ask the adults at home and list three jobs that used to take a long time but are quick now because of ICT. Next to each, write how it was done before and how it's done now.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ধানক্ষেতে অচেনা পোকা", "Strange insects in the rice field"),
        p: b("বগুড়ার কৃষক জামাল মিয়া দেখলেন, তাঁর ধানের পাতায় অচেনা পোকা লেগেছে আর পাতা হলুদ হয়ে যাচ্ছে। কী ওষুধ দিতে হবে তিনি জানেন না। দেরি হলে পুরো ক্ষেত নষ্ট হতে পারে।", "Jamal Mia, a farmer in Bogura, sees strange insects on his rice leaves, and the leaves are turning yellow. He doesn't know what to spray. If he waits, the whole field could be ruined."),
        q: b("সবচেয়ে তাড়াতাড়ি সঠিক পরামর্শ পেতে তিনি কী করতে পারেন?", "What could he do to get the right advice fastest?"),
        opts: [
          {t: b("পরের সপ্তাহে হাটে গিয়ে অন্য কৃষকদের জিজ্ঞেস করবেন", "Ask other farmers at next week's market"), s: 0,
            res: b("হাটের দিন আসতে আসতে পোকা আরও ছড়িয়ে পড়বে। আর সবাই সঠিক উত্তর জানবেন, তা-ও নিশ্চিত নয়।", "By market day the insects will have spread further. And there's no knowing whether everyone there will have the right answer.")},
          {t: b("আন্দাজে দোকান থেকে যেকোনো একটা কীটনাশক কিনে দেবেন", "Buy any pesticide from the shop and hope for the best"), s: 0,
            res: b("ভুল ওষুধে পোকা মরবে না, টাকাও নষ্ট হবে, আর মাটি ও পানির ক্ষতি হতে পারে।", "The wrong spray won't kill the insects, wastes money, and can harm the soil and water.")},
          {t: b("মোবাইলে পাতার ছবি তুলে কৃষি অফিসের কর্মকর্তাকে পাঠাবেন বা কৃষি তথ্যসেবার নম্বরে ফোন করবেন", "Photograph the leaf with his phone and send it to the agriculture officer, or call the farming advice helpline"), s: 2,
            res: b("ঠিক। ছবি আর ফোনকল মুহূর্তেই বিশেষজ্ঞের কাছে পৌঁছে যায়। মোবাইল ফোন এখানে তথ্য পাঠানো আর পাওয়ার যন্ত্র। এটাই তথ্য ও যোগাযোগ প্রযুক্তি, সংক্ষেপে আইসিটি।", "Right. A photo and a phone call reach an expert in moments. Here the phone is a tool for sending and getting information. That's information and communication technology, or ICT for short.")}
        ]},

      {id: "words", type: "lesson", tag: b("তিনটি শব্দ", "Three words"),
        h: b("তথ্য, যোগাযোগ আর প্রযুক্তি", "Information, communication and technology"),
        p: b("\"তথ্য ও যোগাযোগ প্রযুক্তি\" নামটা তিনটি শব্দ জুড়ে তৈরি। আলাদা আলাদা বুঝলে পুরো নামটাও সহজ হয়ে যায়।", "The name \"information and communication technology\" is made of three ideas. Understand each one and the whole name becomes easy."),
        terms: [
          [b("তথ্য", "Information"), b("যা থেকে আমরা কিছু জানতে পারি: কথা, সংখ্যা, ছবি বা শব্দ। যেমন: \"কাল ঝড় হতে পারে\", পরীক্ষার রুটিন, জামাল মিয়ার পাতার ছবি।", "Anything that tells us something: words, numbers, pictures or sounds. For example: \"a storm may come tomorrow\", an exam timetable, the photo of Jamal Mia's leaf.")],
          [b("যোগাযোগ", "Communication"), b("একজনের তথ্য আরেকজনের কাছে পৌঁছানো। মুখে বলা, চিঠি লেখা, ফোন করা, সবই যোগাযোগ।", "Getting information from one person to another. Talking, writing a letter, making a call: all of these are communication.")],
          [b("প্রযুক্তি", "Technology"), b("কাজ সহজ করার জন্য বিজ্ঞানের জ্ঞান কাজে লাগিয়ে তৈরি যন্ত্র আর কৌশল।", "Tools and methods made with scientific knowledge to make work easier.")]
        ],
        box: {t: b("তথ্য সংগ্রহ, সংরক্ষণ, প্রক্রিয়া আর আদান-প্রদানের জন্য যে প্রযুক্তি ব্যবহার হয়, সেটাই তথ্য ও যোগাযোগ প্রযুক্তি। ইংরেজিতে Information and Communication Technology, সংক্ষেপে ICT।", "Technology used to collect, store, process and share information is information and communication technology, or ICT.")},
        tnote: b("\"প্রক্রিয়া\" শব্দটা উদাহরণ দিয়ে বোঝান: ক্লাসের সবার নম্বর যোগ করে গড় বের করা হলো তথ্য প্রক্রিয়া করা।", "Explain \"process\" with an example: adding up everyone's marks to find the average is processing information.")},

      {id: "history", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("যোগাযোগ কীভাবে বদলেছে", "How communication has changed"),
        p: b("মানুষ বহু যুগ ধরে দূরের মানুষের কাছে খবর পাঠানোর উপায় খুঁজেছে। নিচের মাধ্যমগুলো যে ক্রমে এসেছে, সেভাবে সাজাও। সবচেয়ে পুরোনোটা আগে।", "For ages people have looked for ways to send news to people far away. Put these in the order they came, oldest first."),
        steps: [
          b("ঢোল পিটিয়ে বা লোক পাঠিয়ে খবর দেওয়া", "Beating a drum or sending a messenger"),
          b("ডাকে চিঠি পাঠানো", "Sending a letter by post"),
          b("টেলিগ্রাম: তারের মধ্য দিয়ে সংকেতে খবর", "Telegram: news sent as signals along a wire"),
          b("টেলিফোন: তারের মধ্য দিয়ে কথা বলা", "Telephone: talking along a wire"),
          b("রেডিও আর টেলিভিশন: একসাথে অনেক মানুষের কাছে খবর", "Radio and television: news for many people at once"),
          b("মোবাইল ফোন আর ইন্টারনেট: যেকোনো জায়গা থেকে কথা, ছবি, ভিডিও", "Mobile phones and the internet: talk, photos and video from anywhere")],
        after: b("লক্ষ করো, প্রতিটি নতুন মাধ্যম খবর আরও দ্রুত, আরও দূরে আর আরও বেশি মানুষের কাছে পৌঁছে দিয়েছে। আগে যে চিঠি পৌঁছাতে সপ্তাহ লাগত, এখন সেই খবর পৌঁছায় এক মুহূর্তে।", "Notice how each new way carried news faster, further and to more people. A letter that once took a week now arrives in a moment.")},

      {id: "devices", type: "lesson", tag: b("চেনা যন্ত্র", "Familiar devices"),
        h: b("আমাদের চারপাশের আইসিটি", "ICT all around us"),
        p: b("আইসিটি শুধু কম্পিউটার নয়। তথ্য পাঠানো, পাওয়া বা রাখার কাজে লাগে এমন অনেক যন্ত্রই তোমার চেনা।", "ICT isn't just computers. You already know lots of devices that send, receive or store information."),
        mock: {type: "table", cols: [b("যন্ত্র", "Device"), b("কী কাজে লাগে", "What it's for")], rows: [
          [b("রেডিও", "Radio"), b("খবর, আবহাওয়ার সতর্কবার্তা, গান শোনা", "News, weather warnings, music")],
          [b("টেলিভিশন", "Television"), b("খবর আর অনুষ্ঠান দেখা, টিভিতে ক্লাস", "News and programmes, lessons on TV")],
          [b("মোবাইল ফোন", "Mobile phone"), b("কথা বলা, বার্তা, ছবি তোলা, ইন্টারনেট", "Calls, messages, photos, the internet")],
          [b("কম্পিউটার", "Computer"), b("লেখা, হিসাব, ছবি আঁকা, তথ্য রাখা", "Writing, sums, drawing, storing information")],
          [b("ক্যামেরা", "Camera"), b("ছবি আর ভিডিও ধরে রাখা", "Capturing photos and video")],
          [b("ইন্টারনেট", "Internet"), b("সারা পৃথিবীর কম্পিউটার আর ফোনকে জুড়ে রাখা বিশাল নেটওয়ার্ক", "A huge network joining computers and phones around the world")]
        ]},
        p2: b("এই যন্ত্রগুলো একসাথে কাজ করলে আরও শক্তিশালী হয়। যেমন ফোনের ক্যামেরায় তোলা ছবি ইন্টারনেটে মুহূর্তেই আরেক জেলায় পৌঁছে যায়।", "These devices are even more powerful together. A photo taken on a phone camera reaches another district in moments over the internet.")},

      {id: "devSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোনটা আইসিটি যন্ত্র?", "Which are ICT devices?"),
        p: b("যে যন্ত্র তথ্য পাঠায়, পায়, রাখে বা প্রক্রিয়া করে, সেটা আইসিটি যন্ত্র। প্রতিটি জিনিস ঠিক দলে রাখো।", "A device that sends, receives, stores or processes information is an ICT device. Put each thing in the right group."),
        buckets: [b("আইসিটি যন্ত্র", "ICT device"), b("আইসিটি যন্ত্র নয়", "Not an ICT device")],
        items: [
          {t: b("মোবাইল ফোন", "Mobile phone"), b: 0},
          {t: b("কোদাল", "Spade"), b: 1},
          {t: b("রেডিও", "Radio"), b: 0},
          {t: b("সাইকেল", "Bicycle"), b: 1},
          {t: b("ল্যাপটপ", "Laptop"), b: 0},
          {t: b("প্রেশার কুকার", "Pressure cooker"), b: 1},
          {t: b("ডিজিটাল ক্যামেরা", "Digital camera"), b: 0},
          {t: b("স্কেল (রুলার)", "Ruler"), b: 1}
        ]},

      {id: "devMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("কোন যন্ত্র কী কাজে? জোড়া মেলাও", "Which device does what? Match the pairs"),
        how: b("প্রতিটা যন্ত্রের সাথে তার ঠিক কাজ মেলাও।", "Match each device to its job."),
        pairs: [
          [b("মোবাইল ফোন", "Mobile phone"), b("দূরের মানুষের সাথে কথা বলা", "Talking to someone far away")],
          [b("টেলিভিশন", "Television"), b("ছবিসহ খবর দেখা", "Watching the news with pictures")],
          [b("রেডিও", "Radio"), b("আবহাওয়ার খবর শোনা", "Listening to the weather report")],
          [b("কম্পিউটার", "Computer"), b("লেখা, হিসাব আর আঁকা", "Writing, sums and drawing")],
          [b("ক্যামেরা", "Camera"), b("স্মৃতির ছবি ধরে রাখা", "Keeping memories as photos")],
          [b("এটিএম বুথ", "ATM booth"), b("ব্যাংক থেকে টাকা তোলা", "Taking money out of the bank")]
        ]},

      {id: "life", type: "lesson", tag: b("জীবনের নানা কাজে", "In everyday life"),
        h: b("আইসিটি কোথায় কোথায় কাজে লাগে", "Where ICT helps"),
        terms: [
          [b("শিক্ষা", "Education"), b("টিভি আর অনলাইনে ক্লাস, ভিডিও দেখে শেখা, ইন্টারনেটে পরীক্ষার ফল দেখা", "Lessons on TV and online, learning from videos, checking exam results online")],
          [b("চিকিৎসা", "Health"), b("দূরের চিকিৎসকের পরামর্শ ফোন বা ভিডিও কলে, হাসপাতালে রোগীর তথ্য কম্পিউটারে", "Advice from a distant doctor by phone or video call; patient records on hospital computers")],
          [b("কৃষি", "Farming"), b("আবহাওয়ার খবর, ফসলের রোগের পরামর্শ, বাজারদর জানা", "Weather news, advice on crop diseases, market prices")],
          [b("ব্যবসা", "Business"), b("মোবাইলে টাকা পাঠানো, অনলাইনে কেনাবেচা", "Sending money by mobile, buying and selling online")],
          [b("সরকারি সেবা", "Public services"), b("ইউনিয়ন ডিজিটাল সেন্টারে নানা আবেদন, অনলাইনে বিল দেওয়া", "Applying for services at union digital centres, paying bills online")],
          [b("দুর্যোগে", "In disasters"), b("ঘূর্ণিঝড়ের আগাম সতর্কবার্তা রেডিও, টিভি আর মোবাইলে", "Early cyclone warnings on radio, TV and mobile phones")]
        ],
        box: {t: b("আইসিটি সময় বাঁচায়, খরচ কমায়, আর দূরের মানুষকে কাছে আনে। গ্রামে বসেই শহরের সেবা পাওয়া যায়।", "ICT saves time, cuts costs and brings distant people close. People in villages can get services that once meant a trip to town.")}},

      {id: "rumour", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("ক্লাসের গ্রুপে একটা খবর", "News in the class group"),
        mock: {type: "sms", from: b("ক্লাস ৬ বন্ধুদের গ্রুপ", "Class 6 friends group"), msgs: [
          {t: b("শোন সবাই! কাল নাকি স্কুল বন্ধ। আমার কাজিন বলেছে। সবাইকে জানিয়ে দে!!", "Listen everyone! School's closed tomorrow, apparently. My cousin said so. Tell everyone!!"), time: b("রাত ৯:১২", "9:12 pm")}
        ]},
        q: b("তুমি কী করবে?", "What will you do?"),
        opts: [
          {t: b("সাথে সাথে সব বন্ধুকে জানিয়ে দেব", "Pass it on to all my friends right away"), s: 0,
            res: b("খবরটা সত্যি কি না কেউ জানে না। ভুল হলে অনেকে স্কুলে আসবে না, পড়াও পিছিয়ে যাবে। না জেনে শেয়ার করলে গুজব ছড়ায়।", "Nobody knows if it's true. If it's wrong, lots of students will miss school and fall behind. Sharing without knowing spreads rumours.")},
          {t: b("কিছুই করব না, কাল স্কুলে যাব না", "Do nothing, and just not go tomorrow"), s: 0,
            res: b("যাচাই না করে স্কুল কামাই করা ঠিক নয়। ঘুরেফিরে আসল খবরটা জানার চেষ্টা করা দরকার।", "Missing school without checking isn't wise. You need to find out what's really happening.")},
          {t: b("শিক্ষক বা স্কুলের অফিশিয়াল পেজ থেকে খবরটা যাচাই করব, তারপর শেয়ার করব", "Check with a teacher or the school's official page, then share"), s: 2,
            res: b("ঠিক। আইসিটির কারণে খবর খুব দ্রুত ছড়ায়, ভুল খবরও। যেখান থেকে আসল খবর আসে, সেখান থেকে যাচাই করে নেওয়াই বুদ্ধিমানের কাজ।", "Right. ICT makes news spread very fast, wrong news included. The smart move is to check with the place the real news comes from.")}
        ]},

      {id: "good", type: "lesson", tag: b("সুবিধা আর সাবধানতা", "Benefits and care"),
        h: b("ভালো দিক, আর যা মনে রাখতে হবে", "The good side, and what to keep in mind"),
        mock: {type: "table", cols: [b("সুবিধা", "Benefits"), b("সাবধানতা", "Take care")], rows: [
          [b("খুব কম সময়ে খবর পাওয়া যায়", "News arrives very quickly"), b("ভুল খবরও একইভাবে ছড়ায়", "Wrong news spreads just as fast")],
          [b("ঘরে বসে শেখা আর সেবা নেওয়া যায়", "You can learn and get services from home"), b("বেশি সময় স্ক্রিনে থাকলে চোখ আর ঘুমের ক্ষতি", "Too much screen time hurts your eyes and sleep")],
          [b("দূরের আত্মীয়ের সাথে কথা আর দেখা", "You can talk to and see faraway relatives"), b("অচেনা কাউকে নিজের তথ্য দেওয়া বিপজ্জনক", "Giving your details to strangers is dangerous")]
        ]},
        p2: b("আইসিটি একটা শক্তিশালী হাতিয়ার। বুঝেশুনে ব্যবহার করলে এটা আমাদের জীবন সহজ করে। নিরাপদ ব্যবহারের নিয়ম তৃতীয় অধ্যায়ে আরও বিস্তারিত শিখবে।", "ICT is a powerful tool. Used wisely, it makes life easier. You'll learn more about using it safely in Chapter 3.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("আইসিটির পূর্ণরূপ কী?", "What does ICT stand for?"),
            o: [b("Internet and Computer Technology", "Internet and Computer Technology"), b("Information and Communication Technology", "Information and Communication Technology"), b("Information and Computer Training", "Information and Computer Training"), b("International Communication Technology", "International Communication Technology")], a: 1,
            why: b("তথ্য ও যোগাযোগ প্রযুক্তি।", "Information and communication technology.")},
          {q: b("নিচের কোনটি আইসিটি যন্ত্র?", "Which of these is an ICT device?"),
            o: [b("টেলিভিশন", "Television"), b("কোদাল", "Spade"), b("সাইকেল", "Bicycle"), b("হাতুড়ি", "Hammer")], a: 0,
            why: b("টেলিভিশন তথ্য পৌঁছে দেয়।", "A television delivers information.")},
          {q: b("একজনের তথ্য আরেকজনের কাছে পৌঁছানোকে কী বলে?", "What do we call getting information from one person to another?"),
            o: [b("প্রক্রিয়া", "Processing"), b("সংরক্ষণ", "Storing"), b("যোগাযোগ", "Communication"), b("প্রযুক্তি", "Technology")], a: 2,
            why: b("যোগাযোগ মানে তথ্য আদান-প্রদান।", "Communication means exchanging information.")},
          {q: b("নিচের কোনটি সবচেয়ে পুরোনো যোগাযোগের মাধ্যম?", "Which of these ways of communicating is the oldest?"),
            o: [b("টেলিফোন", "Telephone"), b("মোবাইল ফোন", "Mobile phone"), b("টেলিভিশন", "Television"), b("ডাকে চিঠি", "A letter by post")], a: 3,
            why: b("বাকি তিনটি বিদ্যুৎ ও যন্ত্র আসার পরের।", "The other three came after electricity and machines.")},
          {q: b("ঘূর্ণিঝড়ের আগাম খবর পাওয়ার জন্য কোনটি বেশি কাজে লাগে?", "Which helps most in getting early cyclone warnings?"),
            o: [b("ক্যালকুলেটর", "Calculator"), b("রেডিও", "Radio"), b("প্রিন্টার", "Printer"), b("স্ক্যানার", "Scanner")], a: 1,
            why: b("রেডিও বিদ্যুৎ ছাড়াও ব্যাটারিতে চলে আর দূর গ্রামেও পৌঁছায়।", "A radio runs on batteries without mains power and reaches remote villages.")},
          {q: b("ক্লাসের সবার নম্বর যোগ করে গড় বের করা কোন কাজ?", "Adding up everyone's marks to find the average is what kind of work?"),
            o: [b("তথ্য প্রক্রিয়া", "Processing information"), b("তথ্য সংগ্রহ", "Collecting information"), b("তথ্য পাঠানো", "Sending information"), b("তথ্য মুছে ফেলা", "Deleting information")], a: 0,
            why: b("পাওয়া তথ্য থেকে নতুন ফল বের করা হলো প্রক্রিয়া।", "Working out a new result from information you have is processing.")},
          {q: b("একটা খবর সত্যি কি না জানার সবচেয়ে ভালো উপায় কী?", "What's the best way to know whether a piece of news is true?"),
            o: [b("কত মানুষ শেয়ার করেছে দেখা", "See how many people shared it"), b("যে বন্ধু পাঠিয়েছে তাকে বিশ্বাস করা", "Trust the friend who sent it"), b("যে প্রতিষ্ঠানের খবর, তাদের অফিশিয়াল সূত্রে দেখা", "Check the official source of the organisation it's about"), b("শিরোনাম দেখেই বোঝা", "Judge from the headline")], a: 2,
            why: b("অনেকে শেয়ার করলেই খবর সত্যি হয় না।", "Lots of shares don't make news true.")},
          {q: b("ইন্টারনেট কী?", "What is the internet?"),
            o: [b("একটি বড় কম্পিউটার", "One big computer"), b("একটি টিভি চ্যানেল", "A TV channel"), b("একটি মোবাইল কোম্পানি", "A mobile company"), b("সারা পৃথিবীর কম্পিউটার ও ফোনকে জোড়া বিশাল নেটওয়ার্ক", "A huge network joining computers and phones around the world")], a: 3,
            why: b("নেটওয়ার্কের নেটওয়ার্ক।", "A network of networks.")}
        ]},

      {id: "cq", type: "cq", h: b("নানুর ভিডিও কল", "Nanu's video call"),
        stem: [b("রাফির মামা চাকরি করেন মালয়েশিয়ায়। আগে মামার চিঠি আসতে কয়েক সপ্তাহ লাগত। এখন প্রতি শুক্রবার রাফি নানুর মোবাইলে মামার সাথে ভিডিও কলে কথা বলিয়ে দেয়। নানু খুশি, তবে বলেন, \"রাতে ফোন নিয়ে বসে থাকলে কিন্তু চোখ খারাপ হবে।\"", "Rafi's uncle works in Malaysia. His letters used to take weeks to arrive. Now every Friday, Rafi sets up a video call on Nanu's (his grandmother's) phone so she can talk to him. Nanu is happy, but says, \"Sit with that phone all night and you'll ruin your eyes.\"")],
        parts: [
          {lv: "k", m: 1, q: b("তথ্য কাকে বলে?", "What is information?"),
            ans: b("যে কথা, সংখ্যা, ছবি বা শব্দ থেকে আমরা কিছু জানতে পারি, তাকে তথ্য বলে।", "Words, numbers, pictures or sounds that tell us something are information.")},
          {lv: "u", m: 2, q: b("মোবাইল ফোনকে আইসিটি যন্ত্র বলা হয় কেন?", "Why is a mobile phone called an ICT device?"),
            ans: b("মোবাইল ফোন দিয়ে কথা, বার্তা, ছবি ও ভিডিওর মতো তথ্য পাঠানো, পাওয়া আর জমিয়ে রাখা যায়। তথ্য আদান-প্রদান আর সংরক্ষণের কাজ করে বলে এটা আইসিটি যন্ত্র।", "A mobile phone sends, receives and stores information such as calls, messages, photos and video. Because it shares and stores information, it's an ICT device."),
            pts: [b("তথ্য পাঠানো ও পাওয়া", "Sending and receiving information"), b("তথ্য জমিয়ে রাখা", "Storing information")]},
          {lv: "a", m: 3, q: b("রাফির পরিবারে যোগাযোগের মাধ্যম কীভাবে বদলেছে, ব্যাখ্যা করো।", "Explain how the way Rafi's family communicates has changed."),
            ans: b("আগে মামা ডাকে চিঠি পাঠাতেন, যা পৌঁছাতে কয়েক সপ্তাহ লাগত আর শুধু লেখা পাওয়া যেত। এখন মোবাইল ফোন আর ইন্টারনেটের মাধ্যমে ভিডিও কলে তাঁরা সাথে সাথে কথা বলেন, একে অপরকে দেখতেও পান। অর্থাৎ যোগাযোগ ধীর, একমুখী চিঠি থেকে দ্রুত, দুইমুখী আর ছবিসহ যোগাযোগে বদলে গেছে।", "Before, the uncle sent letters by post, which took weeks and carried only writing. Now, with a mobile phone and the internet, they talk at once on video calls and can see each other. Communication has changed from slow, one-way letters to fast, two-way talk with pictures."),
            pts: [b("আগের মাধ্যম: চিঠি, সময় বেশি", "Before: letters, slow"), b("এখনকার মাধ্যম: মোবাইল ও ইন্টারনেট", "Now: mobile and the internet"), b("পরিবর্তনের তুলনা", "Compares the change")]},
          {lv: "h", m: 4, q: b("নানুর সতর্কবাণীটি কতটা যৌক্তিক? তোমার মত দাও।", "How sensible is Nanu's warning? Give your view."),
            ans: [b("নানুর কথা যৌক্তিক। মোবাইল যোগাযোগ সহজ করেছে, এটা যেমন সত্য, তেমনি বেশিক্ষণ, বিশেষ করে রাতে অন্ধকারে স্ক্রিনের দিকে তাকিয়ে থাকলে চোখে চাপ পড়ে আর ঘুমের ক্ষতি হয়।", "Nanu's point is sensible. The phone has made contact easier, but staring at a screen for a long time, especially at night in the dark, strains the eyes and harms sleep."),
              b("তাই সমাধান হলো মোবাইল বাদ দেওয়া নয়, সঠিক নিয়মে ব্যবহার করা: নির্দিষ্ট সময় ঠিক করে কথা বলা, আলো জ্বালিয়ে ফোন দেখা, মাঝে মাঝে চোখকে বিশ্রাম দেওয়া। এভাবে আইসিটির সুবিধা নেওয়া যায়, ক্ষতিও এড়ানো যায়।", "So the answer isn't to give up the phone but to use it well: set a time for calls, use it with the lights on, and rest your eyes now and then. That way you get the benefits of ICT and avoid the harm.")],
            pts: [b("নানুর কথা যৌক্তিক কেন", "Why Nanu is right"), b("মোবাইলের উপকারও স্বীকার", "Also recognises the benefits"), b("সঠিক ব্যবহারের উপায়", "Ways to use it well"), b("নিজের সুস্পষ্ট মত", "A clear view of their own")]}
        ],
        tnote: b("ষষ্ঠ শ্রেণির শিক্ষার্থীদের জন্য উত্তর ছোট রাখতে বলুন। উচ্চতর দক্ষতার অংশে \"হ্যাঁ, কারণ...\" দিয়ে শুরু করার অভ্যাস করান।", "Ask Class 6 students to keep answers short. For the higher-skills part, practise starting with \"Yes, because...\".")},

      {id: "end", type: "end"}
    ]
  };
})();
