/* Dakhil Classes 9-10, Chapter 3: The internet in my learning.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["d910-3"] = {
    cls: "d910", n: 3, mins: 80,
    title: b("আমার শিক্ষায় ইন্টারনেট", "The internet in my learning"),
    blurb: b("না বোঝা অঙ্ক বুঝতে কোন ভিডিও দেখবে, পাঠ্যবইয়ের বৈধ ই-বুক কোথায় পাবে, প্রতিটি বিষয়ে ইন্টারনেট কীভাবে কাজে লাগে, আর “৩০ দিনে লাখ টাকা” কোর্সের ফাঁদ কীভাবে চিনবে।", "Which video to watch for a sum you didn't follow, where to get your textbooks as legal e-books, how the internet helps in every subject, and how to spot the “a lakh a month in 30 days” course trap."),
    outcomes: [
      b("ডিজিটাল কনটেন্ট কী আর এর প্রকারভেদ বলতে পারবে", "Explain what digital content is and name its kinds"),
      b("ই-বুকের সুবিধা আর ধরন ব্যাখ্যা করতে পারবে", "Explain the benefits and kinds of e-books"),
      b("বৈধ উৎস থেকে বই ও কনটেন্ট নিতে পারবে, আর পাইরেসি এড়াতে পারবে", "Get books and content from legal sources and avoid piracy"),
      b("পাঠ্য বিষয়গুলো শিখতে ইন্টারনেট কাজে লাগাতে পারবে", "Use the internet to learn school subjects"),
      b("নির্ভরযোগ্য শিক্ষামূলক উৎস বেছে নিতে পারবে", "Choose reliable learning sources"),
      b("আইসিটিনির্ভর পেশা আর প্রস্তুতির পথ বলতে পারবে", "Describe ICT-based careers and how to prepare for them")
    ],
    summary: [
      b("যা কম্পিউটার বা ফোনে পড়া, দেখা বা শোনা যায়, তাই ডিজিটাল কনটেন্ট: লেখা, ছবি, অডিও, ভিডিও, অ্যানিমেশন আর ইন্টারঅ্যাকটিভ কনটেন্ট।", "Anything you read, watch or hear on a computer or phone is digital content: text, images, audio, video, animation and interactive content."),
      b("ই-বুক হলো বইয়ের ডিজিটাল রূপ। সহজে বহন করা যায়, শব্দ খোঁজা যায়, লেখা বড় করা যায়, আর ছাপার খরচ লাগে না।", "An e-book is the digital form of a book. It's easy to carry, searchable, the text can be enlarged, and there are no printing costs."),
      b("পাঠ্যবইয়ের ই-বুক জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ডের (এনসিটিবি) ওয়েবসাইটে বিনা মূল্যে পাওয়া যায়। বিক্রির বইয়ের ফ্রি PDF ছড়ানো পাইরেসি।", "Textbook e-books are free on the National Curriculum and Textbook Board (NCTB) website. Spreading free PDFs of books that are sold is piracy."),
      b("অনলাইন ক্লাস, ভিডিও লেকচার, ই-লাইব্রেরি, অনলাইন অভিধান আর সরকারি শিক্ষা পোর্টাল দিয়ে প্রতিটি বিষয় আরও ভালোভাবে শেখা যায়।", "Online classes, video lectures, e-libraries, online dictionaries and government learning portals help with every subject."),
      b("শেখার উৎস বাছাইয়ে দেখো কে বানিয়েছে, তথ্য হালনাগাদ কি না, আর শিক্ষক বা অন্য নির্ভরযোগ্য উৎস একই কথা বলে কি না।", "When choosing a source, check who made it, whether it's up to date, and whether a teacher or another reliable source agrees."),
      b("আইসিটির দক্ষতা দিয়ে গ্রাফিক ডিজাইন, ওয়েব ডেভেলপমেন্ট, ডেটা এন্ট্রি, অনুবাদ, কনটেন্ট তৈরি আর ফ্রিল্যান্সিংয়ের মতো পেশায় যাওয়া যায়। দক্ষতা গড়তে সময় লাগে, শর্টকাট নেই।", "ICT skills open careers in graphic design, web development, data entry, translation, content creation and freelancing. Building the skill takes time; there's no shortcut.")
    ],
    teacher: {
      flow: [
        {m: 5, t: b("না বোঝা অঙ্কের ঘটনা দিয়ে শুরু। ক্লাসকে জিজ্ঞেস করুন, তারা শেষ কবে পড়ার জন্য ইন্টারনেট ব্যবহার করেছে।", "Start with the sum nobody followed. Ask when the class last used the internet for study.")},
        {m: 15, t: b("ডিজিটাল কনটেন্ট আর এর প্রকারভেদ, তারপর বাছাই খেলা।", "Digital content and its kinds, then the sorting game.")},
        {m: 15, t: b("ই-বুক, সুবিধা আর ধরন। প্রজেক্টরে এনসিটিবির ওয়েবসাইট খুলে পাঠ্যবইয়ের ই-বুক কোথায় আছে দেখান। তারপর পাইরেসির ঘটনা।", "E-books, their benefits and kinds. Open the NCTB website on the projector and show where the textbook e-books are. Then the piracy situation.")},
        {m: 10, t: b("শিক্ষায় ইন্টারনেট আর প্রতিটি বিষয়ে এর ব্যবহার। শিক্ষার্থীদের প্রিয় বিষয়ের জন্য একটা করে উপায় বলতে বলুন।", "The internet in learning and in each subject. Ask students for one idea for their favourite subject.")},
        {m: 15, t: b("আইসিটিনির্ভর পেশা আর কোর্সের বিজ্ঞাপনের ফাঁদ।", "ICT-based careers and the course advert trap.")},
        {m: 20, t: b("বহুনির্বাচনি প্রশ্ন একসাথে, সৃজনশীল প্রশ্ন বাড়ির কাজ।", "MCQs together; the creative question as homework.")}
      ],
      discuss: [
        b("পড়তে বসে ফোন হাতে নিলে কতবার অন্য কিছুতে চলে যাও? কীভাবে ঠেকাবে?", "When you study with your phone, how often do you drift to something else? How will you stop it?"),
        b("অনলাইনে ধর্মীয় বিষয়ের প্রশ্নের উত্তর কার কাছ থেকে নেওয়া উচিত?", "Whose answers should you trust online for religious questions?"),
        b("দশ বছর পর তুমি কোন পেশায় থাকতে চাও? সেখানে আইসিটির কী কাজ?", "Which job do you want in ten years? What part does ICT play in it?")
      ],
      homework: b("একটা বিষয় বেছে নাও। ইন্টারনেট থেকে ওই বিষয়ের একটা নির্ভরযোগ্য ভিডিও, একটা লেখা আর একটা ইন্টারঅ্যাকটিভ কনটেন্ট খুঁজে বের করো। প্রতিটির নাম, কে বানিয়েছে আর কেন নির্ভরযোগ্য মনে হলো, খাতায় লেখো। সাথে সৃজনশীল প্রশ্নটি।", "Pick a subject. Find one reliable video, one article and one piece of interactive content for it online. For each, write its name, who made it and why it seems reliable. Also do the creative question.")
    },
    screens: [
      {id: "stuck", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("বীজগণিতের সূত্রটা মাথায় ঢুকল না", "The algebra formula just didn't click"),
        p: b("আব্দুর রহমান দাখিল নবম শ্রেণিতে পড়ে। ক্লাসে (a + b)² সূত্রের প্রমাণ বোঝেনি, আর কাল আবার গণিত ক্লাস। বাসায় মোবাইল ডেটা আছে।", "Abdur Rahman is in Dakhil Class 9. He didn't follow the proof of the (a + b)² formula in class, and there's maths again tomorrow. He has mobile data at home."),
        q: b("তার জন্য সবচেয়ে ভালো উপায় কোনটা?", "What's his best option?"),
        opts: [
          {t: b("কিছু না করে কালকের ক্লাসের অপেক্ষা", "Do nothing and wait for tomorrow's class"), s: 0,
            res: b("কাল নতুন অঙ্ক শুরু হবে, আর আজকের না-বোঝা জিনিস জমে আরও কঠিন হবে।", "Tomorrow brings new sums, and today's confusion will pile up.")},
          {t: b("ইউটিউবে যা প্রথমে আসে, সেটা থেকে শুরু করে একের পর এক ভিডিও", "Start with whatever YouTube shows first and keep watching video after video"), s: 1,
            res: b("ভিডিও কাজে লাগতে পারে, কিন্তু লক্ষ্য না থাকলে আধঘণ্টা পর দেখা যায় অন্য কিছু দেখছ। আর সব ভিডিও ঠিক নিয়মে শেখায় না।", "Videos can help, but without a goal you're watching something else half an hour later. And not every video teaches the right method.")},
          {t: b("নির্ভরযোগ্য শিক্ষামূলক উৎসে ওই সূত্রের একটা ভিডিও দেখে খাতায় নোট নেবে, দুটো অঙ্ক করবে, না বুঝলে কাল শিক্ষককে জিজ্ঞেস করবে", "Watch one video on that formula from a reliable learning source, take notes, try two sums, and ask the teacher tomorrow if still stuck"), s: 2,
            res: b("দারুণ। নির্দিষ্ট লক্ষ্য, নির্ভরযোগ্য উৎস, নিজে অনুশীলন আর শিক্ষকের সাহায্য, ইন্টারনেট দিয়ে শেখার সবচেয়ে কার্যকর পথ এটাই।", "Great. A clear goal, a reliable source, your own practice and the teacher's help: that's the most effective way to learn with the internet.")}
        ],
        box: {t: b("ইন্টারনেট শিক্ষকের জায়গা নেয় না, শিক্ষকের পাঠকে আরও মজবুত করে।", "The internet doesn't replace your teacher; it strengthens what your teacher teaches.")}},

      {id: "content", type: "lesson", tag: b("ডিজিটাল কনটেন্ট", "Digital content"),
        h: b("ডিজিটাল কনটেন্ট কী?", "What is digital content?"),
        p: b("কম্পিউটার, ট্যাব বা মোবাইল ফোনে যা পড়া, দেখা বা শোনা যায়, সেটাই **ডিজিটাল কনটেন্ট**। পাঠ্যবইয়ের PDF থেকে শুরু করে অনলাইন কুইজ পর্যন্ত সবই এর মধ্যে পড়ে।", "Anything you can read, watch or hear on a computer, tablet or phone is **digital content**. Everything from a textbook PDF to an online quiz counts."),
        mock: {type: "table", cols: [b("ধরন", "Kind"), b("উদাহরণ", "Example")], rows: [
          [b("লেখা (টেক্সট)", "Text"), b("ই-বুক, ওয়েবপাতার লেখা, অনলাইন অভিধান", "E-books, web articles, online dictionaries")],
          [b("ছবি", "Images"), b("মানচিত্র, চিত্র, ইনফোগ্রাফিক", "Maps, diagrams, infographics")],
          [b("অডিও", "Audio"), b("আবৃত্তি, তিলাওয়াত, উচ্চারণ শেখার রেকর্ড", "Recitations, Quran recitation, pronunciation recordings")],
          [b("ভিডিও ও অ্যানিমেশন", "Video and animation"), b("ভিডিও লেকচার, পানিচক্রের অ্যানিমেশন", "Video lectures, a water-cycle animation")],
          [b("ইন্টারঅ্যাকটিভ", "Interactive"), b("অনলাইন কুইজ, সিমুলেশন, এই সাইটের মতো খেলা", "Online quizzes, simulations, games like this site's")]]},
        box: {t: b("একই পাঠ লেখা, ছবি আর ভিডিও মিলিয়ে দেখলে মনে থাকে বেশি দিন।", "Seeing the same lesson as text, pictures and video helps it stick longer.")}},

      {id: "ctype", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোনটা কোন ধরনের কনটেন্ট?", "Which kind of content is it?"),
        p: b("প্রতিটি কনটেন্ট ঠিক দলে পাঠাও।", "Put each piece of content in the right group."),
        buckets: [b("লেখা বা ছবি", "Text or image"), b("অডিও", "Audio"), b("ভিডিও বা অ্যানিমেশন", "Video or animation"), b("ইন্টারঅ্যাকটিভ", "Interactive")],
        items: [
          {t: b("পাঠ্যবইয়ের PDF", "A textbook PDF"), b: 0},
          {t: b("তাজবিদ শেখার জন্য তিলাওয়াতের রেকর্ড", "A recitation recording for learning tajweed"), b: 1},
          {t: b("পানিচক্রের অ্যানিমেশন", "A water-cycle animation"), b: 2},
          {t: b("উত্তর দিলেই সাথে সাথে ফল দেখায় এমন অনলাইন কুইজ", "An online quiz that shows your result as soon as you answer"), b: 3},
          {t: b("বাংলাদেশের নদ-নদীর মানচিত্র", "A map of Bangladesh's rivers"), b: 0},
          {t: b("নিজে নেড়েচেড়ে দেখা যায় এমন পরমাণুর মডেলের সিমুলেশন", "An atom-model simulation you can move about yourself"), b: 3, why: b("তুমি কিছু করলে কনটেন্টও সাড়া দেয়, তাই এটা ইন্টারঅ্যাকটিভ।", "It responds to what you do, so it's interactive.")},
          {t: b("আরবি ব্যাকরণের ভিডিও লেকচার", "A video lecture on Arabic grammar"), b: 2},
          {t: b("ইংরেজি শব্দের উচ্চারণ শোনার রেকর্ড", "A recording of English word pronunciations"), b: 1}
        ]},

      {id: "ebook", type: "lesson", tag: b("ই-বুক", "E-books"),
        h: b("এক ফোনে পুরো লাইব্রেরি", "A whole library on one phone"),
        p: b("কাগজের বইয়ের ডিজিটাল রূপই **ই-বুক**। কম্পিউটার, ট্যাব, মোবাইল বা ই-বুক রিডারে পড়া যায়।", "An **e-book** is the digital form of a printed book. You can read it on a computer, tablet, phone or e-book reader."),
        terms: [
          [b("সুবিধা", "Benefits"), b("ব্যাগ ভারী হয় না, শব্দ লিখে খোঁজা যায়, লেখা বড় করা যায়, ছাপার খরচ নেই, আর পুরোনো হয়ে ছিঁড়ে যায় না।", "No heavy bag, you can search for a word, enlarge the text, there's no printing cost, and it never wears out.")],
          [b("PDF", "PDF"), b("ছাপা বইয়ের পাতা যেমন, তেমনই দেখায়। পাঠ্যবইয়ের ই-বুক সাধারণত এই ধরনের।", "Looks exactly like the printed pages. Textbook e-books are usually this kind.")],
          [b("EPUB", "EPUB"), b("পর্দার মাপ অনুযায়ী লেখা নিজে নিজে সাজিয়ে নেয়, তাই ফোনে পড়তে আরাম।", "Reflows the text to fit the screen, so it's comfortable on a phone.")],
          [b("অডিওবুক", "Audiobook"), b("বই কেউ পড়ে শোনায়। চোখের বিশ্রামে বা পথে যেতে যেতে শোনা যায়।", "Someone reads the book aloud. Good for resting your eyes or listening on the move.")],
          [b("ইন্টারঅ্যাকটিভ ই-বুক", "Interactive e-book"), b("লেখার সাথে ভিডিও, অডিও আর কুইজ থাকে।", "Text with videos, audio and quizzes built in.")]
        ],
        box: {t: b("প্রতি ২০ মিনিট পর ২০ সেকেন্ড ২০ ফুট দূরে তাকাও। পর্দায় পড়ার সময় চোখ এভাবে বিশ্রাম পায়।", "Every 20 minutes, look 20 feet away for 20 seconds. It rests your eyes while reading on a screen.")}},

      {id: "piracy", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("গ্রুপে আসা নতুন বইয়ের PDF", "A new book's PDF in a group chat"),
        p: b("এক বন্ধু মেসেজিং গ্রুপে একটা জনপ্রিয় গাইড বইয়ের PDF পাঠাল। বইটা দোকানে টাকা দিয়ে কিনতে হয়, প্রকাশক কাউকে ফ্রি দেওয়ার অনুমতি দেয়নি।", "A friend posts the PDF of a popular guide book in a group chat. The book is sold in shops, and the publisher hasn't allowed anyone to give it away."),
        q: b("তুমি কী করবে?", "What do you do?"),
        opts: [
          {t: b("আরও দুটো গ্রুপে শেয়ার করে দেব, সবার উপকার হবে", "Share it to two more groups, it'll help everyone"), s: 0,
            res: b("এটা পাইরেসি। লেখক আর প্রকাশক বছরের পর বছর খেটে বইটা বানিয়েছেন, অনুমতি ছাড়া ছড়ালে তাঁদের হক নষ্ট হয়। কপিরাইট আইনে এটা অপরাধও।", "That's piracy. The author and publisher worked for years on it, and spreading it without permission takes away what is rightfully theirs. It's also an offence under copyright law.")},
          {t: b("নিজে পড়ব, কিন্তু কাউকে পাঠাব না", "Read it myself but not send it on"), s: 1,
            res: b("ছড়ানোর চেয়ে কম ক্ষতি, কিন্তু কপিটা তো অবৈধ। অন্যের হকের জিনিস না কিনে ব্যবহার করা ঠিক না।", "Less harm than spreading it, but the copy is still illegal. Using what isn't rightfully yours without paying isn't right.")},
          {t: b("PDF-টা খুলব না। পাঠ্যবই এনসিটিবির সাইট থেকে বিনা মূল্যে নেব, আর অন্য বই কিনব বা লাইব্রেরি থেকে পড়ব", "Not open the PDF. Get textbooks free from the NCTB site, and buy other books or read them from a library"), s: 2,
            res: b("একদম ঠিক। পাঠ্যবই সরকার সবার জন্য বিনা মূল্যে দিয়েছে, আর অন্য বইয়ের জন্য বৈধ পথ আছে। অন্যের শ্রমের মর্যাদা দেওয়াও আমাদের দায়িত্ব।", "Exactly. The government gives textbooks to everyone for free, and there are legal ways to get other books. Respecting other people's work is our responsibility too.")}
        ],
        box: {t: b("বিনা মূল্যে পাওয়া মানেই বৈধ না। দেখো, যে দিচ্ছে তার দেওয়ার অধিকার আছে কি না।", "Free doesn't mean legal. Check whether whoever is giving it has the right to.")}},

      {id: "learn", type: "lesson", tag: b("শিক্ষায় ইন্টারনেট", "The internet in learning"),
        h: b("ইন্টারনেট দিয়ে শেখার পথগুলো", "Ways to learn with the internet"),
        terms: [
          [b("অনলাইন ক্লাস", "Online classes"), b("ভিডিও কলে শিক্ষকের সাথে সরাসরি ক্লাস। ঝড়-বন্যা বা ছুটিতেও পড়া থামে না।", "Live classes with a teacher over video call. Learning carries on through storms, floods or holidays.")],
          [b("ভিডিও লেকচার", "Video lectures"), b("যতবার দরকার থামিয়ে, পিছিয়ে আবার দেখা যায়।", "Pause, rewind and rewatch as often as you need.")],
          [b("সরকারি শিক্ষা পোর্টাল", "Government learning portals"), b("শিক্ষক বাতায়নে শিক্ষকদের বানানো কনটেন্ট, কিশোর বাতায়নে শিক্ষার্থীদের জন্য বই আর ভিডিও, মুক্তপাঠে বিনা মূল্যে অনলাইন কোর্স।", "Teachers' content on Shikkhok Batayon, books and videos for students on Kishore Batayon, and free online courses on Muktopaath.")],
          [b("ই-লাইব্রেরি ও অভিধান", "E-libraries and dictionaries"), b("হাজারো বই আর বাংলা, ইংরেজি, আরবি অভিধান এক জায়গায়।", "Thousands of books and Bangla, English and Arabic dictionaries in one place.")],
          [b("ইমেইল ও গ্রুপ", "Email and groups"), b("শিক্ষককে প্রশ্ন পাঠানো, সহপাঠীদের সাথে প্রজেক্টের কাজ ভাগ করা।", "Sending questions to the teacher and sharing project work with classmates.")]
        ],
        box: {t: b("পড়ার সময় অপ্রয়োজনীয় অ্যাপের নোটিফিকেশন বন্ধ রাখো। মনোযোগই শেখার আসল পুঁজি।", "Turn off notifications from unrelated apps while you study. Focus is what learning really runs on.")}},

      {id: "subjects", type: "lesson", tag: b("ইন্টারনেট ও আমার পাঠ্য বিষয়", "The internet and my subjects"),
        h: b("প্রতিটি বিষয়ে ইন্টারনেট", "The internet in every subject"),
        mock: {type: "table", cols: [b("বিষয়", "Subject"), b("ইন্টারনেট দিয়ে যা করা যায়", "What the internet helps with")], rows: [
          [b("কুরআন মাজিদ ও তাজবিদ", "Quran and tajweed"), b("সহিহ উচ্চারণে তিলাওয়াত শুনে মিলিয়ে নেওয়া", "Listening to correct recitation and checking your own")],
          [b("আরবি", "Arabic"), b("আরবি-বাংলা অভিধানে শব্দার্থ খোঁজা", "Looking up words in an Arabic-Bangla dictionary")],
          [b("বাংলা ও ইংরেজি", "Bangla and English"), b("আবৃত্তি আর শব্দের উচ্চারণ শোনা, অনলাইন অভিধান", "Hearing recitations and pronunciations, online dictionaries")],
          [b("গণিত", "Maths"), b("ধাপে ধাপে সমাধানের ভিডিও, গ্রাফ আঁকার অ্যাপ", "Step-by-step solution videos, graph-drawing apps")],
          [b("বিজ্ঞান", "Science"), b("সিমুলেশনে পরীক্ষা করে দেখা, অ্যানিমেশন", "Trying experiments in simulations, animations")],
          [b("ইতিহাস ও ভূগোল", "History and geography"), b("অনলাইন মানচিত্র, ঐতিহাসিক স্থানের ছবি", "Online maps, pictures of historic places")]]},
        box: {t: b("ধর্মীয় বিষয়ের প্রশ্নে অচেনা পেজ বা ভিডিওর কথা বিনা যাচাইয়ে মেনো না। শিক্ষক বা নির্ভরযোগ্য আলেমের কাছ থেকে নিশ্চিত হয়ে নাও।", "On religious questions, don't accept what an unknown page or video says without checking. Confirm with your teacher or a trusted scholar.")}},

      {id: "career", type: "lesson", tag: b("ক্যারিয়ার", "Careers"),
        h: b("আমার ভবিষ্যৎ ক্যারিয়ার ও আইসিটি", "My future career and ICT"),
        p: b("আজ প্রায় সব পেশাতেই আইসিটি লাগে। আবার কিছু পেশা পুরোপুরি আইসিটির ওপর দাঁড়িয়ে।", "Almost every job uses ICT today, and some jobs are built entirely on it."),
        terms: [
          [b("গ্রাফিক ডিজাইনার", "Graphic designer"), b("লোগো, পোস্টার, বইয়ের প্রচ্ছদ বানান।", "Makes logos, posters and book covers.")],
          [b("ওয়েব ডেভেলপার", "Web developer"), b("ওয়েবসাইট আর অ্যাপ তৈরি করেন।", "Builds websites and apps.")],
          [b("অনুবাদক ও কনটেন্ট লেখক", "Translator and content writer"), b("আরবি, ইংরেজি আর বাংলা জানলে অনুবাদ ও লেখালেখির অনেক কাজ অনলাইনে পাওয়া যায়।", "Knowing Arabic, English and Bangla opens many online translation and writing jobs.")],
          [b("ডেটা এন্ট্রি ও অফিস সহকারী", "Data entry and office assistant"), b("অফিস সফটওয়্যার আর ডেটাবেজে তথ্য গুছিয়ে রাখেন।", "Keeps information organised in office software and databases.")],
          [b("ফ্রিল্যান্সার", "Freelancer"), b("কোনো প্রতিষ্ঠানে স্থায়ী চাকরি না করে অনলাইনে দেশ-বিদেশের ক্লায়েন্টের কাজ করেন।", "Works online for clients at home and abroad instead of a permanent job.")]
        ],
        box: {t: b("প্রস্তুতি শুরু করো এখনই: একটা দক্ষতা বেছে নিয়ে নিয়মিত অনুশীলন করো, ইংরেজি আর যোগাযোগের দক্ষতা বাড়াও, আর নিজের কাজের নমুনা জমিয়ে একটা পোর্টফোলিও বানাও।", "Start preparing now: pick one skill and practise it regularly, improve your English and communication, and collect samples of your work into a portfolio.")}},

      {id: "scam", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("“৩০ দিনে ফ্রিল্যান্সিং শিখে মাসে লাখ টাকা!”", "“Learn freelancing in 30 days and earn a lakh a month!”"),
        p: b("ইউসুফ দাখিল দশম শ্রেণিতে পড়ে। ফেসবুকে এমন একটা বিজ্ঞাপন দেখল: ভর্তি ফি ৫,০০০ টাকা, আজই মোবাইল ওয়ালেটে পাঠালে ৫০% ছাড়। কমেন্টে সবাই প্রশংসা করছে।", "Yusuf is in Dakhil Class 10. He sees this advert on Facebook: a 5,000-taka admission fee, half price if he pays by mobile wallet today. The comments are full of praise."),
        q: b("ইউসুফের কী করা উচিত?", "What should Yusuf do?"),
        opts: [
          {t: b("ছাড় শেষ হওয়ার আগে আজই টাকা পাঠিয়ে দেবে", "Send the money today before the discount ends"), s: 0,
            res: b("“আজই”, “মাসে লাখ টাকা” আর প্রশংসায় ভরা কমেন্ট, প্রতারণার সব চিহ্ন একসাথে। কমেন্টগুলো ভুয়া অ্যাকাউন্ট থেকেও হতে পারে।", "“Today only”, “a lakh a month” and comments full of praise are all warning signs at once. The comments may come from fake accounts.")},
          {t: b("টাকা দেবে না, শুধু ফ্রি পরিচিতি ক্লাসটা করবে", "Not pay, just join the free introduction class"), s: 1,
            res: b("সতর্ক থাকা ভালো, তবে এসব “ফ্রি ক্লাস”-এ চাপ দিয়ে টাকা আদায়ের চেষ্টাই বেশি হয়। আগে খোঁজ নেওয়াই নিরাপদ।", "Being careful is good, but these “free classes” often exist to pressure you into paying. Checking first is safer.")},
          {t: b("অভিভাবক আর শিক্ষকের সাথে কথা বলবে, প্রতিষ্ঠানের ঠিকানা ও আগের শিক্ষার্থীদের খোঁজ নেবে, আর মুক্তপাঠের মতো বিনা মূল্যের কোর্স দিয়ে শুরু করবে", "Talk to a guardian and a teacher, check the institute's address and former students, and start with a free course like those on Muktopaath"), s: 2,
            res: b("ঠিক সিদ্ধান্ত। কোনো দক্ষতাই ৩০ দিনে শেখা যায় না, আর আয় আসে দক্ষতা গড়ার পরে। আগে যাচাই, তারপর সিদ্ধান্ত।", "The right call. No skill is learned in 30 days, and income comes after the skill. Check first, then decide.")}
        ],
        box: {t: b("যে বিজ্ঞাপন তাড়াহুড়ো করায় আর অবিশ্বাস্য আয়ের কথা বলে, সেখানে টাকা পাঠানোর আগে দশবার ভাবো।", "If an advert rushes you and promises unbelievable income, think ten times before sending money.")}},

      {id: "contentMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("ডিজিটাল কনটেন্টের জোড়া মেলাও", "Match the digital content"),
        how: b("প্রতিটা ডিজিটাল কনটেন্টের সাথে তা দিয়ে কীভাবে শেখা যায়, মেলাও।", "Match each kind of digital content to how you learn with it."),
        pairs: [
          [b("ই-বুক", "E-book"), b("ফোন বা ট্যাবে বই পড়া", "Reading a book on a phone or tablet")],
          [b("ভিডিও টিউটোরিয়াল", "Video tutorial"), b("দেখে দেখে শেখা", "Learning by watching")],
          [b("পডকাস্ট", "Podcast"), b("কানে শুনে শেখা", "Learning by listening")],
          [b("অনলাইন কুইজ", "Online quiz"), b("নিজেকে যাচাই করা", "Testing yourself")],
          [b("ডিজিটাল অভিধান", "Digital dictionary"), b("শব্দের অর্থ আর উচ্চারণ", "Word meanings and pronunciation")],
          [b("ভার্চুয়াল ল্যাব", "Virtual lab"), b("ঘরে বসে বিজ্ঞানের পরীক্ষা", "Science experiments from home")]
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কম্পিউটার বা মোবাইলে যা পড়া, দেখা বা শোনা যায়, তাকে কী বলে?", "What do we call anything we read, watch or hear on a computer or phone?"),
            o: [b("হার্ডওয়্যার", "Hardware"), b("ডিজিটাল কনটেন্ট", "Digital content"), b("অপারেটিং সিস্টেম", "Operating system"), b("ব্রাউজার", "Browser")], a: 1,
            why: b("লেখা, ছবি, অডিও, ভিডিও সবই ডিজিটাল কনটেন্ট।", "Text, images, audio and video are all digital content.")},
          {q: b("নিজে নেড়েচেড়ে দেখা যায় এমন বিজ্ঞানের সিমুলেশন কোন ধরনের কনটেন্ট?", "A science simulation you can move about yourself is which kind of content?"),
            o: [b("টেক্সট", "Text"), b("অডিও", "Audio"), b("ইন্টারঅ্যাকটিভ", "Interactive"), b("ছবি", "Image")], a: 2, why: b("ব্যবহারকারীর কাজে সাড়া দেয়।", "It responds to what the user does.")},
          {q: b("পর্দার মাপ অনুযায়ী লেখা নিজে সাজিয়ে নেয় কোন ধরনের ই-বুক?", "Which e-book format reflows text to fit the screen?"),
            o: ["PDF", "EPUB", "JPG", "MP3"], a: 1, why: b("EPUB ফোনে পড়তে আরামদায়ক।", "EPUB is comfortable on a phone.")},
          {q: b("পাঠ্যবইয়ের ই-বুক বিনা মূল্যে কোথায় পাওয়া যায়?", "Where are textbook e-books available free?"),
            o: [b("যেকোনো মেসেজিং গ্রুপে", "In any messaging group"), b("এনসিটিবির ওয়েবসাইটে", "On the NCTB website"), b("শুধু বইয়ের দোকানে", "Only in bookshops"), b("কোথাও না", "Nowhere")], a: 1,
            why: b("জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড পাঠ্যবইয়ের ই-বুক প্রকাশ করে।", "The National Curriculum and Textbook Board publishes the textbook e-books.")},
          {q: b("বিক্রির জন্য প্রকাশিত বইয়ের PDF অনুমতি ছাড়া ছড়ানোকে কী বলে?", "Spreading a for-sale book's PDF without permission is called:"),
            o: [b("ফ্রিল্যান্সিং", "Freelancing"), b("পাইরেসি", "Piracy"), b("ব্যাকআপ", "Backup"), b("ই-লার্নিং", "E-learning")], a: 1, why: b("অন্যের সৃষ্টিকর্ম অনুমতি ছাড়া কপি বা বিতরণই পাইরেসি।", "Copying or distributing someone's work without permission is piracy.")},
          {q: b("ই-বুকের সুবিধা—", "Benefits of e-books:"),
            st: [b("শব্দ লিখে খোঁজা যায়", "you can search for a word"), b("লেখা বড় করে পড়া যায়", "you can enlarge the text"), b("চোখের ওপর কোনো চাপ পড়ে না", "they never strain your eyes")],
            o: I2, a: 0, why: b("একটানা পর্দায় পড়লে চোখে চাপ পড়ে, তাই বিরতি দরকার। iii ভুল।", "Reading on a screen for long does strain the eyes, so breaks are needed. iii is wrong.")},
          {q: b("ইন্টারনেট দিয়ে শেখার নিরাপদ অভ্যাস—", "Safe habits for learning online:"),
            st: [b("নির্দিষ্ট লক্ষ্য ঠিক করে ভিডিও দেখা", "watching videos with a clear goal"), b("উৎস কে বানিয়েছে, তা দেখে নেওয়া", "checking who made the source"), b("পড়ার সময় অপ্রয়োজনীয় নোটিফিকেশন বন্ধ রাখা", "muting unrelated notifications while studying")],
            o: I2, a: 3, why: b("তিনটিই ভালো অভ্যাস।", "All three are good habits.")},
          {q: b("“৩০ দিনে মাসে লাখ টাকা” ধরনের বিজ্ঞাপন দেখলে প্রথমে কী করা উচিত?", "What should you do first when you see a “a lakh a month in 30 days” advert?"),
            o: [b("ছাড় থাকতে থাকতে টাকা পাঠানো", "Pay while the discount lasts"), b("বন্ধুদেরও ভর্তি হতে বলা", "Get friends to sign up too"), b("অভিভাবক ও শিক্ষকের সাথে কথা বলে যাচাই করা", "Check it with a guardian and a teacher"), b("কমেন্ট পড়ে সিদ্ধান্ত নেওয়া", "Decide from the comments")], a: 2,
            why: b("তাড়াহুড়ো আর অবিশ্বাস্য আয়ের প্রতিশ্রুতি প্রতারণার চিহ্ন।", "Rushing you and promising unbelievable income are signs of a scam.")}
        ],
        tnote: b("প্রজেক্টরে একটা করে প্রশ্ন দেখান। ক্লাস আঙুল তুলে উত্তর দেবে: ক হলে এক আঙুল, খ হলে দুই, গ হলে তিন, ঘ হলে চার।", "Show one question at a time and let the class answer by holding up fingers: one for ক, two for খ, three for গ, four for ঘ.")},

      {id: "cq", type: "cq", h: b("মারিয়ামের পড়ার পরিকল্পনা", "Mariam's study plan"),
        stem: [b("মারিয়াম দাখিল নবম শ্রেণিতে পড়ে। তার মাদ্রাসা থেকে বাড়ি অনেক দূরে, তাই বর্ষায় প্রায়ই ক্লাস করতে পারে না। সে মোবাইলে পাঠ্যবইয়ের ই-বুক রাখে আর বিজ্ঞানের অ্যানিমেশন দেখে। তার চাচাতো ভাই তাকে একটা কোচিংয়ের লেকচার শিটের PDF পাঠিয়েছে, যেটা কোচিং সেন্টার শুধু টাকা দেওয়া শিক্ষার্থীদের দেয়। মারিয়াম বড় হয়ে আরবি-বাংলা অনুবাদক হতে চায়।",
          "Mariam is in Dakhil Class 9. Her madrasah is far from home, so she often misses class in the rainy season. She keeps her textbooks as e-books on her phone and watches science animations. Her cousin sent her the PDF of a coaching centre's lecture sheets, which the centre gives only to paying students. Mariam wants to become an Arabic-Bangla translator.")],
        parts: [
          {lv: "k", m: 1, q: b("ই-বুক কী?", "What is an e-book?"),
            ans: b("কাগজের বইয়ের ডিজিটাল রূপকে ই-বুক বলে, যা কম্পিউটার, ট্যাব বা মোবাইলে পড়া যায়।", "An e-book is the digital form of a printed book, read on a computer, tablet or phone.")},
          {lv: "u", m: 2, q: b("মারিয়ামের দেখা অ্যানিমেশন কোন ধরনের ডিজিটাল কনটেন্ট? ব্যাখ্যা করো।", "What kind of digital content are Mariam's animations? Explain."),
            ans: b("অ্যানিমেশন হলো ভিডিও ধরনের ডিজিটাল কনটেন্ট। এতে চলমান ছবির মাধ্যমে কোনো প্রক্রিয়া, যেমন পানিচক্র বা সালোকসংশ্লেষণ, ধাপে ধাপে দেখানো হয়, তাই কঠিন বিষয় সহজে বোঝা যায়।", "Animation is video-type digital content. It uses moving pictures to show a process step by step, such as the water cycle or photosynthesis, so hard topics become easier."),
            pts: [b("ভিডিও বা অ্যানিমেশন ধরন", "Video or animation type"), b("শেখায় কীভাবে সাহায্য করে", "How it helps learning")]},
          {lv: "a", m: 3, q: b("বর্ষায় ক্লাস না করতে পারলেও মারিয়াম কীভাবে ইন্টারনেট দিয়ে পড়া চালিয়ে যেতে পারে? তিনটি উপায় লেখো।", "How can Mariam keep studying with the internet when she misses class in the rains? Give three ways."),
            ans: [b("১. শিক্ষকের অনলাইন ক্লাস বা রেকর্ড করা ভিডিও লেকচার দেখে সেদিনের পাঠ শিখে নিতে পারে। ২. কিশোর বাতায়নের মতো সরকারি পোর্টাল থেকে বিষয়ভিত্তিক ভিডিও আর বই নিতে পারে।", "1. She can learn the day's lesson from the teacher's online class or a recorded video lecture. 2. She can get subject videos and books from government portals such as Kishore Batayon."),
              b("৩. ইমেইল বা ক্লাসের গ্রুপে শিক্ষককে প্রশ্ন পাঠিয়ে আর সহপাঠীদের কাছ থেকে নোট নিয়ে পড়া এগিয়ে নিতে পারে।", "3. She can email questions to the teacher, or post them in the class group, and get notes from classmates.")],
            pts: [b("অনলাইন ক্লাস বা ভিডিও লেকচার", "Online class or video lecture"), b("সরকারি পোর্টাল", "Government portal"), b("শিক্ষক ও সহপাঠীর সাথে যোগাযোগ", "Contact with teacher and classmates")]},
          {lv: "h", m: 4, q: b("লেকচার শিটের PDF ব্যবহার করা আর অনুবাদক হওয়ার লক্ষ্য, এই দুই বিষয়ে মারিয়ামের করণীয় বিশ্লেষণ করো।", "Analyse what Mariam should do about the lecture-sheet PDF and about her goal of becoming a translator."),
            ans: [b("লেকচার শিট কোচিং সেন্টার শুধু টাকা দেওয়া শিক্ষার্থীদের দেয়, তাই অনুমতি ছাড়া এর PDF ব্যবহার বা ছড়ানো পাইরেসি। এতে যাঁরা শ্রম দিয়ে শিট বানিয়েছেন, তাঁদের হক নষ্ট হয়। মারিয়ামের উচিত PDF-টা না ছড়ানো, আর পাঠ্যবইয়ের বৈধ ই-বুক ও সরকারি পোর্টালের বিনা মূল্যের কনটেন্ট ব্যবহার করা।", "The centre gives its lecture sheets only to paying students, so using or spreading the PDF without permission is piracy and takes away what is rightfully theirs. Mariam shouldn't spread it, and should use the legal textbook e-books and free content on government portals."),
              b("অনুবাদক হতে তাকে আরবি, বাংলা আর ইংরেজিতে নিয়মিত অনুশীলন করতে হবে, অনলাইন অভিধান ব্যবহার শিখতে হবে, আর ছোট ছোট অনুবাদের নমুনা জমিয়ে পোর্টফোলিও বানাতে হবে। তাহলে ভবিষ্যতে অনলাইনে দেশ-বিদেশের অনুবাদের কাজ পাওয়া সহজ হবে। অর্থাৎ বৈধ পথে শেখা আর নিয়মিত দক্ষতা গড়াই তার সাফল্যের পথ।", "To become a translator she needs regular practice in Arabic, Bangla and English, should learn to use online dictionaries, and should build a portfolio of short translation samples. That will make it easier to find translation work online at home and abroad. Learning by legal means and building skills steadily is her path to success.")],
            pts: [b("PDF ব্যবহার পাইরেসি, কারণসহ", "The PDF is piracy, with the reason"), b("বৈধ বিকল্প", "Legal alternatives"), b("অনুবাদের দক্ষতা গড়ার পথ", "How to build translation skills"), b("সিদ্ধান্ত", "A conclusion")]}
        ],
        tnote: b("সৃজনশীল প্রশ্নের নম্বর বিভাজন: জ্ঞান ১, অনুধাবন ২, প্রয়োগ ৩, উচ্চতর দক্ষতা ৪। শিক্ষার্থীরা নিজের উত্তর লিখে নমুনা উত্তরের সাথে মিলিয়ে নিজে নম্বর দেবে।", "Marks: knowledge 1, understanding 2, application 3, higher skills 4. Students write their own answer, compare it with the model answer and mark themselves.")},

      {id: "end", type: "end"}
    ]
  };
})();
