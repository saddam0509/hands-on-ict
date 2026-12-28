/* Class 7, Chapter 5: The internet for learning.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["7-5"] = {
    cls: "7", n: 5, mins: 85,
    title: b("শিক্ষায় ইন্টারনেটের ব্যবহার", "The internet for learning"),
    blurb: b("ই-বুক, শিক্ষার ওয়েবসাইট আর ভিডিও, অনলাইন অভিধান, উইকিপিডিয়া, কোন তথ্য বিশ্বাস করবে তা যাচাই, আর মন দিয়ে পড়ার অভ্যাস।", "E-books, learning websites and videos, online dictionaries, Wikipedia, checking which information to trust, and staying focused while you study."),
    outcomes: [
      b("পড়াশোনায় ইন্টারনেটের নানা উৎস ব্যবহার করতে পারবে", "Use different online sources for study"),
      b("ই-বুক ও অনলাইন অভিধানের সুবিধা বলতে পারবে", "Describe the benefits of e-books and online dictionaries"),
      b("তথ্য নির্ভরযোগ্য কি না, যাচাই করতে পারবে", "Check whether information is reliable"),
      b("উৎস উল্লেখ করে তথ্য ব্যবহার করতে পারবে", "Use information and name its source"),
      b("অনলাইনে পড়ার সময় মনোযোগ ধরে রাখার উপায় বলতে পারবে", "Name ways to stay focused when studying online")
    ],
    summary: [
      b("ই-বুক হলো বইয়ের ডিজিটাল রূপ, ফোন বা কম্পিউটারে পড়া যায়। জাতীয় পাঠ্যবইয়ের ই-বুকও অনলাইনে পাওয়া যায়।", "An e-book is the digital form of a book, read on a phone or computer. The national textbooks are also available online as e-books."),
      b("শিক্ষার ওয়েবসাইট আর ভিডিওতে কঠিন বিষয় ছবি আর উদাহরণে সহজ হয়।", "Learning websites and videos make hard topics easier with pictures and examples."),
      b("অনলাইন অভিধানে শব্দের অর্থ, উচ্চারণ আর উদাহরণ পাওয়া যায়।", "Online dictionaries give a word's meaning, pronunciation and examples."),
      b("উইকিপিডিয়া যে কেউ লিখতে পারে, তাই সেখানে দেওয়া উৎস মিলিয়ে নিতে হয়।", "Anyone can edit Wikipedia, so check the sources it lists."),
      b("তথ্য যাচাই: কে লিখেছে, কবে লিখেছে, অন্য নির্ভরযোগ্য উৎসেও আছে কি না।", "To check information: who wrote it, when, and whether other reliable sources agree."),
      b("পড়ার সময় অপ্রয়োজনীয় ট্যাব আর নোটিফিকেশন বন্ধ রাখলে মনোযোগ থাকে।", "Closing extra tabs and notifications while you study keeps you focused.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: চাঁদে মানুষ যাওয়া নিয়ে দুটো ভিন্ন দাবি।", "First question: two different claims about the Moon landing.")},
        {m: 12, t: b("ই-বুক, শিক্ষার সাইট, অভিধান। সম্ভব হলে পাঠ্যবইয়ের ই-বুক খুলে দেখান।", "E-books, learning sites, dictionaries. If you can, open the textbook e-book on screen.")},
        {m: 10, t: b("উইকিপিডিয়া; সিদ্ধান্তের প্রশ্ন।", "Wikipedia; the decision question.")},
        {m: 12, t: b("তথ্য যাচাইয়ের ধাপ আর উৎস বাছাই খেলা।", "Steps for checking information and the source sorting game.")},
        {m: 8, t: b("মনোযোগ ধরে রাখা; শিক্ষার্থীদের নিজেদের অভ্যাস নিয়ে কথা বলুন।", "Staying focused; talk about students' own habits.")},
        {m: 35, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("ছাপা বই আর ই-বুক, কোনটায় পড়তে তোমার ভালো লাগে? কেন?", "Do you prefer printed books or e-books? Why?"),
        b("ভুল তথ্য দিয়ে গৃহকাজ করলে কী হতে পারে?", "What could happen if you did homework from wrong information?"),
        b("পড়তে বসে কোন জিনিস তোমার মনোযোগ সবচেয়ে বেশি কাড়ে?", "What distracts you most when you sit down to study?")
      ],
      homework: b("তোমার পছন্দের একটা বিষয় (যেমন একটা পাখি, নদী বা আবিষ্কার) নিয়ে অন্তত দুটো নির্ভরযোগ্য উৎস থেকে পাঁচটা তথ্য লেখো। প্রতিটা তথ্যের পাশে উৎসের নাম দাও।", "Pick a topic you like (a bird, a river, an invention). Write five facts from at least two reliable sources, and name the source beside each fact.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("কোনটা সত্যি?", "Which is true?"),
        p: b("নিলয় \"চাঁদে মানুষ\" খুঁজে দুটো জিনিস পেল। একটা অচেনা ব্লগে লেখা, \"চাঁদে যাওয়া পুরোটাই সাজানো নাটক।\" আরেকটা মহাকাশ গবেষণা সংস্থার নিজের ওয়েবসাইট, যেখানে ১৯৬৯ সালের অভিযানের ছবি, তারিখ আর নভোচারীদের নাম আছে।", "Niloy searched \"humans on the Moon\" and found two things. An unknown blog says, \"The Moon landing was all staged.\" The space agency's own website has photos, dates and the astronauts' names from the 1969 mission."),
        q: b("নিলয় কোনটার ওপর ভরসা করবে?", "Which should Niloy trust?"),
        opts: [
          {t: b("ব্লগটা, কারণ ওটা চমকপ্রদ", "The blog, because it's more exciting"), s: 0,
            res: b("চমকপ্রদ হলেই সত্যি হয় না। কে লিখেছে, কোন প্রমাণ দিয়েছে, তা দেখা দরকার।", "Exciting doesn't mean true. Check who wrote it and what proof it gives.")},
          {t: b("যেটা আগে এসেছে, সেটা", "Whichever came up first"), s: 0,
            res: b("সার্চে আগে আসা মানেই সবচেয়ে নির্ভরযোগ্য নয়।", "Appearing first in a search doesn't make it the most reliable.")},
          {t: b("গবেষণা সংস্থার ওয়েবসাইট, আর অন্য নির্ভরযোগ্য উৎসেও মিলিয়ে নেবে", "The agency's website, and check it against other reliable sources too"), s: 2,
            res: b("ঠিক। যে প্রতিষ্ঠান নিজে কাজটা করেছে, তাদের প্রমাণসহ তথ্য বেশি নির্ভরযোগ্য। ইন্টারনেট পড়াশোনার বড় সহায়, যদি তথ্য যাচাই করে নিতে জানো। আজ সেটাই শিখবে।", "Right. Information with evidence from the organisation that did the work is more reliable. The internet is a great help for study, as long as you know how to check what you read. That's today's lesson.")}
        ]},

      {id: "tools", type: "lesson", tag: b("পড়াশোনার সঙ্গী", "Study helpers"),
        h: b("ইন্টারনেটে শেখার নানা উপায়", "Ways to learn online"),
        terms: [
          [b("ই-বুক", "E-books"), b("বইয়ের ডিজিটাল রূপ। ব্যাগ ভারী হয় না, শব্দ খোঁজা যায়, অক্ষর বড় করা যায়। পাঠ্যবইয়ের ই-বুক সরকারি ওয়েবসাইটে বিনা মূল্যে পাওয়া যায়।", "The digital form of a book. Your bag stays light, you can search for words and enlarge the text. Textbook e-books are free on the government website.")],
          [b("শিক্ষার ওয়েবসাইট ও ভিডিও", "Learning websites and videos"), b("ছবি, অ্যানিমেশন আর উদাহরণ দিয়ে কঠিন বিষয় বোঝায়। একই ভিডিও বারবার দেখা যায়।", "Explain hard topics with pictures, animations and examples. You can rewatch as often as you like.")],
          [b("অনলাইন অভিধান", "Online dictionaries"), b("শব্দের অর্থ, উচ্চারণ শোনা আর বাক্যে ব্যবহারের উদাহরণ।", "Meanings, spoken pronunciation and example sentences.")],
          [b("অনলাইন অনুশীলন", "Online practice"), b("কুইজ আর অনুশীলনী সাথে সাথে ঠিক-ভুল জানিয়ে দেয়।", "Quizzes and exercises tell you right away what's right or wrong.")],
          [b("ভিডিও ক্লাস", "Video classes"), b("দূরের শিক্ষকের ক্লাস ঘরে বসে।", "A distant teacher's class from home.")]
        ]},

      {id: "wiki", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("উইকিপিডিয়া থেকে গৃহকাজ", "Homework from Wikipedia"),
        p: b("তাসনিম শিক্ষক দিবস নিয়ে লিখবে। উইকিপিডিয়ার একটা নিবন্ধে প্রায় সব তথ্য পেয়েছে। নিবন্ধের শেষে \"তথ্যসূত্র\" অংশে কয়েকটা উৎসের নাম দেওয়া আছে।", "Tasnim is writing about Teachers' Day. A Wikipedia article has almost everything. At the end there's a \"References\" section listing several sources."),
        q: b("তাসনিমের সবচেয়ে ভালো কাজ কোনটি?", "What's the best thing for Tasnim to do?"),
        opts: [
          {t: b("পুরো নিবন্ধ কপি করে নিজের নামে জমা দেওয়া", "Copy the whole article and hand it in as hers"), s: 0,
            res: b("এটা প্লেজিয়ারিজম, অর্থাৎ লেখা চুরি। আর কিছু শেখাও হয় না।", "That's plagiarism, which is stealing writing. And she learns nothing.")},
          {t: b("উইকিপিডিয়া একদম বাদ দেওয়া, ওখানে সব ভুল", "Avoid Wikipedia completely, it's all wrong"), s: 1,
            res: b("সব ভুল নয়, বেশির ভাগ তথ্যই কাজের। তবে যে কেউ লিখতে পারে বলে মিলিয়ে নেওয়া দরকার।", "It's not all wrong; most of it is useful. But anyone can edit it, so it needs checking.")},
          {t: b("তথ্যসূত্র ধরে মূল উৎস মিলিয়ে নিজের ভাষায় লেখা আর উৎসের নাম দেওয়া", "Follow the references to check the original sources, write it in her own words and name the sources"), s: 2,
            res: b("ঠিক। উইকিপিডিয়া খোঁজ শুরুর ভালো জায়গা। সেখানকার তথ্যসূত্র ধরে মূল উৎস দেখলে তথ্য নিশ্চিত হয়। নিজের ভাষায় লিখলে শেখাও হয়।", "Right. Wikipedia is a good place to start. Following its references to the original sources confirms the facts. Writing in her own words means she actually learns it.")}
        ]},

      {id: "check", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("তথ্য যাচাইয়ের ধাপ", "Steps for checking information"),
        p: b("ইন্টারনেটে একটা অবাক করা তথ্য পেলে কী করবে, ক্রম সাজাও।", "Put in order what to do when you find a surprising fact online."),
        steps: [
          b("দেখা, কে বা কোন প্রতিষ্ঠান লিখেছে", "See who or which organisation wrote it"),
          b("দেখা, কবে লেখা হয়েছে, পুরোনো কি না", "See when it was written, and whether it's out of date"),
          b("প্রমাণ বা উৎসের উল্লেখ আছে কি না খোঁজা", "Look for evidence or named sources"),
          b("অন্তত আরেকটা নির্ভরযোগ্য উৎসে মিলিয়ে দেখা", "Check it against at least one other reliable source"),
          b("সন্দেহ থাকলে শিক্ষককে জিজ্ঞেস করা", "Ask a teacher if you're still unsure")],
        after: b("সব ধাপ মিললে তবেই তথ্যটা গৃহকাজে ব্যবহার করো, আর উৎসের নাম লিখে দাও।", "Only once it passes every step should you use it in homework, with the source named.")},

      {id: "srcSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কতটা ভরসা করা যায়?", "How far can you trust it?"),
        buckets: [b("বেশি নির্ভরযোগ্য", "More reliable"), b("যাচাই করে নিতে হবে", "Needs checking")],
        items: [
          {t: b("পাঠ্যবইয়ের সরকারি ই-বুক", "The official textbook e-book"), b: 0},
          {t: b("অচেনা পেজে \"শেয়ার না করলে বিপদ!\" পোস্ট", "A post on an unknown page saying \"Share or something bad will happen!\""), b: 1},
          {t: b("আবহাওয়া অধিদপ্তরের ওয়েবসাইটে পূর্বাভাস", "The weather department's website forecast"), b: 0},
          {t: b("কারও ব্যক্তিগত ব্লগের মতামত", "Opinions on someone's personal blog"), b: 1},
          {t: b("নাম আর উৎসহীন একটা ভিডিও", "A video with no name or source"), b: 1},
          {t: b("বিশ্ববিদ্যালয়ের গবেষণা প্রতিবেদন", "A university research report"), b: 0},
          {t: b("দশ বছর আগের খবর, আজকের বলে শেয়ার হচ্ছে", "A ten-year-old news story shared as today's"), b: 1}
        ]},

      {id: "focus", type: "lesson", tag: b("মন দিয়ে পড়া", "Staying focused"),
        h: b("পড়তে বসে মনোযোগ", "Focus while studying"),
        p: b("ইন্টারনেটে পড়তে বসলে সহজেই মন অন্যদিকে চলে যায়: একটা নোটিফিকেশন, একটা মজার ভিডিও, তারপর আরেকটা। এক ঘণ্টা পর দেখা যায় পড়া কিছুই হয়নি।", "Studying online, it's easy to drift: one notification, one funny video, then another. An hour later, no studying has happened."),
        terms: [
          [b("দরকারি ট্যাব শুধু", "Only the tabs you need"), b("পড়ার সময় অন্য ট্যাব আর অ্যাপ বন্ধ রাখো।", "Close other tabs and apps while you study.")],
          [b("নোটিফিকেশন বন্ধ", "Notifications off"), b("পড়ার সময়টুকু ফোনের শব্দ আর বার্তা বন্ধ।", "Silence your phone and messages while you study.")],
          [b("ছোট ছোট বিরতি", "Short breaks"), b("২৫ মিনিট পড়া, ৫ মিনিট বিশ্রাম।", "Study 25 minutes, rest 5.")],
          [b("চোখের যত্ন", "Eye care"), b("প্রতি ২০ মিনিটে ২০ সেকেন্ড দূরে তাকাও।", "Every 20 minutes, look into the distance for 20 seconds.")]
        ],
        box: {t: b("ইন্টারনেট পড়ার বই খুঁজে দিতে পারে, কিন্তু পড়াটা তোমাকেই করতে হয়।", "The internet can find the book for you, but you still have to do the reading.")}},

      {id: "studyCatch", type: "game", game: "catch", need: 5, tag: b("খেলা", "Game"),
        h: b("মনোযোগের বন্ধু ধরো!", "Catch the focus helpers!"),
        how: b("অনলাইনে পড়ার সময় যে অভ্যাসগুলো মনোযোগ ধরে রাখে, শুধু সেগুলোতে চাপ দাও। ৫টা ধরলেই জয়!", "Tap only the habits that keep you focused while studying online. Catch 5 to win!"),
        target: b("মনোযোগের অভ্যাস", "Focus habits"),
        items: [
          {t: b("পড়ার সময় নোটিফিকেশন বন্ধ", "Notifications off while studying"), ok: true},
          {t: b("২৫ মিনিট পড়া, ৫ মিনিট বিরতি", "25 minutes of study, a 5-minute break"), ok: true},
          {t: b("খাতায় ছোট নোট লেখা", "Making short notes in a notebook"), ok: true},
          {t: b("শুধু দরকারি একটা ট্যাব খোলা", "Only the one tab you need open"), ok: true},
          {t: b("ভিডিও শেষে নিজেকে প্রশ্ন করা", "Quizzing yourself after a video"), ok: true},
          {t: b("পড়তে পড়তে গেম খেলা", "Playing games while studying"), ok: false},
          {t: b("একসাথে দশটা ট্যাব খোলা", "Ten tabs open at once"), ok: false},
          {t: b("প্রতি মিনিটে মেসেজ দেখা", "Checking messages every minute"), ok: false},
          {t: b("মাঝরাত পর্যন্ত ভিডিও দেখা", "Watching videos until midnight"), ok: false}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("বইয়ের ডিজিটাল রূপকে কী বলে?", "What is the digital form of a book called?"),
            o: [b("ব্লগ", "Blog"), b("ই-বুক", "E-book"), b("ব্রাউজার", "Browser"), b("ফুটার", "Footer")], a: 1,
            why: b("ফোন বা কম্পিউটারে পড়া যায়।", "Read on a phone or computer.")},
          {q: b("শব্দের অর্থ আর উচ্চারণ জানতে কী ব্যবহার করবে?", "What would you use to find a word's meaning and pronunciation?"),
            o: [b("অনলাইন অভিধান", "An online dictionary"), b("স্প্রেডশিট", "A spreadsheet"), b("প্রিন্টার", "A printer"), b("পেনড্রাইভ", "A pen drive")], a: 0,
            why: b("উচ্চারণও শোনা যায়।", "You can hear the pronunciation too.")},
          {q: b("উইকিপিডিয়ার তথ্য মিলিয়ে নিতে হয় কেন?", "Why should Wikipedia be checked?"),
            o: [b("টাকা লাগে বলে", "Because it costs money"), b("ইংরেজিতে বলে", "Because it's in English"), b("যে কেউ লিখতে পারে বলে", "Because anyone can edit it"), b("খুব পুরোনো বলে", "Because it's very old")], a: 2,
            why: b("তথ্যসূত্র ধরে মূল উৎস দেখা যায়।", "Its references lead to the original sources.")},
          {q: b("কোন উৎসটি বেশি নির্ভরযোগ্য?", "Which source is more reliable?"),
            o: [b("নামহীন ভিডিও", "A video with no name"), b("অচেনা পেজের পোস্ট", "A post from an unknown page"), b("বন্ধুর শোনা কথা", "Something a friend heard"), b("সরকারি দপ্তরের ওয়েবসাইট", "A government department's website")], a: 3,
            why: b("দায়িত্বশীল প্রতিষ্ঠানের নিজের তথ্য।", "It's the responsible organisation's own information.")},
          {q: b("তথ্য যাচাইয়ের সময় দেখতে হয়—", "When checking information, you look at:"),
            st: [b("কে লিখেছে", "who wrote it"), b("কবে লিখেছে", "when it was written"), b("কতজন লাইক দিয়েছে", "how many likes it has")],
            o: I2, a: 0, why: b("লাইক বেশি হলেই তথ্য সত্যি হয় না, তাই iii ঠিক নয়।", "Lots of likes don't make it true, so iii is wrong.")},
          {q: b("অন্যের লেখা হুবহু তুলে নিজের নামে দিলে তাকে কী বলে?", "What is handing in someone's writing as your own called?"),
            o: [b("ই-বুক", "E-book"), b("প্লেজিয়ারিজম", "Plagiarism"), b("সার্চ", "Search"), b("ব্যাকআপ", "Backup")], a: 1,
            why: b("নিজের ভাষায় লিখে উৎস উল্লেখ করতে হয়।", "Write in your own words and name the source.")},
          {q: b("অনলাইনে পড়ার সময় মনোযোগ ধরে রাখার উপায় কোনটি?", "Which helps you stay focused when studying online?"),
            o: [b("সব নোটিফিকেশন চালু রাখা", "Keeping all notifications on"), b("দশটা ট্যাব খোলা রাখা", "Keeping ten tabs open"), b("পাশে গেম চালু রাখা", "Running a game alongside"), b("অপ্রয়োজনীয় ট্যাব বন্ধ রাখা", "Closing tabs you don't need")], a: 3,
            why: b("যত কম বাধা, তত বেশি মনোযোগ।", "Fewer distractions, more focus.")},
          {q: b("পর্দায় একটানা তাকিয়ে থাকলে প্রতি ২০ মিনিটে কী করা উচিত?", "Looking at a screen for a long time, what should you do every 20 minutes?"),
            o: [b("২০ সেকেন্ড দূরে তাকানো", "Look into the distance for 20 seconds"), b("পর্দা আরও উজ্জ্বল করা", "Make the screen brighter"), b("চোখ বন্ধ করে ঘুমানো", "Close your eyes and sleep"), b("কিছুই না", "Nothing")], a: 0,
            why: b("এতে চোখের ক্লান্তি কমে।", "It eases eye strain.")}
        ]},

      {id: "cq", type: "cq", h: b("পায়েলের প্রকল্প", "Payel's project"),
        stem: [b("পায়েল \"বাংলাদেশের নদী\" নিয়ে একটা প্রকল্প করছে। সে পাঠ্যবইয়ের ই-বুক থেকে মূল তথ্য নিল, শিক্ষার একটা ওয়েবসাইটের ভিডিও দেখে নদীর গতিপথ বুঝল, আর অনলাইন অভিধানে \"মোহনা\" শব্দের অর্থ দেখল। তার বন্ধু মুনা একটা পোস্ট পাঠাল, যাতে লেখা \"বাংলাদেশে নদী এক হাজারটি\", কিন্তু কোনো উৎস নেই। পায়েল লক্ষ করল, পড়ার সময় বারবার নোটিফিকেশন এসে তার মন সরিয়ে দিচ্ছে।", "Payel is doing a project on the rivers of Bangladesh. She took the main facts from the textbook e-book, watched a video on a learning website to understand how the rivers flow, and looked up the word \"estuary\" in an online dictionary. Her friend Muna sent a post saying \"Bangladesh has one thousand rivers\", with no source. Payel noticed that notifications kept pulling her attention away while she studied.")],
        parts: [
          {lv: "k", m: 1, q: b("ই-বুক কী?", "What is an e-book?"),
            ans: b("বইয়ের ডিজিটাল রূপকে ই-বুক বলে, যা ফোন, ট্যাবলেট বা কম্পিউটারে পড়া যায়।", "An e-book is the digital form of a book, read on a phone, tablet or computer.")},
          {lv: "u", m: 2, q: b("পড়াশোনায় অনলাইন অভিধান কীভাবে সাহায্য করে?", "How does an online dictionary help with study?"),
            ans: b("অনলাইন অভিধানে অচেনা শব্দ লিখলেই সাথে সাথে তার অর্থ পাওয়া যায়, উচ্চারণ শোনা যায়, আর বাক্যে কীভাবে ব্যবহার হয় তার উদাহরণও থাকে। ফলে পড়া থামিয়ে মোটা অভিধান ঘাঁটতে হয় না, শব্দটা ঠিকভাবে শেখাও হয়।", "Type an unfamiliar word into an online dictionary and you instantly get its meaning, hear its pronunciation and see example sentences. So you don't have to stop and leaf through a heavy dictionary, and you learn the word properly."),
            pts: [b("সাথে সাথে অর্থ", "Meaning at once"), b("উচ্চারণ ও উদাহরণ", "Pronunciation and examples")]},
          {lv: "a", m: 3, q: b("পায়েল প্রকল্পের কাজে ইন্টারনেটের কোন কোন উৎস কীভাবে ব্যবহার করেছে, ব্যাখ্যা করো।", "Explain which online sources Payel used for her project and how."),
            ans: b("পায়েল তিন রকম উৎস ব্যবহার করেছে। প্রথমত, পাঠ্যবইয়ের সরকারি ই-বুক থেকে মূল তথ্য নিয়েছে, যা নির্ভরযোগ্য। দ্বিতীয়ত, শিক্ষার ওয়েবসাইটের ভিডিও দেখে নদীর গতিপথ বুঝেছে, কারণ ছবি আর অ্যানিমেশনে বিষয়টা সহজ হয়। তৃতীয়ত, অনলাইন অভিধানে \"মোহনা\" শব্দের অর্থ দেখে অচেনা শব্দ বুঝে নিয়েছে। এভাবে সে বই, ভিডিও আর অভিধান মিলিয়ে বিষয়টা ভালো করে শিখেছে।", "Payel used three kinds of source. First, she took the main facts from the official textbook e-book, which is reliable. Second, she watched a learning website's video to understand how the rivers flow, since pictures and animation make it easier. Third, she looked up \"estuary\" in an online dictionary to understand an unfamiliar word. Combining book, video and dictionary, she learned the topic well."),
            pts: [b("ই-বুক থেকে মূল তথ্য", "Main facts from the e-book"), b("ভিডিওতে বোঝা", "Understanding from the video"), b("অভিধানে শব্দার্থ", "Word meaning from the dictionary")]},
          {lv: "h", m: 4, q: b("মুনার পাঠানো তথ্য আর পায়েলের মনোযোগের সমস্যা বিশ্লেষণ করে তার করণীয় সম্পর্কে মত দাও।", "Analyse Muna's post and Payel's focus problem, and give your view on what she should do."),
            ans: [b("মুনার পোস্টে কোনো উৎস নেই, তাই এটা সরাসরি প্রকল্পে লেখা ঠিক হবে না। পায়েলের উচিত পাঠ্যবই বা নদী নিয়ে কাজ করা সরকারি প্রতিষ্ঠানের ওয়েবসাইটের মতো নির্ভরযোগ্য উৎসে সংখ্যাটা মিলিয়ে দেখা। দুটো উৎসে মিললে তবেই সে লিখবে, আর উৎসের নাম দেবে। না মিললে ভুল তথ্য বাদ দেবে, আর মুনাকেও জানাতে পারে।", "Muna's post has no source, so Payel shouldn't put it straight into her project. She should check the number in reliable sources such as the textbook or the website of a government body that works on rivers. Only if two sources agree should she use it, and name the source. If they don't, she drops it and can let Muna know too."),
              b("মনোযোগের জন্য পড়ার সময় তার উচিত নোটিফিকেশন বন্ধ রাখা আর শুধু দরকারি ট্যাব খোলা রাখা। ২৫ মিনিট পড়ে ৫ মিনিট বিরতি নিলে ক্লান্তি কম হবে। এভাবে সঠিক তথ্য আর মনোযোগ দুটো মিলিয়েই তার প্রকল্প ভালো হবে।", "For focus, she should turn notifications off and keep only the tabs she needs while studying. Taking a 5-minute break every 25 minutes eases tiredness. With accurate information and good focus together, her project will be stronger.")],
            pts: [b("উৎসহীন তথ্য শনাক্ত", "Spots the unsourced claim"), b("নির্ভরযোগ্য উৎসে যাচাই", "Checks it in reliable sources"), b("নোটিফিকেশন ও ট্যাব", "Notifications and tabs"), b("বিরতির অভ্যাস", "The habit of breaks")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
