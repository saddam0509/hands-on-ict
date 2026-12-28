/* Class 7, Chapter 4: My writing (2027 title; was "Word processing").
   2027 additions (story of Bangla typing, Unicode, Munier Optima, Bijoy, Google Docs) built from news reports of the book's plan.
   The news placed these under chapter 3; they fit this chapter, so check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }

  window.ICT.chapters["7-4"] = {
    cls: "7", n: 4, mins: 100,
    title: b("আমার লেখালেখি", "My writing"),
    blurb: b("কম্পিউটারে বাংলা লেখার গল্প আর ইউনিকোড, ফোনেটিক টাইপিং, লেখাকে গুছিয়ে সুন্দর করা: অনুচ্ছেদের সারিবদ্ধতা, তালিকা, টেবিল, ছবি, পাতার মাপ, হেডার-ফুটার, আর ছাপার আগে দেখে নেওয়া, তারপর গুগল ডকসে সবাই মিলে লেখা।", "The story of Bangla on computers and Unicode, phonetic typing, making a document neat and clear: paragraph alignment, lists, tables, pictures, page size, headers and footers, and checking before you print, then writing together in Google Docs."),
    outcomes: [
      b("কম্পিউটারে বাংলা লেখার ইতিহাস আর ইউনিকোডের গুরুত্ব বলতে পারবে", "Tell the story of Bangla on computers and why Unicode matters"),
      b("অনুচ্ছেদের চার রকম সারিবদ্ধতা ব্যবহার করতে পারবে", "Use the four kinds of paragraph alignment"),
      b("বুলেট ও নম্বর দেওয়া তালিকা বানাতে পারবে", "Make bulleted and numbered lists"),
      b("ডকুমেন্টে টেবিল ও ছবি যোগ করতে পারবে", "Add tables and pictures to a document"),
      b("পাতার মাপ, মার্জিন ও হেডার-ফুটার ঠিক করতে পারবে", "Set page size, margins, header and footer"),
      b("প্রিন্ট প্রিভিউ দেখে ছাপতে পারবে", "Check the print preview and print"),
      b("গুগল ডকসে লিখে শেয়ার করতে পারবে", "Write in Google Docs and share it")
    ],
    summary: [
      b("ইউনিকোডে প্রতিটা অক্ষরের আলাদা কোড থাকে, তাই ইউনিকোডে লেখা বাংলা যেকোনো যন্ত্রে ঠিক দেখায়। মুনীর অপটিমা, বিজয় আর অভ্র বাংলা লেখার পথে বড় ধাপ।", "In Unicode every letter has its own code, so Bangla written in Unicode shows correctly on any device. Munier Optima, Bijoy and Avro were big steps for writing Bangla."),
      b("অনুচ্ছেদ বাঁয়ে, মাঝে, ডানে বা দুই পাশ সমান করে (জাস্টিফাই) সাজানো যায়।", "A paragraph can be aligned left, centre, right or justified (even on both sides)."),
      b("ক্রম না থাকলে বুলেট, ক্রম থাকলে নম্বর দেওয়া তালিকা।", "Use bullets when order doesn't matter, numbers when it does."),
      b("সারি আর কলামে তথ্য সাজাতে টেবিল; ইনসার্ট মেনু থেকে টেবিল আর ছবি যোগ হয়।", "Tables arrange data in rows and columns; tables and pictures come from the Insert menu."),
      b("পেজ লেআউটে পাতার মাপ (যেমন এ৪), দিক (খাড়া বা আড়াআড়ি) আর মার্জিন ঠিক হয়।", "Page layout sets the paper size (such as A4), the orientation (portrait or landscape) and the margins."),
      b("হেডার পাতার ওপরে আর ফুটার নিচে, প্রতি পাতায় একই লেখা; পাতা নম্বর সাধারণত ফুটারে।", "The header sits at the top and the footer at the bottom of every page; page numbers usually go in the footer."),
      b("ছাপার আগে প্রিন্ট প্রিভিউ দেখলে কাগজ আর কালি বাঁচে।", "Checking the print preview first saves paper and ink."),
      b("গুগল ডকস ইন্টারনেটে চলে, নিজে নিজে সেভ হয়, আর শেয়ার করে কয়েকজন একসাথে লিখতে পারে।", "Google Docs runs online, saves itself, and can be shared so several people write together.")
    ],
    teacher: {
      flow: [
        {m: 6, t: b("প্রথম প্রশ্ন: শিক্ষাসফরের চিঠি।", "First question: the study tour letter.")},
        {m: 14, t: b("হিজিবিজি লেখার রহস্য, তারপর বাংলা লেখার গল্প: মুনীর অপটিমা, বিজয়, অভ্র, ইউনিকোড। শেষে ফোনেটিক টাইপিংয়ের জোড়া মেলানো।", "The gibberish mystery, then the story of writing Bangla: Munier Optima, Bijoy, Avro, Unicode. Finish with the phonetic typing match.")},
        {m: 12, t: b("সারিবদ্ধতা আর তালিকা; বাছাই খেলা।", "Alignment and lists; the sorting game.")},
        {m: 15, t: b("ল্যাব: প্রজেক্টরে শিক্ষাসফরের নোটিশ সাজানো।", "Lab: lay out the study tour notice on the projector.")},
        {m: 12, t: b("টেবিল, ছবি, পাতার মাপ, হেডার-ফুটার; সম্ভব হলে কম্পিউটারে দেখান।", "Tables, pictures, page setup, headers and footers; show them on a computer if you can.")},
        {m: 8, t: b("ছাপার ধাপ মেলানো আর সিদ্ধান্তের প্রশ্ন।", "The printing steps and the decision question.")},
        {m: 12, t: b("গুগল ডকস: সম্ভব হলে প্রজেক্টরে একটা ডকুমেন্ট খুলে দুজন শিক্ষার্থীকে একসাথে লিখতে দিন। তারপর লেখালেখির রেস।", "Google Docs: if possible, open a document on the projector and let two students write in it at the same time. Then the writing race.")},
        {m: 21, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("পত্রিকার কলাম সাধারণত জাস্টিফাই করা থাকে কেন?", "Why are newspaper columns usually justified?"),
        b("রুটিন বানাতে টেবিল কেন সুবিধাজনক?", "Why is a table handy for a class timetable?"),
        b("প্রিন্ট প্রিভিউ না দেখে ছাপলে কী কী ভুল হতে পারে?", "What could go wrong if you print without checking the preview?")
      ],
      homework: b("খাতায় তোমার সাপ্তাহিক ক্লাস রুটিনের একটা টেবিল আঁকো। কয়টা সারি আর কয়টা কলাম লাগল, আর শিরোনাম কোথায় বসালে ভালো দেখায়, লেখো। কম্পিউটার থাকলে ওয়ার্ড প্রসেসরে বানাও।", "Draw your weekly class timetable as a table in your notebook. Write how many rows and columns it needed, and where the heading looks best. If you have a computer, make it in a word processor.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("শিক্ষাসফরের চিঠি", "The study tour letter"),
        p: b("ক্লাস টিচার অভিভাবকদের জন্য শিক্ষাসফরের চিঠি লিখছেন। এতে তারিখ, খরচ, কী কী সাথে আনতে হবে, আর কখন কোথায় যাওয়া হবে, সব আছে। কিন্তু পুরোটা একটানা এক অনুচ্ছেদে লেখা।", "The class teacher is writing to parents about the study tour. It has the date, the cost, what to bring and the timetable of where and when. But it's all in one solid paragraph."),
        q: b("চিঠিটা পড়তে সহজ করার সবচেয়ে ভালো উপায় কোনটি?", "What's the best way to make the letter easy to read?"),
        opts: [
          {t: b("পুরো লেখা মোটা অক্ষরে করে দেওয়া", "Make all the text bold"), s: 0,
            res: b("সব মোটা হলে কোনোটাই আলাদা করে চোখে পড়ে না।", "If everything's bold, nothing stands out.")},
          {t: b("অক্ষর আরও বড় করা", "Make the letters bigger"), s: 1,
            res: b("একটু সুবিধা হবে, কিন্তু তথ্যগুলো তখনো এলোমেলো থাকবে।", "That helps a little, but the information is still jumbled.")},
          {t: b("শিরোনাম মাঝখানে, আনার জিনিসের তালিকা, আর সময়সূচি একটা টেবিলে", "Centre a heading, list what to bring, and put the timetable in a table"), s: 2,
            res: b("ঠিক। শিরোনাম, তালিকা আর টেবিল দিয়ে সাজালে অভিভাবক এক নজরে দরকারি তথ্য খুঁজে পান। আজ এই সাজানোর কৌশলগুলো শিখবে।", "Right. A heading, a list and a table let parents find what they need at a glance. Today you'll learn these layout tools.")}
        ]},

      {id: "garble", type: "choice", tag: b("একটা রহস্য", "A mystery"),
        h: b("রিয়ার লেখা হিজিবিজি হয়ে গেল", "Ria's writing turned to gibberish"),
        p: b("রিয়া পুরোনো একটা বাংলা ফন্ট দিয়ে কম্পিউটারে একটা কবিতা টাইপ করে বান্ধবীকে ফাইলটা পাঠাল। বান্ধবী ফোনে খুলে দেখে বাংলার জায়গায় অদ্ভুত সব ইংরেজি অক্ষর আর চিহ্ন: \"Avwg evsjvq Mvb MvB\"।",
          "Ria typed a poem on a computer with an old Bangla font and sent the file to her friend. When the friend opened it on her phone, instead of Bangla she saw strange English letters and symbols: \"Avwg evsjvq Mvb MvB\"."),
        q: b("এমন হলো কেন?", "Why did this happen?"),
        opts: [
          {t: b("ফোনটা নষ্ট", "The phone is broken"), s: 0,
            res: b("ফোন ঠিকই আছে। অন্য ফাইলের বাংলা সে ঠিকমতো দেখায়।", "The phone is fine. It shows Bangla from other files properly.")},
          {t: b("পুরোনো ফন্টে অক্ষরগুলো ইংরেজির জায়গায় বসানো ছিল; ফোনে সেই ফন্ট নেই, তাই ইংরেজি দেখাচ্ছে", "The old font put Bangla shapes in place of English letters; the phone doesn't have that font, so it shows the English"), s: 2,
            res: b("ঠিক ধরেছ। এই সমস্যার সমাধান হলো **ইউনিকোড**। ইউনিকোডে প্রতিটা বাংলা অক্ষরের নিজের আলাদা কোড আছে, তাই যেকোনো ফোন বা কম্পিউটারে একই লেখা দেখা যায়। এই অধ্যায়ের শুরুতে বাংলা লেখার এই গল্পটাই জানবে।",
              "Spot on. The fix for this is **Unicode**. In Unicode every Bangla letter has its own code, so the same text shows correctly on any phone or computer. This chapter starts with that story of writing Bangla.")},
          {t: b("কবিতাটা ভুল বানানে লেখা ছিল", "The poem had spelling mistakes"), s: 0,
            res: b("বানান ভুল হলে শব্দ ভুল হয়, কিন্তু অক্ষর বদলে ইংরেজি হয়ে যায় না।", "Spelling mistakes give wrong words, but they don't turn letters into English.")}
        ]},

      {id: "banglaType", type: "lesson", tag: b("বাংলায় লেখা", "Writing in Bangla"),
        h: b("কম্পিউটারে বাংলা লেখার গল্প", "The story of Bangla on computers"),
        p: b("আজ আমরা ফোনে-কম্পিউটারে সহজেই বাংলা লিখি। কিন্তু এর পেছনে অনেক মানুষের অনেক বছরের কাজ আছে।", "Today we type Bangla easily on phones and computers. But it took many people many years of work."),
        terms: [
          [b("মুনীর অপটিমা (১৯৬৫)", "Munier Optima (1965)"), b("শহীদ বুদ্ধিজীবী অধ্যাপক মুনীর চৌধুরী বাংলা টাইপরাইটারের জন্য এই কি-বোর্ড বানান। বাংলা যন্ত্রে লেখার পথ এখান থেকেই খোলে।", "Professor Munier Chowdhury, a martyred intellectual, designed this keyboard for the Bangla typewriter. It opened the way to writing Bangla on machines.")],
          [b("বিজয় (১৯৮৮)", "Bijoy (1988)"), b("মোস্তাফা জব্বারের বানানো কম্পিউটারে বাংলা লেখার সফটওয়্যার ও কি-বোর্ড। অনেক বছর অফিস আর ছাপাখানায় এটাই চলেছে।", "Software and a keyboard layout for typing Bangla on computers, made by Mustafa Jabbar. For many years offices and printing presses used it.")],
          [b("অভ্র (২০০৩)", "Avro (2003)"), b("বিনা মূল্যের ফোনেটিক কি-বোর্ড: ইংরেজি অক্ষরে উচ্চারণ লিখলে বাংলা হয়ে যায়, যেমন ami লিখলে আমি।", "A free phonetic keyboard: type how a word sounds in English letters and it becomes Bangla, e.g. ami becomes আমি.")],
          [b("ইউনিকোড", "Unicode"), b("পৃথিবীর সব ভাষার প্রতিটা অক্ষরকে আলাদা কোড দেওয়ার আন্তর্জাতিক নিয়ম। ইউনিকোডে লেখা বাংলা যেকোনো যন্ত্রে, ওয়েবসাইটে আর অ্যাপে ঠিকঠাক দেখায়।", "An international standard that gives every letter of every language its own code. Bangla written in Unicode shows correctly on any device, website or app.")]
        ],
        box: {t: b("ফোনে বাংলা লিখতে কি-বোর্ড অ্যাপের সেটিংসে বাংলা ভাষা চালু করলেই হয়। এখনকার প্রায় সব কি-বোর্ডই ইউনিকোডে লেখে।", "To type Bangla on a phone, just turn on Bangla in your keyboard app's settings. Almost every keyboard today writes in Unicode.")}},

      {id: "avroMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("ফোনেটিক টাইপিং: জোড়া মেলাও", "Phonetic typing: match the pairs"),
        how: b("অভ্রর মতো ফোনেটিক কি-বোর্ডে ইংরেজি অক্ষরে কী লিখলে কোন বাংলা শব্দ আসে, মেলাও।", "Match what you type in English letters on a phonetic keyboard like Avro to the Bangla word it makes."),
        pairs: [
          [b("ami", "ami"), b("আমি", "আমি")],
          [b("tumi", "tumi"), b("তুমি", "তুমি")],
          [b("boi", "boi"), b("বই", "বই")],
          [b("pani", "pani"), b("পানি", "পানি")],
          [b("bangla", "bangla"), b("বাংলা", "বাংলা")],
          [b("desh", "desh"), b("দেশ", "দেশ")]
        ],
        tnote: b("ল্যাবে অভ্র থাকলে শিক্ষার্থীদের দিয়ে একটা প্রবাদ টাইপ করান, যেমন \"দশের লাঠি একের বোঝা\"। ফোনেটিক আর বিজয় দুই পদ্ধতিতেই চেষ্টা করতে পারে।", "If the lab has Avro, let students type a proverb such as \"দশের লাঠি একের বোঝা\". They can try both phonetic and Bijoy layouts.")},

      {id: "align", type: "lesson", tag: b("সারিবদ্ধতা", "Alignment"),
        h: b("অনুচ্ছেদ কোন দিকে বসবে", "Where a paragraph sits"),
        terms: [
          [b("বাঁয়ে (Ctrl+L)", "Left (Ctrl+L)"), b("সাধারণ লেখা। বাঁ পাশ সোজা, ডান পাশ অসমান।", "Ordinary text. Straight on the left, ragged on the right.")],
          [b("মাঝে (Ctrl+E)", "Centre (Ctrl+E)"), b("শিরোনাম, কবিতা, আমন্ত্রণপত্র।", "Headings, poems, invitations.")],
          [b("ডানে (Ctrl+R)", "Right (Ctrl+R)"), b("তারিখ, স্বাক্ষরের জায়গা।", "Dates and the space for a signature.")],
          [b("জাস্টিফাই (Ctrl+J)", "Justify (Ctrl+J)"), b("দুই পাশই সোজা; বই আর পত্রিকার মতো পরিপাটি দেখায়।", "Both sides straight; neat, like a book or newspaper.")]
        ],
        p2: b("তালিকার দুই রকম: যেখানে ক্রম জরুরি না, সেখানে বুলেট (•); যেখানে ক্রম জরুরি, যেমন রান্নার ধাপ বা সময়সূচি, সেখানে নম্বর (১, ২, ৩)।", "Lists come in two kinds: bullets (•) when the order doesn't matter, numbers (1, 2, 3) when it does, like recipe steps or a timetable.")},

      {id: "alSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোথায় কোনটা মানায়?", "What suits each part?"),
        buckets: [b("মাঝে", "Centre"), b("ডানে", "Right"), b("জাস্টিফাই", "Justify"), b("নম্বর দেওয়া তালিকা", "Numbered list")],
        items: [
          {t: b("চিঠির শিরোনাম", "The letter's heading"), b: 0},
          {t: b("নিচে প্রধান শিক্ষকের নাম আর স্বাক্ষর", "The head teacher's name and signature at the bottom"), b: 1},
          {t: b("কয়েক লাইনের বর্ণনামূলক অনুচ্ছেদ", "A descriptive paragraph of several lines"), b: 2},
          {t: b("সফরের দিনের সময়সূচি, ধাপে ধাপে", "The tour day's timetable, step by step"), b: 3},
          {t: b("কবিতার চরণ", "Lines of a poem"), b: 0},
          {t: b("কেক বানানোর ধাপ", "Steps for baking a cake"), b: 3},
          {t: b("চিঠির কোণে তারিখ", "The date in the letter's corner"), b: 1}
        ]},

      {id: "tourLab", type: "lab", lab: "word", wp: "tour", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("শিক্ষাসফরের নোটিশ সাজাও", "Lay out the study tour notice"),
        tnote: b("প্রতিটা কাজের আগে শিক্ষার্থীদের জিজ্ঞেস করুন কোন বোতাম লাগবে, তারপর কেউ এসে চাপুক। শেষে আনডু দিয়ে দেখান ভুল কীভাবে ফেরানো যায়।", "Before each task, ask students which button is needed, then let someone come up and press it. At the end, show how undo reverses a mistake.")},

      {id: "insert", type: "lesson", tag: b("ইনসার্ট", "Insert"),
        h: b("টেবিল আর ছবি", "Tables and pictures"),
        p: b("ইনসার্ট মেনু থেকে টেবিল বেছে কয়টা কলাম আর কয়টা সারি লাগবে বলে দিলেই ঘর তৈরি হয়ে যায়। প্রথম সারিতে সাধারণত শিরোনাম থাকে।", "Choose Table from the Insert menu, say how many columns and rows you need, and the grid appears. The first row usually holds the headings."),
        mock: {type: "table", cols: [b("সময়", "Time"), b("কী হবে", "What happens")], rows: [
          [b("সকাল ৭টা", "7 am"), b("স্কুল থেকে বাস ছাড়বে", "Bus leaves school")],
          [b("সকাল ৯টা", "9 am"), b("লোকশিল্প জাদুঘর দেখা", "Visit the Folk Art Museum")],
          [b("দুপুর ১টা", "1 pm"), b("দুপুরের খাবার", "Lunch")],
          [b("বিকেল ৪টা", "4 pm"), b("স্কুলে ফেরা", "Back at school")]
        ]},
        terms: [
          [b("ছবি", "Pictures"), b("ইনসার্ট মেনুতে Picture বেছে কম্পিউটার থেকে ছবি যোগ করা যায়। কোণ টেনে ছোট-বড় করা যায়।", "Choose Picture from the Insert menu to add an image from the computer. Drag a corner to resize it.")],
          [b("র‍্যাপ টেক্সট", "Wrap text"), b("ছবির চারপাশে লেখা কীভাবে বসবে, তা ঠিক করে।", "Sets how the text flows around a picture.")]
        ]},

      {id: "page", type: "lesson", tag: b("পাতা সাজানো", "Page setup"),
        h: b("পাতার মাপ, মার্জিন, হেডার-ফুটার", "Page size, margins, header and footer"),
        terms: [
          [b("পাতার মাপ", "Paper size"), b("আমাদের দেশে সাধারণত এ৪, যা প্রায় ২১ × ৩০ সেন্টিমিটার।", "Usually A4 here, about 21 × 30 cm.")],
          [b("দিক", "Orientation"), b("খাড়া (পোর্ট্রেট) বেশির ভাগ চিঠির জন্য; আড়াআড়ি (ল্যান্ডস্কেপ) চওড়া টেবিল বা সনদপত্রের জন্য।", "Portrait for most letters; landscape for wide tables or certificates.")],
          [b("মার্জিন", "Margins"), b("পাতার চারপাশের ফাঁকা জায়গা। খুব কম হলে লেখা কেটে যেতে পারে।", "The blank space around the page. Too little and the printer may cut off text.")],
          [b("হেডার", "Header"), b("প্রতি পাতার ওপরে একই লেখা, যেমন স্কুলের নাম।", "The same text at the top of every page, such as the school's name.")],
          [b("ফুটার", "Footer"), b("প্রতি পাতার নিচে, যেমন পাতা নম্বর।", "At the bottom of every page, such as the page number.")]
        ],
        box: {t: b("প্রতি পাতায় হাতে পাতা নম্বর লেখার দরকার নেই। ফুটারে একবার পেজ নম্বর বসালে নিজে থেকেই ১, ২, ৩ হয়ে যায়।", "No need to type page numbers by hand. Add the page number to the footer once and it counts 1, 2, 3 by itself.")}},

      {id: "print", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("ঠিকমতো ছাপানো", "Printing it properly"),
        p: b("শিক্ষাসফরের চিঠি ৪০ কপি ছাপা হবে। ধাপগুলো ঠিক ক্রমে সাজাও।", "The study tour letter needs 40 copies. Put the steps in order."),
        steps: [
          b("বানান আর তথ্য আরেকবার পড়ে দেখা", "Read it through once more for spelling and facts"),
          b("ফাইলটা সেভ করা", "Save the file"),
          b("প্রিন্ট প্রিভিউতে দেখা সব এক পাতায় ঠিকঠাক আছে কি না", "Check in print preview that it all fits neatly on one page"),
          b("প্রথমে এক কপি ছেপে দেখা", "Print a single test copy"),
          b("কপির সংখ্যা ৪০ দিয়ে বাকিগুলো ছাপা", "Set copies to 40 and print the rest")],
        after: b("এক কপি আগে ছেপে দেখলে ভুল থাকলেও ৪০ পাতা নষ্ট হয় না।", "Printing one copy first means a mistake doesn't waste 40 sheets.")},

      {id: "wide", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("টেবিল পাতায় ধরছে না", "The table won't fit"),
        p: b("রুমানা আট কলামের একটা ফলাফলের টেবিল বানিয়েছে। প্রিন্ট প্রিভিউতে দেখা যাচ্ছে শেষের দুটো কলাম পাতার বাইরে চলে গেছে।", "Rumana made a results table with eight columns. Print preview shows the last two columns running off the page."),
        q: b("সবচেয়ে ভালো সমাধান কোনটি?", "What's the best fix?"),
        opts: [
          {t: b("পাতার দিক আড়াআড়ি (ল্যান্ডস্কেপ) করা", "Change the page to landscape"), s: 2,
            res: b("ঠিক। আড়াআড়ি পাতা চওড়া, তাই বেশি কলাম ধরে। চাইলে মার্জিন একটু কমিয়েও জায়গা বাড়ানো যায়।", "Right. A landscape page is wider, so it fits more columns. Narrowing the margins a little also adds room.")},
          {t: b("শেষের দুটো কলাম মুছে দেওয়া", "Delete the last two columns"), s: 0,
            res: b("তাহলে দরকারি তথ্য হারিয়ে যাবে।", "That throws away information people need.")},
          {t: b("অক্ষর খুব ছোট, ৬ মাপ করে দেওয়া", "Shrink the text to size 6"), s: 1,
            res: b("ধরতে পারে, কিন্তু পড়া কঠিন হবে। আগে পাতার দিক বদলে দেখা ভালো।", "It may fit, but it'll be hard to read. Try changing the page orientation first.")}
        ]},

      {id: "gdocs", type: "lesson", tag: b("গুগল ডকস", "Google Docs"),
        h: b("অনলাইনে লেখা, সবাই মিলে", "Writing online, together"),
        p: b("কম্পিউটারে ইনস্টল করা ওয়ার্ড প্রসেসর ছাড়াও ইন্টারনেটে চলে এমন ওয়ার্ড প্রসেসর আছে। সবচেয়ে পরিচিত একটা হলো **গুগল ডকস** (docs.google.com)। একটা গুগল অ্যাকাউন্ট থাকলেই বিনা মূল্যে ব্যবহার করা যায়।",
          "Besides word processors installed on a computer, there are word processors that run on the internet. One of the best known is **Google Docs** (docs.google.com). Anyone with a Google account can use it free."),
        pts: [
          b("**নিজে নিজে সেভ:** প্রতিটা অক্ষর লেখার সাথে সাথে ইন্টারনেটে গুগল ড্রাইভে জমা হয়, সেভ চাপতে হয় না।", "**Saves itself:** every letter is stored in Google Drive online as you type; no need to press Save."),
          b("**যেকোনো যন্ত্রে খোলা যায়:** স্কুলে লিখে বাসায় ফোনে খুলে বাকিটা লেখা যায়।", "**Opens on any device:** start writing at school and finish on a phone at home."),
          b("**শেয়ার করে একসাথে লেখা:** দলের সবাই একই সময়ে একই ডকুমেন্টে লিখতে পারে, কে কী লিখছে দেখা যায়।", "**Share and write together:** everyone in a group can write in the same document at the same time and see who is writing what."),
          b("**মন্তব্য:** লেখার পাশে মন্তব্য দিয়ে বন্ধু বা শিক্ষক পরামর্শ দিতে পারেন।", "**Comments:** a friend or teacher can leave suggestions beside the text."),
          b("**পুরোনো রূপ ফেরত:** ভুল করে কিছু মুছে ফেললে আগের সংস্করণ ফিরিয়ে আনা যায়।", "**Earlier versions:** if something is deleted by mistake, you can bring back an older version.")
        ],
        box: {t: b("গুগল ডকসে কাজ করতে ইন্টারনেট লাগে। আর শেয়ার করার সময় খেয়াল রাখো: লিংক যার কাছে যাবে, সে-ই লেখাটা দেখতে পারবে।", "Google Docs needs the internet. And when sharing, remember: whoever gets the link can see your writing.")}},

      {id: "docsRace", type: "game", game: "race", secs: 12, tag: b("খেলা", "Game"),
        h: b("লেখালেখির রেস: ঠিক না ভুল?", "Writing race: true or false?"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে।", "Read each statement and say quickly whether it's true or false. You have three hearts."),
        qs: [
          {t: b("গুগল ডকসে লেখার পর বারবার সেভ চাপতে হয়।", "In Google Docs you have to keep pressing Save."), a: false, why: b("গুগল ডকস নিজে নিজে সেভ করে।", "Google Docs saves by itself.")},
          {t: b("ইউনিকোডে লেখা বাংলা যেকোনো ফোনে ঠিকঠাক দেখায়।", "Bangla written in Unicode shows correctly on any phone."), a: true},
          {t: b("অভ্র কি-বোর্ড কিনতে অনেক টাকা লাগে।", "The Avro keyboard costs a lot of money."), a: false, why: b("অভ্র বিনা মূল্যের।", "Avro is free.")},
          {t: b("মুনীর অপটিমা কি-বোর্ড বাংলা টাইপরাইটারের জন্য বানানো হয়েছিল।", "The Munier Optima keyboard was made for the Bangla typewriter."), a: true},
          {t: b("গুগল ডকসে কয়েকজন একসাথে একই লেখায় কাজ করতে পারে।", "Several people can work on the same Google Doc at once."), a: true},
          {t: b("শিরোনাম সাধারণত মাঝখানে (সেন্টার) রাখলে ভালো দেখায়।", "A heading usually looks best centred."), a: true},
          {t: b("ক্রম জরুরি হলে বুলেট তালিকাই সবচেয়ে ভালো।", "When order matters, a bulleted list is best."), a: false, why: b("ক্রম জরুরি হলে নম্বর দেওয়া তালিকা।", "When order matters, use a numbered list.")},
          {t: b("গুগল ডকস ইন্টারনেট ছাড়াই পুরোপুরি চলে।", "Google Docs works fully without the internet."), a: false, why: b("সাধারণভাবে ইন্টারনেট লাগে।", "It normally needs the internet.")}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কোন নিয়মে প্রতিটি বাংলা অক্ষরের আলাদা কোড থাকায় যেকোনো যন্ত্রে বাংলা ঠিক দেখায়?", "Under which standard does every Bangla letter have its own code, so Bangla shows correctly on any device?"),
            o: [b("ইউনিকোড", "Unicode"), b("এইচডিএমআই", "HDMI"), b("ইউএসবি", "USB"), b("জিপিএস", "GPS")], a: 0,
            why: b("ইউনিকোড সব ভাষার অক্ষরকে আলাদা কোড দেয়।", "Unicode gives every letter of every language its own code.")},
          {q: b("বাংলা টাইপরাইটারের জন্য কি-বোর্ড বানিয়েছিলেন কে?", "Who designed a keyboard for the Bangla typewriter?"),
            o: [b("মোস্তাফা জব্বার", "Mustafa Jabbar"), b("মুনীর চৌধুরী", "Munier Chowdhury"), b("জগদীশচন্দ্র বসু", "Jagadish Chandra Bose"), b("কাজী নজরুল ইসলাম", "Kazi Nazrul Islam")], a: 1,
            why: b("তাঁর কি-বোর্ডের নাম মুনীর অপটিমা।", "His keyboard is called Munier Optima.")},
          {q: b("গুগল ডকসের সুবিধা কোনটি?", "Which is an advantage of Google Docs?"),
            o: [b("ইন্টারনেট লাগে না", "It needs no internet"), b("শুধু একজনই লিখতে পারে", "Only one person can write"), b("নিজে নিজে সেভ হয় আর সবাই মিলে লেখা যায়", "It saves itself and people can write together"), b("শুধু ইংরেজি লেখা যায়", "It only writes English")], a: 2,
            why: b("অনলাইনে থাকায় নিজে সেভ হয় আর শেয়ার করা যায়।", "Being online, it saves itself and can be shared.")},
          {q: b("লেখার দুই পাশ সমান করতে কোন সারিবদ্ধতা?", "Which alignment makes both sides of the text even?"),
            o: [b("বাঁয়ে", "Left"), b("মাঝে", "Centre"), b("ডানে", "Right"), b("জাস্টিফাই", "Justify")], a: 3,
            why: b("Ctrl+J দিয়েও করা যায়।", "Ctrl+J also does it.")},
          {q: b("শিরোনাম সাধারণত কোথায় বসানো হয়?", "Where is a heading usually placed?"),
            o: [b("মাঝে", "Centre"), b("ডানে", "Right"), b("ফুটারে", "In the footer"), b("টেবিলে", "In a table")], a: 0,
            why: b("মাঝে বসালে সহজে চোখে পড়ে।", "Centred, it catches the eye.")},
          {q: b("ধাপে ধাপে কাজের নির্দেশ লিখতে কোন তালিকা ভালো?", "Which list suits step-by-step instructions?"),
            o: [b("বুলেট", "Bulleted"), b("নম্বর দেওয়া", "Numbered"), b("হেডার", "Header"), b("মার্জিন", "Margin")], a: 1,
            why: b("ক্রম জরুরি হলে নম্বর।", "Numbers when order matters.")},
          {q: b("পাতা নম্বর সাধারণত কোথায় বসে?", "Where do page numbers usually go?"),
            o: [b("হেডারে", "In the header"), b("শিরোনামে", "In the heading"), b("ফুটারে", "In the footer"), b("টেবিলে", "In a table")], a: 2,
            why: b("ফুটার প্রতি পাতার নিচে থাকে।", "The footer sits at the bottom of each page.")},
          {q: b("টেবিল কোন মেনু থেকে যোগ করা হয়?", "Which menu adds a table?"),
            o: [b("ফাইল", "File"), b("ইনসার্ট", "Insert"), b("ভিউ", "View"), b("হেল্প", "Help")], a: 1,
            why: b("ছবিও এখান থেকেই যোগ হয়।", "Pictures are added from here too.")},
          {q: b("চওড়া টেবিলের জন্য পাতার কোন দিক উপযুক্ত?", "Which page orientation suits a wide table?"),
            o: [b("পোর্ট্রেট", "Portrait"), b("হেডার", "Header"), b("জাস্টিফাই", "Justify"), b("ল্যান্ডস্কেপ", "Landscape")], a: 3,
            why: b("আড়াআড়ি পাতা চওড়া।", "A landscape page is wider.")},
          {q: b("ছাপার আগে পাতা কেমন দেখাবে, কোথায় দেখা যায়?", "Where can you see how a page will look before printing?"),
            o: [b("প্রিন্ট প্রিভিউ", "Print preview"), b("মার্জিন", "Margin"), b("ইনসার্ট", "Insert"), b("ফুটার", "Footer")], a: 0,
            why: b("এতে কাগজ আর কালি বাঁচে।", "It saves paper and ink.")},
          {q: b("পাতার চারপাশের ফাঁকা জায়গাকে কী বলে?", "What is the blank space around a page called?"),
            o: [b("হেডার", "Header"), b("কলাম", "Column"), b("মার্জিন", "Margin"), b("বুলেট", "Bullet")], a: 2,
            why: b("খুব কম হলে লেখা কেটে যায়।", "Too little and text gets cut off.")}
        ]},

      {id: "cq", type: "cq", h: b("বিদ্যালয়ের বার্ষিক ক্রীড়া", "The school sports day"),
        stem: [b("সপ্তম শ্রেণির অর্ক বার্ষিক ক্রীড়া প্রতিযোগিতার একটা তিন পাতার ঘোষণাপত্র বানাচ্ছে। এতে আছে প্রতিযোগিতার নাম, কোন দিন কোন খেলা, অংশ নেওয়ার নিয়ম, আর পুরস্কারের তালিকা। খেলার সূচিটা সে এখনো শুধু লাইন দিয়ে লিখেছে। স্যার বললেন, \"প্রতি পাতায় ওপরে স্কুলের নাম আর নিচে পাতা নম্বর থাকতে হবে, আর ছাপার আগে আমাকে দেখাবে।\"", "Arko in Class 7 is making a three-page announcement for the annual sports day. It has the event's name, which games are on which day, the rules for entering, and the list of prizes. He has typed the game schedule as plain lines so far. His teacher said, \"Every page needs the school's name at the top and a page number at the bottom, and show it to me before you print.\"")],
        parts: [
          {lv: "k", m: 1, q: b("হেডার কী?", "What is a header?"),
            ans: b("ডকুমেন্টের প্রতি পাতার ওপরের অংশে একই যে লেখা বা তথ্য থাকে, তাকে হেডার বলে।", "A header is the same text or information that appears at the top of every page of a document.")},
          {lv: "u", m: 2, q: b("ছাপার আগে প্রিন্ট প্রিভিউ দেখা জরুরি কেন?", "Why is it important to check the print preview?"),
            ans: b("প্রিন্ট প্রিভিউতে আগেই দেখা যায় ছাপার পর পাতা কেমন দেখাবে: লেখা পাতার বাইরে যাচ্ছে কি না, টেবিল ভেঙে যাচ্ছে কি না, বা ফাঁকা পাতা আছে কি না। ফলে ভুল আগেই ঠিক করা যায়, আর কাগজ ও কালি নষ্ট হয় না।", "Print preview shows in advance how each page will look: whether text runs off, a table breaks, or there's a blank page. So mistakes can be fixed first, and paper and ink aren't wasted."),
            pts: [b("আগেই পাতা দেখা", "Seeing the page in advance"), b("কাগজ-কালি বাঁচে", "Saves paper and ink")]},
          {lv: "a", m: 3, q: b("স্যারের নির্দেশ মানতে অর্ক ওয়ার্ড প্রসেসরে কী কী করবে, ব্যাখ্যা করো।", "Explain what Arko should do in the word processor to follow his teacher's instructions."),
            ans: b("প্রথমে ইনসার্ট মেনু থেকে হেডার বেছে সেখানে একবার স্কুলের নাম লিখবে; এতে তিন পাতার প্রতিটাতেই ওপরে নামটা চলে আসবে। এরপর ফুটারে পেজ নম্বর যোগ করবে, তাহলে পাতাগুলোতে নিজে থেকেই ১, ২, ৩ বসে যাবে। শেষে ফাইল সেভ করে প্রিন্ট প্রিভিউ দেখে নেবে, আর ছাপার আগে স্যারকে দেখাবে।", "First, from the Insert menu he chooses Header and types the school's name once; it then appears at the top of all three pages. Next he adds a page number in the footer, so the pages number themselves 1, 2, 3. Finally he saves, checks the print preview, and shows it to his teacher before printing."),
            pts: [b("হেডারে স্কুলের নাম", "School name in the header"), b("ফুটারে পেজ নম্বর", "Page number in the footer"), b("সেভ ও প্রিভিউ", "Save and preview")]},
          {lv: "h", m: 4, q: b("ঘোষণাপত্রটি পাঠকের কাছে আরও সহজবোধ্য করতে অর্কের কী কী পরিবর্তন করা উচিত? মত দাও।", "What changes should Arko make so readers find the announcement easier to follow? Give your view."),
            ans: [b("খেলার সূচি শুধু লাইন দিয়ে লেখায় কোন দিন কোন খেলা, তা খুঁজে পেতে কষ্ট হবে। তাই সূচিটাকে একটা টেবিলে সাজানো উচিত, যেখানে কলাম থাকবে দিন, সময় আর খেলার নাম। টেবিল চওড়া হলে সেই পাতা আড়াআড়ি করা যায়। অংশ নেওয়ার নিয়মগুলো ধাপে ধাপে মানতে হয় বলে নম্বর দেওয়া তালিকায়, আর পুরস্কারের তালিকা ক্রম জরুরি না হলে বুলেটে লেখা ভালো।", "With the schedule as plain lines, finding which game is on which day is hard. It should go in a table with columns for day, time and game. If the table is wide, that page can be landscape. The entry rules are followed step by step, so they suit a numbered list, while the prize list, where order doesn't matter, suits bullets."),
              b("প্রতিযোগিতার নাম বড় করে মাঝখানে বসালে প্রথমেই চোখে পড়বে, আর বর্ণনামূলক অনুচ্ছেদ জাস্টিফাই করলে পরিপাটি দেখাবে। তবে সব লেখা মোটা বা রঙিন করা ঠিক হবে না, শুধু জরুরি অংশই আলাদা করতে হবে। এভাবে সাজালে শিক্ষার্থী আর অভিভাবক এক নজরে দরকারি তথ্য পাবেন।", "Making the event's name large and centred catches the eye first, and justifying descriptive paragraphs keeps them neat. But he shouldn't make everything bold or coloured; only what matters should stand out. Laid out this way, students and parents find what they need at a glance.")],
            pts: [b("সূচির জন্য টেবিল", "A table for the schedule"), b("নিয়মে নম্বর, পুরস্কারে বুলেট", "Numbers for rules, bullets for prizes"), b("শিরোনাম ও সারিবদ্ধতা", "Heading and alignment"), b("অতিরিক্ত সাজসজ্জা এড়ানো", "Avoiding too much formatting")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
