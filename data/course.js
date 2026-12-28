/* Class tracks and chapter lists. Chapter names follow the 2026 NCTB ICT books.
   Tracks: gen (general), mad (Dakhil and Alim), tech (SSC vocational). A ch entry with k reuses that chapter.
   A chapter is playable when a file in /data registers ICT.chapters["<class>-<n>"]. */
window.ICT = window.ICT || {chapters: {}};
window.ICT.course = {
  home: {
    hello: {bn: "হ্যালো, আমি টুনি!", en: "Hi, I'm Tuni!"},
    lead: {bn: "মুখস্থ নয়, হাতে-কলমে শেখো। ষষ্ঠ থেকে দ্বাদশ শ্রেণির আইসিটি বইয়ের প্রতিটি অধ্যায় এখানে আছে গল্প, খেলা আর ল্যাব হয়ে।", en: "Don't memorise it, try it. Every chapter of the Class 6 to 12 ICT books, as stories, games and labs."},
    go: {bn: "ক্লাস বেছে নাও", en: "Pick your class"},
    teach: {bn: "আমি শিক্ষক", en: "I'm a teacher"},
    perks: [{i: "gift", t: {bn: "একদম ফ্রি", en: "Totally free"}}, {i: "lock", t: {bn: "অ্যাকাউন্ট লাগে না", en: "No account needed"}}, {i: "wifi", t: {bn: "নেট ছাড়াও চলে", en: "Works offline"}}],
    contH: {bn: "যেখানে থেমেছিলে", en: "Pick up where you left off"},
    pickH: {bn: "তুমি কোন ক্লাসে পড়ো?", en: "Which class are you in?"},
    howH: {bn: "কীভাবে শিখবে?", en: "How it works"},
    how: [
      {i: "book", t: {bn: "ক্লাস বেছে নাও", en: "Pick your class"}, d: {bn: "ষষ্ঠ থেকে দ্বাদশ, তোমার বইয়ের অধ্যায় ধরে সাজানো।", en: "Class 6 to 12, laid out by the chapters in your book."}},
      {i: "game", t: {bn: "অধ্যায় খোলো", en: "Open a chapter"}, d: {bn: "ছোট ছোট ধাপে গল্প, খেলা আর হাতে-কলমে ল্যাব।", en: "Short steps of stories, games and hands-on labs."}},
      {i: "quiz", t: {bn: "নিজেকে যাচাই করো", en: "Test yourself"}, d: {bn: "শেষে বহুনির্বাচনি আর সৃজনশীল প্রশ্ন, নমুনা উত্তরসহ।", en: "Each chapter ends with MCQs and creative questions, with model answers."}}
    ],
    teachH: {bn: "শিক্ষকদের জন্য", en: "For teachers"},
    teachP: {bn: "শিক্ষক মোডে প্রতিটি অধ্যায়ের শুরুতে পাঠ পরিকল্পনা থাকে। ক্লাসে \"ক্লাসে দেখান\" চাপলে একেকটি ধাপ পুরো পর্দা জুড়ে আসে, প্রজেক্টরে পড়ার মতো বড় লেখায়।", en: "Teacher mode adds a lesson plan to every chapter. In class, press Present and each step fills the screen in large text, easy to read on a projector."},
    teachPts: [{bn: "ক্লিকার বা তীরচিহ্ন দিয়ে আগে-পিছে যাওয়া", en: "Move with a clicker or the arrow keys"}, {bn: "নিজের নোট লুকানো থাকে, দরকার হলে দেখা যায়", en: "Your notes stay hidden until you want them"}, {bn: "এক চাপে সঠিক উত্তর দেখানো", en: "Show the right answer in one tap"}, {bn: "ছাপার মতো ওয়ার্কশিট আর উত্তরমালা", en: "Printable worksheet with answer key"}],
    teachGo: {bn: "শিক্ষক মোড চালু করুন", en: "Turn on teacher mode"},
    tracks: {bn: "সাধারণ, মাদ্রাসা (দাখিল ও আলিম) আর কারিগরি, তিন শাখার জন্যই অধ্যায় সাজানো আছে। ক্লাস বাছাইয়ের ওপরে শাখা বদলাতে পারবে।", en: "Chapters are arranged for all three tracks: general, madrasah (Dakhil and Alim) and technical. Switch tracks above the class list."},
    trackL: {bn: "শাখা", en: "Track"},
    about: {
      tag: {bn: "লেখক পরিচিতি", en: "About the author"},
      name: {bn: "মোঃ সাদ্দাম হোসাইন", en: "Md Saddam Hossain"},
      role: {bn: "লিড প্রোডাক্ট ম্যানেজার", en: "Lead Product Manager"},
      photo: "assets/author.jpg",
      alt: {bn: "মোঃ সাদ্দাম হোসাইনের ছবি", en: "Photo of Md Saddam Hossain"},
      p: {bn: "আমি সাদি। ১২ বছরেরও বেশি সময় ধরে সফটওয়্যার নিয়ে কাজ করছি, এখন একটা সফটওয়্যার কোম্পানিতে AI-ভিত্তিক সমাধান বানাচ্ছি। আইসিটি মুখস্থ করার বিষয় নয়, করে দেখার বিষয়। তাই ষষ্ঠ থেকে দ্বাদশ শ্রেণির শিক্ষার্থী আর শিক্ষকদের জন্য এই সাইটটা বানিয়েছি, আর সবার জন্য ফ্রি রেখেছি।", en: "Hi, I'm Sadi. I have worked in software for more than 12 years, and I now build AI-based solutions at a software company. ICT is something you learn by doing, not by memorising, so I made this site for students and teachers from Class 6 to 12, and I keep it free."},
      contact: {bn: "সাইট নিয়ে কোনো মতামত বা পরামর্শ থাকলে {link}-এ একটা মেসেজ দিও।", en: "Have feedback or an idea for the site? Send me a message on {link}."},
      linkText: "LinkedIn",
      url: "https://www.linkedin.com/in/md-saddam-hossain-05091991/",
      newtab: {bn: "(নতুন ট্যাবে খুলবে)", en: "(opens in a new tab)"}
    },
    footer: {
      tagline: {bn: "বাংলা আর ইংরেজিতে একটা ফ্রি, ওপেন সোর্স আইসিটি অনুশীলনের সাইট।", en: "A free, open-source ICT practice site in Bangla and English."},
      osH: {bn: "ওপেন সোর্স", en: "Open source"},
      osP: {bn: "সাইটের সব কোড আর প্রতিটা অধ্যায় GitHub-এ খোলা আছে। চাইলে পড়ে দেখো, ভুল চোখে পড়লে জানাও, কিংবা নিজের ক্লাসে কাজে লাগাও।", en: "All the code and every chapter are on GitHub. Read them, point out a mistake, or use them in your own class."},
      repo: "https://github.com/saddam0509/hands-on-ict",
      repoName: "saddam0509/hands-on-ict",
      gh: {bn: "GitHub-এ দেখো", en: "View on GitHub"},
      linksH: {bn: "লিংক", en: "Links"},
      issue: {bn: "সমস্যা জানাও", en: "Report a problem"},
      books: {bn: "এনসিটিবির পাঠ্যবই", en: "NCTB textbooks"},
      booksUrl: "https://nctb.gov.bd/pages/static-pages/695b98afc4774958d7b7044c",
      license: {bn: "কোড: {mit}। অধ্যায়গুলো: {cc}।", en: "Code: {mit}. Lessons: {cc}."},
      madeBy: {bn: "বানিয়েছেন মোঃ সাদ্দাম হোসাইন", en: "Made by Md Saddam Hossain"}
    }
  },
  tracks: [
    {id: "gen", ic: "student", t: {bn: "সাধারণ", en: "General"}, d: {bn: "স্কুল ও কলেজ", en: "School and college"}},
    {id: "mad", ic: "book", t: {bn: "মাদ্রাসা", en: "Madrasah"}, d: {bn: "দাখিল ও আলিম", en: "Dakhil and Alim"},
      note: {bn: "দাখিলের ষষ্ঠ থেকে অষ্টম শ্রেণি আর আলিমের অধ্যায়গুলো সাধারণ শাখার বইয়ের সঙ্গে মিলিয়ে সাজানো। দাখিল নবম-দশমের বইয়ে দুটি অধ্যায় আলাদা, সেগুলো নতুন করে বানানো হয়েছে।", en: "Dakhil Classes 6 to 8 and Alim are arranged to match the general-track chapters. The Dakhil 9-10 book has two different chapters, and those were written fresh."}},
    {id: "tech", ic: "wrench", t: {bn: "কারিগরি", en: "Technical"}, d: {bn: "এসএসসি ভোকেশনাল", en: "SSC vocational"},
      note: {bn: "কারিগরি শাখায় নবম শ্রেণিতে **কম্পিউটার এপ্লিকেশন-১** আর দশমে **কম্পিউটার এপ্লিকেশন-২** পড়ানো হয়। বইয়ের অধ্যায়-তালিকা এখনো মিলিয়ে দেখা বাকি, তাই আপাতত বইয়ের বিষয়ের সঙ্গে মেলে এমন অধ্যায় দিয়ে সাজানো। ষষ্ঠ থেকে অষ্টম শ্রেণির জন্য সাধারণ শাখার অধ্যায়গুলো দেখো।", en: "The technical track studies **Computer Application-1** in Class 9 and **Computer Application-2** in Class 10. Their chapter lists haven't been matched yet, so for now these classes use chapters that fit the books' topics. For Classes 6 to 8, use the general-track chapters."}}
  ],
  classes: [
    {id: "6", short: {bn: "৬", en: "6"}, ic: "monitor", t: {bn: "ষষ্ঠ শ্রেণি", en: "Class 6"}, d: {bn: "আইসিটি কী, যন্ত্রপাতি, নিরাপদ ব্যবহার, আঁকাআঁকি ও লেখালেখি, ইন্টারনেট, প্রোগ্রামিং", en: "What ICT is, devices, safe use, drawing and writing, the internet, programming"},
      ch: [
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তি পরিচিতি", en: "Introducing ICT"},
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তির উপাদানসমূহ", en: "The parts of ICT"},
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তির নিরাপদ ব্যবহার", en: "Using ICT safely"},
        {bn: "আমার আঁকাআঁকি ও লেখালেখি", en: "My drawing and writing"},
        {bn: "ইন্টারনেট পরিচিতি", en: "Introducing the internet"},
        {bn: "প্রোগ্রামিংয়ের মাধ্যমে সমস্যা সমাধান", en: "Solving problems through programming"}]},
    {id: "7", short: {bn: "৭", en: "7"}, ic: "mouse", t: {bn: "সপ্তম শ্রেণি", en: "Class 7"}, d: {bn: "দৈনন্দিন জীবনে আইসিটি আর এআই, আইসিটির উপাদান, নিরাপদ ব্যবহার, বাংলায় লেখালেখি, শিক্ষায় ইন্টারনেট, অ্যালগরিদম ও সিউডোকোড", en: "ICT and AI in daily life, the parts of ICT, safe use, writing in Bangla, the internet for learning, algorithms and pseudocode"},
      ch: [
        {bn: "প্রাত্যহিক জীবনে তথ্য ও যোগাযোগ প্রযুক্তি", en: "ICT in everyday life"},
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তির উপাদানসমূহ", en: "The parts of ICT"},
        {bn: "নিরাপদ ও নৈতিক ব্যবহার", en: "Safe and ethical use"},
        {bn: "আমার লেখালেখি", en: "My writing"},
        {bn: "শিক্ষায় ইন্টারনেটের ব্যবহার", en: "The internet for learning"},
        {bn: "প্রোগ্রামিংয়ের মাধ্যমে সমস্যা সমাধান", en: "Solving problems through programming"}]},
    {id: "8", short: {bn: "৮", en: "8"}, ic: "net", t: {bn: "অষ্টম শ্রেণি", en: "Class 8"}, d: {bn: "আইসিটির গুরুত্ব আর এআই, নেটওয়ার্ক ও স্যাটেলাইট ইন্টারনেট, নিরাপদ ব্যবহার ও ই-বর্জ্য, স্প্রেডশিট, ইমেইল ও ইন্টারনেট, ফ্লোচার্ট আর প্রথম প্রোগ্রাম", en: "Why ICT matters and AI, networks and satellite internet, safe use and e-waste, spreadsheets, email and the internet, flowcharts and a first program"},
      ch: [
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তির গুরুত্ব", en: "Why ICT matters"},
        {bn: "কম্পিউটার নেটওয়ার্ক", en: "Computer networks"},
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তির নিরাপদ ও নৈতিক ব্যবহার", en: "Safe and ethical use of ICT"},
        {bn: "স্প্রেডশিটের ব্যবহার", en: "Using spreadsheets"},
        {bn: "শিক্ষা ও দৈনন্দিন জীবনে ইন্টারনেটের ব্যবহার", en: "The internet in study and daily life"},
        {bn: "প্রোগ্রামিংয়ের মাধ্যমে সমস্যা সমাধান", en: "Solving problems through programming"}]},
    {id: "910", short: {bn: "৯-১০", en: "9-10"}, ic: "shield", t: {bn: "নবম-দশম শ্রেণি", en: "Classes 9-10"}, d: {bn: "চতুর্থ শিল্পবিপ্লব, সাইবার নিরাপত্তা ও মিডিয়া লিটারেসি, ক্লাউড ও ওয়েব, প্রতিবেদন লেখা, ক্যানভা ও এআই ছবি, পাইথন আর ডেটাবেজ", en: "The fourth industrial revolution, cyber safety and media literacy, the cloud and the web, report writing, Canva and AI images, Python and databases"},
      ch: [
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তি ও আমাদের বাংলাদেশ", en: "ICT and our Bangladesh"},
        {bn: "কম্পিউটার রক্ষণাবেক্ষণ ও সাইবার নিরাপত্তা", en: "Computer care and cyber security"},
        {bn: "ইন্টারনেট ও ওয়েব পরিচিতি", en: "The internet and the web"},
        {bn: "আমার লেখালেখি ও হিসাব", en: "My writing and accounts"},
        {bn: "মাল্টিমিডিয়া ও গ্রাফিক্স", en: "Multimedia and graphics"},
        {bn: "প্রোগ্রামিংয়ের মাধ্যমে সমস্যার সমাধান", en: "Solving problems with programming"}]},
    {id: "1112", short: {bn: "১১-১২", en: "11-12"}, ic: "db", t: {bn: "একাদশ-দ্বাদশ শ্রেণি", en: "Classes 11-12"}, d: {bn: "নেটওয়ার্কিং, সংখ্যা পদ্ধতি ও লজিক গেট, HTML, C প্রোগ্রামিং, ডেটাবেজ", en: "Networking, number systems and logic gates, HTML, C programming, databases"},
      ch: [
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত", en: "ICT: the world and Bangladesh"},
        {bn: "কমিউনিকেশন সিস্টেমস ও নেটওয়ার্কিং", en: "Communication systems and networking"},
        {bn: "সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস", en: "Number systems and digital devices"},
        {bn: "ওয়েব ডিজাইন পরিচিতি এবং HTML", en: "Web design and HTML"},
        {bn: "প্রোগ্রামিং ভাষা", en: "Programming languages"},
        {bn: "ডেটাবেজ ম্যানেজমেন্ট সিস্টেম", en: "Database management systems"}]},
    {id: "d6", tr: "mad", col: "6", short: {bn: "৬", en: "6"}, ic: "monitor", t: {bn: "দাখিল ষষ্ঠ শ্রেণি", en: "Dakhil Class 6"}, d: {bn: "আইসিটি কী, যন্ত্রপাতি, নিরাপদ ব্যবহার, আঁকাআঁকি ও লেখালেখি, ইন্টারনেট, প্রোগ্রামিং", en: "What ICT is, devices, safe use, drawing and writing, the internet, programming"},
      ch: "6"},
    {id: "d7", tr: "mad", col: "7", short: {bn: "৭", en: "7"}, ic: "mouse", t: {bn: "দাখিল সপ্তম শ্রেণি", en: "Dakhil Class 7"}, d: {bn: "দৈনন্দিন জীবনে আইসিটি আর এআই, আইসিটির উপাদান, নিরাপদ ব্যবহার, বাংলায় লেখালেখি, শিক্ষায় ইন্টারনেট, অ্যালগরিদম ও সিউডোকোড", en: "ICT and AI in daily life, the parts of ICT, safe use, writing in Bangla, the internet for learning, algorithms and pseudocode"},
      ch: "7"},
    {id: "d8", tr: "mad", col: "8", short: {bn: "৮", en: "8"}, ic: "net", t: {bn: "দাখিল অষ্টম শ্রেণি", en: "Dakhil Class 8"}, d: {bn: "আইসিটির গুরুত্ব আর এআই, নেটওয়ার্ক ও স্যাটেলাইট ইন্টারনেট, নিরাপদ ব্যবহার ও ই-বর্জ্য, স্প্রেডশিট, ইমেইল ও ইন্টারনেট, ফ্লোচার্ট আর প্রথম প্রোগ্রাম", en: "Why ICT matters and AI, networks and satellite internet, safe use and e-waste, spreadsheets, email and the internet, flowcharts and a first program"},
      ch: "8"},
    {id: "d910", tr: "mad", col: "910", short: {bn: "৯-১০", en: "9-10"}, ic: "shield", t: {bn: "দাখিল নবম-দশম শ্রেণি", en: "Dakhil Classes 9-10"}, d: {bn: "আইসিটি ও বাংলাদেশ, নিরাপত্তা, শিক্ষায় ইন্টারনেট, অফিস সফটওয়্যার, মাল্টিমিডিয়া আর ডেটাবেজ", en: "ICT and Bangladesh, safety, the internet for learning, office tools, multimedia and databases"},
      ch: [
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তি এবং আমাদের বাংলাদেশ", en: "ICT and our Bangladesh", k: "910-1"},
        {bn: "কম্পিউটার ও কম্পিউটার ব্যবহারকারীর নিরাপত্তা", en: "Keeping computers and their users safe", k: "910-2"},
        {bn: "আমার শিক্ষায় ইন্টারনেট", en: "The internet in my learning"},
        {bn: "আমার লেখালেখি ও হিসাব", en: "My writing and accounts", k: "910-4"},
        {bn: "মাল্টিমিডিয়া ও গ্রাফিক্স", en: "Multimedia and graphics", k: "910-5"},
        {bn: "ডেটাবেজের ব্যবহার", en: "Using databases"}]},
    {id: "d1112", tr: "mad", col: "1112", short: {bn: "আলিম", en: "Alim"}, ic: "db", t: {bn: "আলিম (একাদশ-দ্বাদশ)", en: "Alim (Classes 11-12)"}, d: {bn: "নেটওয়ার্কিং, সংখ্যা পদ্ধতি ও লজিক গেট, HTML, C প্রোগ্রামিং, ডেটাবেজ", en: "Networking, number systems and logic gates, HTML, C programming, databases"},
      ch: "1112"},
    {id: "t9", tr: "tech", col: "910", short: {bn: "৯", en: "9"}, ic: "wrench", t: {bn: "নবম শ্রেণি (ভোকেশনাল)", en: "Class 9 (vocational)"}, book: {bn: "কম্পিউটার এপ্লিকেশন-১", en: "Computer Application-1"}, d: {bn: "যন্ত্রপাতি, রক্ষণাবেক্ষণ ও নিরাপত্তা, ওয়ার্ড প্রসেসর, স্প্রেডশিট, ইন্টারনেট", en: "Hardware, care and security, word processing, spreadsheets, the internet"},
      note: {bn: "“কম্পিউটার এপ্লিকেশন-১” বইয়ের বিষয়ের সঙ্গে মেলে এমন অধ্যায় দিয়ে সাজানো। বইয়ের অধ্যায়-তালিকা পেলে ক্রম মিলিয়ে নেওয়া হবে।", en: "Arranged from chapters that fit the topics of “Computer Application-1”. The order will be matched to the book's own chapter list once we have it."},
      ch: [
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তির উপাদানসমূহ", en: "The parts of ICT", k: "7-2"},
        {bn: "কম্পিউটার রক্ষণাবেক্ষণ ও সাইবার নিরাপত্তা", en: "Computer care and cyber security", k: "910-2"},
        {bn: "আমার লেখালেখি ও হিসাব", en: "My writing and accounts", k: "910-4"},
        {bn: "স্প্রেডশিটের ব্যবহার", en: "Using spreadsheets", k: "8-4"},
        {bn: "ইন্টারনেট ও ওয়েব পরিচিতি", en: "The internet and the web", k: "910-3"}]},
    {id: "t10", tr: "tech", col: "1112", short: {bn: "১০", en: "10"}, ic: "wrench", t: {bn: "দশম শ্রেণি (ভোকেশনাল)", en: "Class 10 (vocational)"}, book: {bn: "কম্পিউটার এপ্লিকেশন-২", en: "Computer Application-2"}, d: {bn: "মাল্টিমিডিয়া, নেটওয়ার্ক, ডেটাবেজ, শেখা ও ক্যারিয়ারে ইন্টারনেট, ফ্রিল্যান্সিং", en: "Multimedia, networks, databases, the internet for learning and careers, freelancing"},
      note: {bn: "“কম্পিউটার এপ্লিকেশন-২” বইয়ের বিষয়ের সঙ্গে মেলে এমন অধ্যায় দিয়ে সাজানো। বইয়ের অধ্যায়-তালিকা পেলে ক্রম মিলিয়ে নেওয়া হবে।", en: "Arranged from chapters that fit the topics of “Computer Application-2”. The order will be matched to the book's own chapter list once we have it."},
      ch: [
        {bn: "মাল্টিমিডিয়া ও গ্রাফিক্স", en: "Multimedia and graphics", k: "910-5"},
        {bn: "কম্পিউটার নেটওয়ার্ক", en: "Computer networks", k: "8-2"},
        {bn: "ডেটাবেজের ব্যবহার", en: "Using databases", k: "d910-6"},
        {bn: "আমার শিক্ষায় ইন্টারনেট", en: "The internet in my learning", k: "d910-3"},
        {bn: "তথ্য ও যোগাযোগ প্রযুক্তি ও আমাদের বাংলাদেশ", en: "ICT and our Bangladesh", k: "910-1"}]}
  ]
};

/* Classes that follow another class's chapters one to one ("ch" given as that class's id). */
(function (C) {
  C.classes.forEach(function (c) {
    if (typeof c.ch !== "string") return;
    var src = C.classes.filter(function (x) { return x.id === c.ch; })[0];
    c.ch = src.ch.map(function (t, i) { return {bn: t.bn, en: t.en, k: src.id + "-" + (i + 1)}; });
  });
})(window.ICT.course);
