/* Class 6, Chapter 5: Introducing the internet.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }

  window.ICT.chapters["6-5"] = {
    cls: "6", n: 5, mins: 90,
    title: b("ইন্টারনেট পরিচিতি", "Introducing the internet"),
    blurb: b("ইন্টারনেট কী আর কীভাবে যুক্ত হওয়া যায়, ওয়েব ব্রাউজার, ওয়েবসাইটের ঠিকানা, সার্চ ইঞ্জিনে খোঁজা, আর নিজের হাতে একটা ইমেইল পাঠানো।", "What the internet is and how to get online, web browsers, website addresses, searching, and sending an email yourself."),
    outcomes: [
      b("ইন্টারনেট কী তা বলতে পারবে", "Say what the internet is"),
      b("ইন্টারনেটে যুক্ত হওয়ার কয়েকটি উপায় বলতে পারবে", "Describe some ways to get online"),
      b("ওয়েব ব্রাউজার, ওয়েবসাইট আর সার্চ ইঞ্জিনের পার্থক্য বুঝবে", "Tell apart a web browser, a website and a search engine"),
      b("ঠিক শব্দ দিয়ে ইন্টারনেটে তথ্য খুঁজতে পারবে", "Search the internet with good keywords"),
      b("সঠিকভাবে একটা ইমেইল লিখে পাঠাতে পারবে", "Write and send an email properly")
    ],
    summary: [
      b("ইন্টারনেট হলো সারা পৃথিবীর কোটি কোটি কম্পিউটার আর ফোনকে জোড়া বিশাল নেটওয়ার্ক।", "The internet is a huge network joining billions of computers and phones around the world."),
      b("মোবাইল ডেটা, ব্রডব্যান্ড বা ওয়াই-ফাই দিয়ে ইন্টারনেটে যুক্ত হওয়া যায়।", "You can get online with mobile data, broadband or Wi-Fi."),
      b("ওয়েবসাইট দেখার সফটওয়্যার হলো ওয়েব ব্রাউজার, যেমন ক্রোম, ফায়ারফক্স।", "A web browser, such as Chrome or Firefox, is the software for viewing websites."),
      b("সার্চ ইঞ্জিন ইন্টারনেটে তথ্য খুঁজে দেয়; অল্প কয়েকটা ঠিক শব্দ দিয়ে খুঁজলে ভালো ফল আসে।", "A search engine finds information online; a few well-chosen words give the best results."),
      b("ইমেইল ঠিকানার গঠন: নাম@ডোমেইন, যেমন rina.akter@example.com।", "An email address looks like name@domain, for example rina.akter@example.com."),
      b("ইমেইলে প্রাপক, বিষয়, মূল লেখা আর দরকার হলে সংযুক্তি (অ্যাটাচমেন্ট) থাকে।", "An email has a recipient, a subject, a message and, if needed, an attachment.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: চট্টগ্রামে ছবি পাঠানো।", "First question: sending a photo to Chattogram.")},
        {m: 12, t: b("ইন্টারনেট কী আর কীভাবে যুক্ত হয়। ক্লাসে কাদের বাসায় কোন ধরনের সংযোগ আছে, জিজ্ঞেস করুন।", "What the internet is and how people connect. Ask which kind of connection students have at home.")},
        {m: 15, t: b("ব্রাউজার, ওয়েবসাইট, ঠিকানা আর সার্চ ইঞ্জিন; বাছাই খেলা।", "Browsers, websites, addresses and search engines; the sorting game.")},
        {m: 10, t: b("ঠিক শব্দে খোঁজা: সিদ্ধান্তের প্রশ্ন। প্রজেক্টরে আসল সার্চ করে দেখাতে পারেন।", "Searching with good words: the decision question. You could run a real search on the projector.")},
        {m: 15, t: b("ইমেইলের গঠন আর ইমেইল ল্যাব।", "How an email is built, and the email lab.")},
        {m: 30, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন জোড়ায়।", "MCQs together; the creative question in pairs.")}
      ],
      discuss: [
        b("ইন্টারনেট না থাকলে তোমার পরিবারের কোন কোন কাজ আটকে যাবে?", "Which of your family's jobs would get stuck without the internet?"),
        b("ইন্টারনেটে পাওয়া সব তথ্যই কি সত্যি? কীভাবে বুঝবে?", "Is everything you find online true? How can you tell?"),
        b("ইমেইলে বিষয় না লিখলে প্রাপকের কী অসুবিধা হয়?", "What problem does an email with no subject cause the reader?")
      ],
      homework: b("সার্চ ইঞ্জিনে দুইভাবে খুঁজে দেখো (বড়দের সাথে): একবার পুরো বাক্য লিখে, একবার শুধু মূল দুই-তিনটা শব্দ দিয়ে। কোনটায় তাড়াতাড়ি দরকারি তথ্য পেলে, খাতায় লেখো।", "With an adult, search two ways: once with a whole sentence, once with just the two or three key words. Write down which found what you needed faster.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("এক মুহূর্তে চট্টগ্রামে", "In Chattogram in a moment"),
        p: b("ঢাকায় বসে রুমানা তার নতুন আঁকা ছবিটা মোবাইলে তুলে চট্টগ্রামের খালাতো বোনকে পাঠাল। দুই সেকেন্ডের মধ্যে উত্তর এল: \"দারুণ হয়েছে!\"", "In Dhaka, Rumana photographed her new painting with her phone and sent it to her cousin in Chattogram. Within two seconds the reply came: \"That's brilliant!\""),
        q: b("ছবিটা এত তাড়াতাড়ি পৌঁছাল কীভাবে?", "How did the photo get there so fast?"),
        opts: [
          {t: b("ফোন থেকে ফোনে সরাসরি উড়ে গেছে", "It flew straight from one phone to the other"), s: 0,
            res: b("ফোনগুলো এত দূরে সরাসরি কথা বলতে পারে না। মাঝে আরও অনেক যন্ত্র আর তার কাজ করে।", "Phones can't talk directly over such distances. Lots of equipment and cables do the work in between.")},
          {t: b("ডাকঘর দিয়ে গেছে", "It went through the post office"), s: 0,
            res: b("ডাকে পৌঁছাতে অন্তত কয়েক দিন লাগত।", "By post it would take at least a few days.")},
          {t: b("ইন্টারনেট দিয়ে, যা পৃথিবীর কোটি কোটি যন্ত্রকে একসাথে জুড়ে রেখেছে", "Over the internet, which joins billions of devices together"), s: 2,
            res: b("ঠিক। রুমানার ফোন মোবাইল টাওয়ারে, টাওয়ার থেকে তার আর যন্ত্রের পথ ধরে ছবিটা চট্টগ্রামে পৌঁছেছে, সবটা চোখের পলকে। এই বিশাল জালের নামই ইন্টারনেট।", "Right. Rumana's phone sent it to a mobile tower, and from there it travelled along cables and equipment to Chattogram, all in the blink of an eye. That huge web is the internet.")}
        ]},

      {id: "net", type: "lesson", tag: b("ইন্টারনেট", "The internet"),
        h: b("নেটওয়ার্কের নেটওয়ার্ক", "A network of networks"),
        p: b("দুই বা তার বেশি কম্পিউটার যুক্ত থাকলে তাকে নেটওয়ার্ক বলে। সারা পৃথিবীর এমন লাখো নেটওয়ার্ক একসাথে জুড়ে তৈরি হয়েছে ইন্টারনেট। সাগরের তলা দিয়ে যাওয়া তার (সাবমেরিন কেব্‌ল) দেশ আর মহাদেশগুলোকে জুড়ে রাখে।", "Two or more computers joined together make a network. The internet is millions of such networks around the world joined together. Cables under the sea (submarine cables) connect countries and continents."),
        terms: [
          [b("মোবাইল ডেটা", "Mobile data"), b("সিম কার্ডের মাধ্যমে মোবাইল টাওয়ার থেকে সংযোগ", "A connection from a mobile tower through your SIM card")],
          [b("ব্রডব্যান্ড", "Broadband"), b("বাসা বা অফিসে তারের মাধ্যমে দ্রুত সংযোগ", "A fast wired connection to a home or office")],
          [b("ওয়াই-ফাই", "Wi-Fi"), b("তার ছাড়া, রাউটার থেকে কাছের যন্ত্রগুলোতে সংযোগ", "A wireless connection from a router to nearby devices")],
          [b("আইএসপি", "ISP"), b("যে প্রতিষ্ঠান টাকার বিনিময়ে ইন্টারনেট সংযোগ দেয় (ইন্টারনেট সার্ভিস প্রোভাইডার)", "A company that sells internet connections (internet service provider)")]
        ],
        box: {t: b("ইন্টারনেটে যা যা করা যায়: ওয়েবসাইট দেখা, তথ্য খোঁজা, ইমেইল, ভিডিও কল, অনলাইনে শেখা, কেনাকাটা, বিল দেওয়া।", "What you can do online: view websites, search for information, email, video calls, online learning, shopping, paying bills.")}},

      {id: "web", type: "lesson", tag: b("ওয়েব", "The web"),
        h: b("ব্রাউজার, ওয়েবসাইট আর ঠিকানা", "Browsers, websites and addresses"),
        terms: [
          [b("ওয়েবসাইট", "Website"), b("ইন্টারনেটে রাখা এক বা একাধিক পাতা (ওয়েবপেজ), যেমন কোনো স্কুল বা সংবাদপত্রের সাইট।", "One or more pages (web pages) kept on the internet, like a school's or a newspaper's site.")],
          [b("ওয়েব ব্রাউজার", "Web browser"), b("ওয়েবসাইট খোলার সফটওয়্যার: গুগল ক্রোম, মজিলা ফায়ারফক্স, মাইক্রোসফট এজ।", "Software for opening websites: Google Chrome, Mozilla Firefox, Microsoft Edge.")],
          [b("ওয়েব ঠিকানা (URL)", "Web address (URL)"), b("প্রতিটি ওয়েবসাইটের নিজস্ব ঠিকানা, যা ব্রাউজারের ওপরের ঘরে লিখতে হয়।", "Each website's own address, typed into the box at the top of the browser.")]
        ],
        mock: {type: "table", cols: [b("ঠিকানার অংশ", "Part of the address"), b("উদাহরণ", "Example"), b("মানে", "Meaning")], rows: [
          ["https://", "https://", b("নিরাপদ সংযোগ; s মানে secure", "A secure connection; the s means secure")],
          ["www", "www", b("ওয়ার্ল্ড ওয়াইড ওয়েব", "World Wide Web")],
          ["example", "example", b("ওয়েবসাইটের নাম", "The website's name")],
          [".com / .gov.bd / .edu.bd", ".com / .gov.bd / .edu.bd", b("কোন ধরনের প্রতিষ্ঠান বা কোন দেশের; .gov.bd মানে বাংলাদেশ সরকারের সাইট", "What kind of organisation or which country; .gov.bd means a Bangladesh government site")]
        ]}},

      {id: "webSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোনটা কী?", "Which is which?"),
        buckets: [b("ওয়েব ব্রাউজার", "Web browser"), b("সার্চ ইঞ্জিন", "Search engine"), b("ওয়েব ঠিকানা", "Web address")],
        items: [
          {t: b("গুগল ক্রোম", "Google Chrome"), b: 0},
          {t: b("গুগল সার্চ", "Google Search"), b: 1},
          {t: "https://www.example.com", b: 2},
          {t: b("মজিলা ফায়ারফক্স", "Mozilla Firefox"), b: 0},
          {t: b("বিং", "Bing"), b: 1},
          {t: "https://www.example.gov.bd", b: 2},
          {t: b("মাইক্রোসফট এজ", "Microsoft Edge"), b: 0}
        ]},

      {id: "search", type: "lesson", tag: b("খোঁজা", "Searching"),
        h: b("সার্চ ইঞ্জিনে কীভাবে খুঁজবে", "How to search"),
        p: b("সার্চ ইঞ্জিন হলো ইন্টারনেটের বিশাল গ্রন্থাগারের সূচিপত্র। তুমি কয়েকটা শব্দ লিখলে সেটা সেই শব্দগুলো আছে এমন পাতার তালিকা দেখায়।", "A search engine is like the index of the internet's huge library. Type a few words and it lists pages that contain them."),
        terms: [
          [b("মূল শব্দ দাও", "Use key words"), b("পুরো বাক্যের বদলে দরকারি দু-তিনটা শব্দ: \"বাংলাদেশ জাতীয় ফুল\"।", "Instead of a whole sentence, two or three key words: \"Bangladesh national flower\".")],
          [b("নির্দিষ্ট হও", "Be specific"), b("শুধু \"ফুল\" লিখলে পৃথিবীর সব ফুলের খবর আসবে।", "Typing just \"flower\" brings up every flower in the world.")],
          [b("উৎস দেখো", "Check the source"), b("সরকারি, শিক্ষাপ্রতিষ্ঠান বা পরিচিত সংবাদমাধ্যমের সাইটের তথ্য বেশি নির্ভরযোগ্য।", "Information from government, school or well-known news sites is more reliable.")],
          [b("দুই জায়গায় মিলিয়ে দেখো", "Compare two places"), b("জরুরি তথ্য অন্তত দুটো ভালো সাইটে মিলিয়ে নাও।", "Check important facts on at least two good sites.")]
        ]},

      {id: "keywords", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("বাড়ির কাজ: বাংলাদেশের জাতীয় পাখি", "Homework: Bangladesh's national bird"),
        p: b("শিক্ষক বলেছেন বাংলাদেশের জাতীয় পাখি নিয়ে পাঁচটা তথ্য খুঁজে আনতে।", "Your teacher asked you to find five facts about Bangladesh's national bird."),
        q: b("সার্চ ইঞ্জিনে কী লিখলে সবচেয়ে তাড়াতাড়ি দরকারি ফল পাবে?", "What should you type to get useful results fastest?"),
        opts: [
          {t: b("পাখি", "bird"), s: 0,
            res: b("খুব সাধারণ শব্দ। কোটি কোটি পাতা আসবে, প্রায় কোনোটাই তোমার কাজের নয়।", "Far too general. Millions of pages come up, and hardly any are what you need.")},
          {t: b("বাংলাদেশের জাতীয় পাখি দোয়েল", "Bangladesh national bird doyel (magpie robin)"), s: 2,
            res: b("ঠিক। দেশ, \"জাতীয় পাখি\" আর পাখির নাম, এই কয়েকটা মূল শব্দেই ঠিক পাতাগুলো আসবে। নাম না জানলে \"বাংলাদেশের জাতীয় পাখি\" লিখলেও চলবে।", "Right. The country, \"national bird\" and the bird's name are all the key words you need. If you don't know the name, \"Bangladesh national bird\" works too.")},
          {t: b("আমার শিক্ষক বলেছেন বাংলাদেশের জাতীয় পাখি নিয়ে পাঁচটা তথ্য আনতে, আমাকে সাহায্য করো প্লিজ", "my teacher said find five facts about the national bird of bangladesh please help me"), s: 1,
            res: b("সার্চ ইঞ্জিন হয়তো বুঝে নেবে, কিন্তু অপ্রয়োজনীয় শব্দে ফল এলোমেলো হতে পারে। মূল শব্দগুলোই যথেষ্ট।", "The search engine may cope, but the extra words can muddle the results. The key words are enough.")}
        ]},

      {id: "email", type: "lesson", tag: b("ইমেইল", "Email"),
        h: b("ইন্টারনেটের চিঠি", "The internet's letter"),
        p: b("ইমেইল (ই-মেইল) হলো ইন্টারনেটের মাধ্যমে পাঠানো চিঠি। ডাকের চিঠির মতো এরও ঠিকানা লাগে, কিন্তু পৌঁছায় কয়েক সেকেন্ডে, আর সাথে ছবি বা ফাইলও পাঠানো যায়।", "Email is a letter sent over the internet. Like a posted letter it needs an address, but it arrives in seconds and can carry pictures or files too."),
        mock: {type: "table", cols: [b("অংশ", "Part"), b("কী লিখবে", "What goes there")], rows: [
          [b("প্রাপক (To)", "To"), b("যাকে পাঠাবে তার ইমেইল ঠিকানা, যেমন rina.akter@example.com", "The address of the person you're writing to, e.g. rina.akter@example.com")],
          [b("বিষয় (Subject)", "Subject"), b("ছোট করে ইমেইলটা কী নিয়ে, যেমন \"বিজ্ঞান প্রকল্প জমা\"", "A short line on what it's about, e.g. \"Science project\"")],
          [b("মূল লেখা", "Message"), b("সম্বোধন, যা বলতে চাও, আর শেষে নিজের নাম", "A greeting, what you want to say, and your name at the end")],
          [b("সংযুক্তি (Attachment)", "Attachment"), b("সাথে পাঠানো ফাইল বা ছবি; 📎 চিহ্নে চাপ দিয়ে যোগ করা হয়", "A file or photo sent along; added by pressing the 📎 symbol")]
        ]},
        box: {t: b("ইমেইল ঠিকানার মাঝে সবসময় @ (অ্যাট) চিহ্ন থাকে, আর কোনো ফাঁকা জায়গা থাকে না। @ এর আগে ব্যবহারকারীর নাম, পরে ইমেইল সেবার নাম (ডোমেইন)।", "An email address always has an @ (at) sign and never contains a space. Before the @ is the user's name; after it is the email service (the domain).")}},

      {id: "emLab", type: "lab", lab: "email", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("শিক্ষককে ইমেইল পাঠাও", "Email your teacher"),
        tnote: b("এই ইমেইল আসলে কোথাও যায় না; এটা অনুশীলন। example.com ঠিকানাগুলো শুধু উদাহরণের জন্য সংরক্ষিত।", "This email doesn't really go anywhere; it's practice. example.com addresses are reserved just for examples.")},

      {id: "netCatch", type: "game", game: "catch", need: 5, tag: b("খেলা", "Game"),
        h: b("ইন্টারনেটের সেবা ধরো!", "Catch the internet services!"),
        how: b("ওপর থেকে নানা জিনিস পড়ছে। যেগুলো ব্যবহারে ইন্টারনেট লাগে, শুধু সেগুলোতে চাপ দাও। ৫টা ধরলেই জয়!", "Things are falling from the top. Tap only the ones that need the internet. Catch 5 to win!"),
        target: b("ইন্টারনেটের সেবা", "Internet services"),
        items: [
          {t: b("ইমেইল পাঠানো", "Sending an email"), ok: true},
          {t: b("ভিডিও কলে নানুর সাথে কথা", "A video call with Grandma"), ok: true},
          {t: b("সার্চ ইঞ্জিনে খোঁজা", "Searching on a search engine"), ok: true},
          {t: b("অনলাইন সংবাদপত্র পড়া", "Reading an online newspaper"), ok: true},
          {t: b("অনলাইন ক্লাসে যোগ দেওয়া", "Joining an online class"), ok: true},
          {t: b("ইউটিউবে ভিডিও দেখা", "Watching a video on YouTube"), ok: true},
          {t: b("ক্যালকুলেটরে যোগ করা", "Adding on a calculator"), ok: false},
          {t: b("ছাপা বই পড়া", "Reading a printed book"), ok: false},
          {t: b("খাতায় ছবি আঁকা", "Drawing in a notebook"), ok: false},
          {t: b("টর্চ জ্বালানো", "Switching on a torch"), ok: false}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("নিচের কোনটি ওয়েব ব্রাউজার?", "Which of these is a web browser?"),
            o: [b("মজিলা ফায়ারফক্স", "Mozilla Firefox"), b("মাইক্রোসফট ওয়ার্ড", "Microsoft Word"), b("অভ্র", "Avro"), b("অ্যান্টিভাইরাস", "Antivirus")], a: 0,
            why: b("ফায়ারফক্স দিয়ে ওয়েবসাইট দেখা হয়।", "Firefox is used to view websites.")},
          {q: b("ইমেইল ঠিকানায় অবশ্যই কোন চিহ্ন থাকে?", "Which sign must an email address contain?"),
            o: [b("#", "#"), b("&", "&"), b("@", "@"), b("%", "%")], a: 2,
            why: b("নাম@ডোমেইন।", "name@domain.")},
          {q: b("ইন্টারনেট সংযোগ দেয় যে প্রতিষ্ঠান, তাকে কী বলে?", "What is a company that provides internet connections called?"),
            o: [b("ISP", "ISP"), b("CPU", "CPU"), b("URL", "URL"), b("USB", "USB")], a: 0,
            why: b("ইন্টারনেট সার্ভিস প্রোভাইডার।", "Internet service provider.")},
          {q: b("ঠিকানার শেষে .gov.bd থাকলে বোঝায়:", "An address ending in .gov.bd means:"),
            o: [b("কোনো দোকানের সাইট", "A shop's site"), b("খেলার সাইট", "A games site"), b("বিদেশি সাইট", "A foreign site"), b("বাংলাদেশ সরকারের সাইট", "A Bangladesh government site")], a: 3,
            why: b("gov মানে সরকার, bd মানে বাংলাদেশ।", "gov is government, bd is Bangladesh.")},
          {q: b("তার ছাড়া কাছের যন্ত্রে ইন্টারনেট দেয় কোনটি?", "What gives nearby devices internet without wires?"),
            o: [b("সাবমেরিন কেব্‌ল", "A submarine cable"), b("ওয়াই-ফাই", "Wi-Fi"), b("পেনড্রাইভ", "A pen drive"), b("প্রিন্টার", "A printer")], a: 1,
            why: b("ওয়াই-ফাই তারবিহীন সংযোগ।", "Wi-Fi is a wireless connection.")},
          {q: b("সার্চ ইঞ্জিনে খোঁজার সবচেয়ে ভালো উপায় কোনটি?", "What's the best way to search?"),
            o: [b("একটা মাত্র সাধারণ শব্দ", "One general word"), b("লম্বা গল্প লেখা", "Writing a long story"), b("দরকারি দু-তিনটি মূল শব্দ", "Two or three key words"), b("শুধু চিহ্ন দেওয়া", "Just symbols")], a: 2,
            why: b("নির্দিষ্ট মূল শব্দে ঠিক ফল আসে।", "Specific key words bring the right results.")},
          {q: b("ইমেইলের সাথে পাঠানো ফাইলকে কী বলে?", "What is a file sent with an email called?"),
            o: [b("সংযুক্তি (অ্যাটাচমেন্ট)", "Attachment"), b("প্রাপক", "Recipient"), b("বিষয়", "Subject"), b("ব্রাউজার", "Browser")], a: 0,
            why: b("📎 চিহ্ন দিয়ে যোগ করা হয়।", "It's added with the 📎 symbol.")},
          {q: b("অচেনা কেউ ইমেইলে .exe ফাইল পাঠালে কী করবে?", "What should you do if a stranger emails you an .exe file?"),
            o: [b("খুলে দেখব", "Open it"), b("বন্ধুদের পাঠাব", "Send it to friends"), b("প্রিন্ট করব", "Print it"), b("খুলব না, বড়দের জানাব", "Not open it, and tell an adult")], a: 3,
            why: b(".exe চালানোর প্রোগ্রাম, এতে ভাইরাস থাকতে পারে।", ".exe files are programs and may carry a virus.")}
        ]},

      {id: "cq", type: "cq", h: b("রাজুর অ্যাসাইনমেন্ট", "Raju's assignment"),
        stem: [b("রাজু ইন্টারনেট থেকে সুন্দরবন নিয়ে তথ্য খুঁজল। সে সার্চ ইঞ্জিনে লিখল \"বন\"। অনেক খুঁজে শেষে একটা ব্লগ থেকে তথ্য নিল, যেখানে লেখা ছিল সুন্দরবনে সিংহ থাকে। এরপর অ্যাসাইনমেন্টটা শিক্ষককে ইমেইলে পাঠাল, কিন্তু ঠিকানা লিখল \"shikkhok gmail.com\"।", "Raju searched the internet for information about the Sundarbans. He typed \"forest\" into the search engine. After a long search he took facts from a blog, which said lions live in the Sundarbans. Then he emailed the assignment to his teacher, but wrote the address as \"shikkhok gmail.com\".")],
        parts: [
          {lv: "k", m: 1, q: b("সার্চ ইঞ্জিন কী?", "What is a search engine?"),
            ans: b("যে ওয়েবসাইট বা প্রোগ্রাম কয়েকটা শব্দ দিলে ইন্টারনেট থেকে সেই বিষয়ের পাতা খুঁজে দেয়, তাকে সার্চ ইঞ্জিন বলে। যেমন গুগল, বিং।", "A website or program that finds pages on the internet about the words you give it, such as Google or Bing.")},
          {lv: "u", m: 2, q: b("ইমেইলে বিষয় (Subject) লেখা জরুরি কেন?", "Why does an email need a subject?"),
            ans: b("বিষয় দেখে প্রাপক না খুলেই বুঝতে পারেন ইমেইলটা কী নিয়ে। এতে জরুরি ইমেইল আগে পড়া যায়, পরে খুঁজে পেতেও সুবিধা হয়।", "The subject tells the reader what the email is about before opening it. They can read urgent ones first and find it again later."),
            pts: [b("না খুলেই বোঝা যায়", "Understood without opening"), b("খুঁজে পাওয়া সহজ", "Easier to find later")]},
          {lv: "a", m: 3, q: b("রাজুর লেখা ইমেইল ঠিকানাটি কেন ভুল, আর সঠিক ঠিকানা কেমন হবে, ব্যাখ্যা করো।", "Explain why the address Raju wrote is wrong and what a correct one looks like."),
            ans: b("ইমেইল ঠিকানায় অবশ্যই @ চিহ্ন থাকতে হয় আর কোনো ফাঁকা জায়গা থাকতে পারে না। রাজুর ঠিকানায় @ নেই, আবার মাঝে ফাঁকা আছে, তাই ইমেইল যাবে না। সঠিক গঠন হবে ব্যবহারকারীর নাম@ডোমেইন, যেমন shikkhok@gmail.com। তবে শিক্ষকের আসল ঠিকানাটা তাঁর কাছ থেকে জেনে নিয়ে হুবহু লিখতে হবে।", "An email address must have an @ sign and can't contain a space. Raju's has no @ and has a space, so it won't send. The right shape is username@domain, like shikkhok@gmail.com. But he must get his teacher's real address from the teacher and type it exactly."),
            pts: [b("@ চিহ্ন নেই", "Missing @"), b("ফাঁকা জায়গা আছে", "Contains a space"), b("সঠিক গঠন ও উদাহরণ", "Correct shape and example")]},
          {lv: "h", m: 4, q: b("রাজুর তথ্য খোঁজার পদ্ধতি মূল্যায়ন করো। সে কীভাবে আরও ভালোভাবে খুঁজতে পারত?", "Evaluate how Raju searched. How could he have searched better?"),
            ans: [b("রাজুর খোঁজা দুই কারণে দুর্বল ছিল। এক, \"বন\" শব্দটা খুব সাধারণ, তাই পৃথিবীর সব বনের ফল এসেছে আর খুঁজতে অনেক সময় লেগেছে। দুই, সে যাচাই না করে একটা ব্লগের তথ্য নিয়েছে; সুন্দরবনে আসলে সিংহ নয়, রয়েল বেঙ্গল টাইগার (বাঘ) থাকে। ফলে অ্যাসাইনমেন্টে ভুল তথ্য গেছে।", "Raju's search was weak for two reasons. First, \"forest\" is far too general, so results covered every forest in the world and took ages to go through. Second, he used a blog without checking; the Sundarbans has Royal Bengal tigers, not lions. So his assignment had wrong information."),
              b("ভালো উপায় হতো \"সুন্দরবন বন্যপ্রাণী\"-এর মতো নির্দিষ্ট মূল শব্দ দিয়ে খোঁজা, আর সরকারি বা শিক্ষাপ্রতিষ্ঠানের সাইট, বিশ্বকোষ বা পাঠ্যবইয়ের সাথে অন্তত দুই জায়গায় মিলিয়ে তথ্য নেওয়া।", "A better way was to search with specific key words like \"Sundarbans wildlife\", and to check facts in at least two places, such as government or school sites, an encyclopaedia or his textbook.")],
            pts: [b("সাধারণ শব্দের সমস্যা", "The problem with a general word"), b("যাচাই না করার ভুল", "The mistake of not checking"), b("ভুল তথ্যটি শনাক্ত", "Spots the wrong fact"), b("ভালো পদ্ধতির প্রস্তাব", "Suggests a better method")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
