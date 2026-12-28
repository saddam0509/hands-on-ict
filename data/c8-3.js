/* Class 8, Chapter 3: Safe and ethical use of ICT.
   2027 additions (e-waste, cyber security race) built from news reports of the book's plan. The news also mentions the new law on digital security; the law lesson stays general until the printed book names it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["8-3"] = {
    cls: "8", n: 3, mins: 100,
    title: b("তথ্য ও যোগাযোগ প্রযুক্তির নিরাপদ ও নৈতিক ব্যবহার", "Safe and ethical use of ICT"),
    blurb: b("নানা রকম ক্ষতিকর প্রোগ্রাম, হ্যাকিং, ফিশিং ইমেইল, স্প্যাম, ব্যাকআপ আর আপডেটের গুরুত্ব, দুই ধাপের যাচাই, ই-বর্জ্য, আর সাইবার জগতে আইন ও নৈতিকতা।", "Kinds of harmful program, hacking, phishing emails, spam, why backups and updates matter, two-step verification, e-waste, and law and ethics online."),
    outcomes: [
      b("ম্যালওয়্যারের ধরন চিনতে পারবে", "Recognise kinds of malware"),
      b("হ্যাকিং ও ফিশিং কী, ব্যাখ্যা করতে পারবে", "Explain hacking and phishing"),
      b("ফিশিং ইমেইলের লক্ষণ ধরতে পারবে", "Spot the signs of a phishing email"),
      b("ব্যাকআপ, আপডেট ও অ্যান্টিভাইরাসের গুরুত্ব বলতে পারবে", "Explain why backups, updates and antivirus matter"),
      b("সাইবার অপরাধ ও নৈতিক আচরণ সম্পর্কে সচেতন হবে", "Be aware of cybercrime and ethical behaviour"),
      b("ই-বর্জ্যের ক্ষতি আর নিরাপদে তা সামলানোর উপায় বলতে পারবে", "Explain the harm of e-waste and how to deal with it safely")
    ],
    summary: [
      b("ম্যালওয়্যার মানে ক্ষতিকর সফটওয়্যার: ভাইরাস, ওয়ার্ম, ট্রোজান, স্পাইওয়্যার, র‍্যানসমওয়্যার।", "Malware means harmful software: viruses, worms, Trojans, spyware and ransomware."),
      b("অনুমতি ছাড়া অন্যের কম্পিউটার বা অ্যাকাউন্টে ঢোকাকে হ্যাকিং বলে; এটা অপরাধ।", "Getting into someone's computer or account without permission is hacking, and it's a crime."),
      b("ফিশিং হলো বিশ্বস্ত প্রতিষ্ঠান সেজে ভুয়া ইমেইল বা বার্তায় পাসওয়ার্ড বা তথ্য হাতিয়ে নেওয়া।", "Phishing is tricking people out of passwords or details with fake emails or messages that pretend to be from someone trusted."),
      b("অচেনা লিংক বা ফাইলে চাপ না দেওয়া, অ্যান্টিভাইরাস আর আপডেট চালু রাখা, দুই ধাপের যাচাই ব্যবহার করা সুরক্ষার উপায়।", "Not opening unknown links or files, keeping antivirus and updates on, and using two-step verification all protect you."),
      b("জরুরি ফাইলের আরেকটা কপি আলাদা জায়গায় রাখাকে ব্যাকআপ বলে।", "Keeping another copy of important files somewhere else is called a backup."),
      b("বাংলাদেশে সাইবার অপরাধের জন্য আইন আছে। অন্যের তথ্য চুরি, হয়রানি বা গুজব ছড়ানো শাস্তিযোগ্য।", "Bangladesh has laws on cybercrime. Stealing others' data, harassment and spreading rumours can be punished."),
      b("নষ্ট ইলেকট্রনিক যন্ত্রই ই-বর্জ্য; এতে বিষাক্ত ধাতু থাকে। মেরামত, আবার ব্যবহার আর অনুমোদিত জায়গায় রিসাইকেল করাই নিরাপদ, আর দেওয়ার আগে নিজের তথ্য মুছে দিতে হয়।", "Dead electronic devices are e-waste and contain poisonous metals. Repair, reuse and recycling at an approved place are safe, and you must wipe your data before giving a device away.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: সব ফাইল তালাবদ্ধ।", "First question: every file locked.")},
        {m: 12, t: b("ম্যালওয়্যারের ধরন; বাছাই খেলা।", "Kinds of malware; the sorting game.")},
        {m: 12, t: b("ফিশিং ইমেইল পর্দায় দেখিয়ে লক্ষণ খুঁজতে বলুন।", "Show the phishing email and ask students to find the signs.")},
        {m: 10, t: b("সুরক্ষার উপায়; ব্যাকআপের ধাপ মেলানো।", "Ways to stay safe; the backup ordering game.")},
        {m: 13, t: b("পাসওয়ার্ড ল্যাব আর সাইবার আইন ও নৈতিকতা।", "The password lab, then cyber law and ethics.")},
        {m: 14, t: b("ই-বর্জ্য: বাড়িতে পুরোনো ফোন কয়টা আছে, হাত তুলতে বলুন। তারপর ঠিক কাজ ধরার খেলা আর সাইবার নিরাপত্তার রেস (দলে)।", "E-waste: ask for a show of hands on how many old phones are at home. Then the catch game and the cyber security race (in teams).")},
        {m: 31, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("কেউ যদি তোমার বন্ধুর অ্যাকাউন্ট খোলা পেয়ে মজা করে কিছু পোস্ট করে, সেটা কি ঠিক?", "If someone finds a friend's account logged in and posts something as a joke, is that OK?"),
        b("তোমার সবচেয়ে জরুরি ফাইল কোনগুলো? সেগুলোর ব্যাকআপ আছে কি?", "Which of your files matter most? Do you have backups?"),
        b("অ্যাপ আপডেট এলে মানুষ কেন অনেক সময় এড়িয়ে যায়?", "Why do people often skip app updates?")
      ],
      homework: b("বাসার কারও ফোন বা কম্পিউটারে (তাঁর অনুমতি নিয়ে) দেখো: স্ক্রিন লক আছে কি না, অ্যাপ আপডেট করা কি না, আর ছবির ব্যাকআপ আছে কি না। কী কী ঠিক করা দরকার, তার একটা তালিকা বানাও।", "With permission, check a family member's phone or computer: is there a screen lock, are the apps updated, and are photos backed up? Make a list of what needs fixing.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("সব ফাইল তালাবদ্ধ!", "Every file is locked!"),
        mock: {type: "popup", title: b("সতর্কবার্তা", "Warning"), warn: b("আপনার সব ফাইল তালাবদ্ধ করা হয়েছে!", "All your files have been locked!"),
          lines: [b("ফাইল ফেরত পেতে ৪৮ ঘণ্টার মধ্যে ২০,০০০ টাকা পাঠান। না হলে সব মুছে যাবে।", "Send Tk 20,000 within 48 hours to get your files back, or everything will be deleted.")],
          btns: [b("টাকা পাঠান", "Pay now")]},
        p: b("অনলাইনে একটা \"ফ্রি গেম\" নামানোর পর মারুফের কম্পিউটারে এই বার্তা এল। তার স্কুলের সব প্রকল্প আর ছবি খোলা যাচ্ছে না।", "After Maruf downloaded a \"free game\", this appeared on his computer. None of his school projects or photos will open."),
        q: b("এই ঘটনা থেকে কোন অভ্যাসটা সবচেয়ে বেশি রক্ষা করত?", "Which habit would have protected him most?"),
        opts: [
          {t: b("কম্পিউটারটা প্রতিদিন মুছে পরিষ্কার রাখা", "Wiping the computer clean every day"), s: 0,
            res: b("পর্দা পরিষ্কার রাখলে ভাইরাস ঠেকে না।", "A clean screen doesn't stop malware.")},
          {t: b("অচেনা সাইট থেকে কিছু না নামানো, আর জরুরি ফাইলের ব্যাকআপ রাখা", "Not downloading from unknown sites, and keeping backups of important files"), s: 2,
            res: b("ঠিক। এটা র‍্যানসমওয়্যার, একধরনের ক্ষতিকর প্রোগ্রাম যা ফাইল আটকে টাকা চায়। টাকা দিলেও ফাইল ফেরত আসার নিশ্চয়তা নেই। ব্যাকআপ থাকলে মারুফ ফাইল ফিরে পেত। আজ এমন বিপদ আর তা থেকে বাঁচার উপায় শিখবে।", "Right. This is ransomware, a harmful program that locks files and demands money. Paying doesn't guarantee the files come back. With a backup, Maruf would have his files. Today you'll learn about dangers like this and how to stay safe.")},
          {t: b("বেশি দামি কম্পিউটার কেনা", "Buying a more expensive computer"), s: 0,
            res: b("দামি কম্পিউটারেও ম্যালওয়্যার ঢুকতে পারে।", "Malware can infect expensive computers too.")}
        ]},

      {id: "malware", type: "lesson", tag: b("ম্যালওয়্যার", "Malware"),
        h: b("ক্ষতিকর প্রোগ্রামের পরিবার", "A family of harmful programs"),
        terms: [
          [b("ভাইরাস", "Virus"), b("অন্য ফাইলের সাথে লেগে থাকে; ফাইল খুললে ছড়ায় আর ক্ষতি করে।", "Attaches to other files; spreads and does damage when they're opened.")],
          [b("ওয়ার্ম", "Worm"), b("নিজে থেকেই নেটওয়ার্কে এক কম্পিউটার থেকে আরেকটায় ছড়ায়।", "Spreads by itself across a network from computer to computer.")],
          [b("ট্রোজান", "Trojan"), b("ভালো প্রোগ্রাম সেজে ঢোকে, ভেতরে ক্ষতিকর কাজ করে। পুরোনো গল্পের কাঠের ঘোড়ার মতো।", "Pretends to be a useful program and does harm inside, like the wooden horse in the old story.")],
          [b("স্পাইওয়্যার", "Spyware"), b("লুকিয়ে তুমি কী টাইপ করো বা কী দেখো, তা চুরি করে পাঠায়।", "Secretly records what you type or view and sends it off.")],
          [b("র‍্যানসমওয়্যার", "Ransomware"), b("ফাইল আটকে দিয়ে ফেরত দেওয়ার জন্য টাকা চায়।", "Locks your files and demands money to unlock them.")]
        ],
        box: {t: b("ছড়ানোর সাধারণ পথ: অচেনা ইমেইলের ফাইল, নকল সফটওয়্যার, অচেনা পেনড্রাইভ, আর \"ফ্রি\" বলে লোভ দেখানো ডাউনলোড।", "Common routes in: attachments in unknown emails, pirated software, unknown pen drives, and \"free\" downloads that tempt you.")}},

      {id: "mwSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোনটা কোন ম্যালওয়্যার?", "Which malware is it?"),
        buckets: [b("ট্রোজান", "Trojan"), b("স্পাইওয়্যার", "Spyware"), b("র‍্যানসমওয়্যার", "Ransomware"), b("ওয়ার্ম", "Worm")],
        items: [
          {t: b("\"ফ্রি ক্যালকুলেটর\" অ্যাপ, ভেতরে ক্ষতিকর কোড", "A \"free calculator\" app with harmful code inside"), b: 0},
          {t: b("লুকিয়ে টাইপ করা পাসওয়ার্ড চুরি", "Secretly stealing typed passwords"), b: 1},
          {t: b("ছবি আটকে দিয়ে টাকা দাবি", "Locking photos and demanding money"), b: 2},
          {t: b("অফিসের নেটওয়ার্কে নিজে নিজে সব কম্পিউটারে ছড়িয়ে পড়া", "Spreading by itself to every computer on the office network"), b: 3},
          {t: b("কোন ওয়েবসাইটে যাও, তা গোপনে পাঠানো", "Secretly reporting which websites you visit"), b: 1},
          {t: b("গেমের মোড সেজে আসা ক্ষতিকর ফাইল", "A harmful file disguised as a game mod"), b: 0}
        ]},

      {id: "phish", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("ফিশিং ইমেইল", "A phishing email"),
        mock: {type: "popup", title: b("ইমেইল · প্রেরক: support@schoo1-result.com", "Email · From: support@schoo1-result.com"), warn: b("জরুরি: আপনার ফলাফল আটকে আছে!", "Urgent: your result is on hold!"),
          lines: [b("প্রিয় শিক্ষার্থী, আজ রাত ১২টার মধ্যে নিচের লিংকে গিয়ে আপনার ইমেইলের পাসওয়ার্ড দিয়ে যাচাই না করলে আপনার পরীক্ষার ফল বাতিল হবে।", "Dear student, if you don't verify by entering your email password at the link below before midnight tonight, your exam result will be cancelled.")],
          btns: [b("এখনই যাচাই করুন", "Verify now")]},
        q: b("এই ইমেইলের কোন দিকগুলো সন্দেহজনক?", "What's suspicious about this email?"),
        opts: [
          {t: b("কিছুই না, ফলের ব্যাপার, তাড়াতাড়ি যাচাই করা দরকার", "Nothing; it's about results, so verify quickly"), s: 0,
            res: b("ঠিক এই তাড়াহুড়ো করানোটাই ফাঁদ। ফল দেখতে কখনো ইমেইলের পাসওয়ার্ড লাগে না।", "Rushing you is exactly the trap. You never need your email password to see a result.")},
          {t: b("শুধু ভাষাটা একটু অদ্ভুত", "Only the wording is a little odd"), s: 1,
            res: b("ভাষা ছাড়াও আরও বড় লক্ষণ আছে: ঠিকানা, ভয় দেখানো আর পাসওয়ার্ড চাওয়া।", "There are bigger signs than wording: the address, the threat and the request for a password.")},
          {t: b("প্রেরকের ঠিকানায় l-এর জায়গায় 1, ভয় দেখিয়ে তাড়া দেওয়া, আর পাসওয়ার্ড চাওয়া", "The sender's address has 1 instead of l, it rushes you with a threat, and it asks for a password"), s: 2,
            res: b("ঠিক। এটা ফিশিং। আসল প্রতিষ্ঠান কখনো ইমেইলে পাসওয়ার্ড চায় না। সন্দেহ হলে লিংকে চাপ না দিয়ে নিজে অফিশিয়াল ওয়েবসাইটের ঠিকানা লিখে দেখো, আর শিক্ষককে জানাও।", "Right. This is phishing. Real organisations never ask for your password by email. If in doubt, don't click; type the official website address yourself, and tell a teacher.")}
        ]},

      {id: "protect", type: "lesson", tag: b("সুরক্ষা", "Protection"),
        h: b("নিজেকে রক্ষার উপায়", "How to protect yourself"),
        terms: [
          [b("অ্যান্টিভাইরাস", "Antivirus"), b("ম্যালওয়্যার খুঁজে আটকায়। চালু আর হালনাগাদ রাখতে হয়।", "Finds and blocks malware. Keep it on and up to date.")],
          [b("আপডেট", "Updates"), b("সফটওয়্যারের নিরাপত্তার ফাঁক বন্ধ করে। আপডেট এলে দেরি কোরো না।", "Close security holes in software. Don't put them off.")],
          [b("দুই ধাপের যাচাই", "Two-step verification"), b("পাসওয়ার্ডের পর ফোনে আসা কোডও লাগে। কেউ পাসওয়ার্ড জানলেও ঢুকতে পারে না।", "A code sent to your phone is needed after the password, so knowing the password alone isn't enough to get in.")],
          [b("ফায়ারওয়াল", "Firewall"), b("নেটওয়ার্কের দরজার পাহারাদার; সন্দেহজনক সংযোগ আটকায়।", "A guard at the network's door; blocks suspicious connections.")],
          [b("স্প্যাম", "Spam"), b("অনাকাঙ্ক্ষিত গণ-ইমেইল বা বার্তা। খুলো না, উত্তরও দিয়ো না, স্প্যাম হিসেবে চিহ্নিত করো।", "Unwanted mass email or messages. Don't open or reply; mark them as spam.")]
        ]},

      {id: "backup", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("প্রকল্পের ব্যাকআপ", "Backing up a project"),
        p: b("লিমা বিজ্ঞান মেলার প্রকল্প কম্পিউটারে বানাচ্ছে। ফাইল যেন কখনো না হারায়, তার জন্য কী করবে? ক্রম সাজাও।", "Lima is making her science fair project on the computer. Put in order what she does so the file is never lost."),
        steps: [
          b("কাজ চলাকালীন বারবার সেভ করা", "Save often while working"),
          b("দিনের কাজ শেষে ফাইলের নাম ঠিক রেখে আরেকটা কপি পেনড্রাইভে রাখা", "At the end of each day, copy the file to a pen drive"),
          b("সপ্তাহে একবার ক্লাউড স্টোরেজেও একটা কপি রাখা", "Once a week, also keep a copy in cloud storage"),
          b("মাঝে মাঝে কপিটা খুলে দেখা ঠিকঠাক খুলছে কি না", "Now and then, open the copy to check it works")],
        after: b("একই কম্পিউটারের আরেক ফোল্ডারে রাখা আসল ব্যাকআপ নয়। কম্পিউটার নষ্ট হলে দুটোই হারায়। আলাদা জায়গায় রাখতে হয়।", "A copy in another folder on the same computer isn't a real backup; if the computer fails, both are lost. Keep it somewhere separate.")},

      {id: "pwlab", type: "lab", lab: "password", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("শক্ত পাসওয়ার্ড বানাও", "Build a strong password"),
        tnote: b("শিক্ষার্থীদের আসল পাসওয়ার্ড লিখতে নিষেধ করুন। দুই ধাপের যাচাইয়ের সাথে শক্ত পাসওয়ার্ড কেন দরকার, তা মিলিয়ে বলুন।", "Tell students not to type real passwords. Link strong passwords with why two-step verification helps too.")},

      {id: "law", type: "lesson", tag: b("আইন ও নৈতিকতা", "Law and ethics"),
        h: b("অনলাইনেও আইন আছে", "The law applies online too"),
        p: b("অনলাইনে যা অন্যায়, বাস্তবেও তা অন্যায়। বাংলাদেশে সাইবার অপরাধের জন্য আইন আছে, আর পুলিশের সাইবার অপরাধ দমনের আলাদা বিভাগও আছে।", "What's wrong offline is wrong online too. Bangladesh has laws on cybercrime, and the police have a dedicated unit for it."),
        terms: [
          [b("সাইবার অপরাধ", "Cybercrime"), b("হ্যাকিং, অন্যের অ্যাকাউন্টে ঢোকা, তথ্য চুরি, অনলাইনে হয়রানি, প্রতারণা, ইচ্ছে করে গুজব ছড়ানো।", "Hacking, getting into others' accounts, stealing data, online harassment, fraud, deliberately spreading rumours.")],
          [b("নৈতিক আচরণ", "Ethical behaviour"), b("অন্যের গোপনীয়তা রক্ষা, অনুমতি ছাড়া কারও তথ্য বা ছবি না ছড়ানো, ভদ্র ভাষা, সত্য তথ্য শেয়ার।", "Respect others' privacy, never spread someone's details or photos without permission, use polite language, share only true information.")],
          [b("হোয়াইট হ্যাট", "White hat"), b("অনুমতি নিয়ে প্রতিষ্ঠানের নিরাপত্তার দুর্বলতা খুঁজে ঠিক করতে সাহায্য করেন। এটা একটা সম্মানজনক পেশা।", "Finds security weaknesses with permission and helps fix them. This is a respected career.")]
        ],
        box: {t: b("কেউ অনলাইনে হয়রানি করলে উত্তর না দিয়ে স্ক্রিনশট রাখো, ব্লক করো, আর মা-বাবা বা শিক্ষককে জানাও।", "If someone harasses you online, don't reply: keep screenshots, block them, and tell a parent or teacher.")}},

      {id: "ewaste", type: "lesson", tag: b("ই-বর্জ্য", "E-waste"),
        h: b("পুরোনো ফোনটা কোথায় যাবে?", "Where should the old phone go?"),
        p: b("নষ্ট বা পুরোনো ফোন, চার্জার, ব্যাটারি, কম্পিউটার, টিভি, বাল্ব: এসবকে বলে **ই-বর্জ্য** (ইলেকট্রনিক বর্জ্য)। এগুলোর ভেতরে সিসা, পারদ, ক্যাডমিয়ামের মতো বিষাক্ত ধাতু থাকে। ময়লার সাথে ফেললে বা পোড়ালে সেই বিষ মাটি, পানি আর বাতাসে মেশে, আর মানুষের শরীরের ক্ষতি করে।",
          "Broken or old phones, chargers, batteries, computers, TVs and bulbs are called **e-waste** (electronic waste). Inside them are poisonous metals like lead, mercury and cadmium. Thrown out with rubbish or burned, the poison gets into soil, water and air, and harms people's health."),
        pts: [
          b("**মেরামত:** ছোটখাটো সমস্যা হলে আগে সারিয়ে নাও।", "**Repair:** fix small problems first."),
          b("**আবার ব্যবহার:** চলছে এমন পুরোনো যন্ত্র কাউকে দিয়ে দাও।", "**Reuse:** give working old devices to someone who needs them."),
          b("**রিসাইকেল:** একেবারে নষ্ট হলে ই-বর্জ্য সংগ্রহকারী বা অনুমোদিত রিসাইক্লিং প্রতিষ্ঠানে দাও।", "**Recycle:** when it's completely dead, hand it to an e-waste collector or an approved recycler."),
          b("**তথ্য মুছে দাও:** দেওয়ার আগে ফোন বা কম্পিউটারের নিজের ছবি আর তথ্য মুছে দাও।", "**Wipe it:** before you give a phone or computer away, erase your photos and data.")
        ],
        box: {t: b("ফুলে ওঠা ব্যাটারি খুব বিপজ্জনক। সেটা চার্জে দেবে না, ছিদ্র করবে না, আগুনের কাছে রাখবে না; বড়দের জানাও।", "A swollen battery is very dangerous. Don't charge it, pierce it or keep it near fire; tell an adult.")}},

      {id: "ewasteCatch", type: "game", game: "catch", need: 5, tag: b("খেলা", "Game"),
        h: b("ই-বর্জ্যের ঠিক কাজ ধরো!", "Catch the right e-waste moves!"),
        how: b("ওপর থেকে নানা কাজ পড়ছে। পরিবেশ আর মানুষের জন্য নিরাপদ কাজগুলোতেই শুধু চাপ দাও। ৫টা ধরলেই জয়!", "Actions are falling from the top. Tap only the ones that are safe for people and the environment. Catch 5 to win!"),
        target: b("নিরাপদ কাজ", "Safe moves"),
        items: [
          {t: b("নষ্ট চার্জার মেরামত করানো", "Getting a broken charger repaired"), ok: true},
          {t: b("পুরোনো ফোন ছোট ভাইকে দেওয়া", "Giving an old phone to a younger brother"), ok: true},
          {t: b("ব্যাটারি রিসাইক্লিং কেন্দ্রে দেওয়া", "Taking batteries to a recycling point"), ok: true},
          {t: b("বিক্রির আগে ফোনের তথ্য মুছে দেওয়া", "Wiping a phone before selling it"), ok: true},
          {t: b("নষ্ট কম্পিউটার অনুমোদিত সংগ্রহকারীকে দেওয়া", "Giving a dead computer to an approved collector"), ok: true},
          {t: b("পুরোনো ফোন পুকুরে ফেলা", "Throwing an old phone in a pond"), ok: false},
          {t: b("তার পুড়িয়ে তামা বের করা", "Burning cables to get the copper"), ok: false},
          {t: b("ফুলে ওঠা ব্যাটারি চার্জে দেওয়া", "Charging a swollen battery"), ok: false},
          {t: b("নষ্ট বাল্ব রান্নাঘরের ময়লায় ফেলা", "Putting a dead bulb in the kitchen bin"), ok: false},
          {t: b("তথ্য না মুছেই ফোন বেচে দেওয়া", "Selling a phone without wiping it"), ok: false}
        ],
        tnote: b("ক্লাসে একটা \"ই-বর্জ্য বাক্স\" রাখার প্রস্তাব দিন। শিক্ষার্থীরা কী কী জমা দিতে পারে আর কোথায় পাঠানো হবে, দলে ঠিক করুক।", "Suggest keeping an \"e-waste box\" in class. Let groups decide what can go in it and where it will be sent.")},

      {id: "secRace", type: "game", game: "race", secs: 12, tag: b("খেলা", "Game"),
        h: b("সাইবার নিরাপত্তার রেস: ঠিক না ভুল?", "Cyber security race: true or false?"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে।", "Read each statement and say quickly whether it's true or false. You have three hearts."),
        qs: [
          {t: b("দুই ধাপের যাচাই চালু থাকলে শুধু পাসওয়ার্ড জেনেই কেউ ঢুকতে পারে না।", "With two-step verification on, knowing the password alone isn't enough to get in."), a: true},
          {t: b("সব অ্যাকাউন্টে একই পাসওয়ার্ড রাখাই নিরাপদ।", "Using the same password everywhere is safest."), a: false, why: b("একটা ফাঁস হলে সবগুলো বিপদে পড়ে।", "If one leaks, they're all at risk.")},
          {t: b("ব্যাংক কখনো ফোনে ওটিপি (OTP) চায় না।", "Banks never ask for your OTP on the phone."), a: true},
          {t: b("সফটওয়্যার আপডেট দিলে নিরাপত্তার ফাঁক বন্ধ হয়।", "Software updates close security holes."), a: true},
          {t: b("অচেনা লিংকে চাপ দিয়ে দেখা নিরাপদ।", "Clicking an unknown link to see what it is is safe."), a: false, why: b("লিংকটা ফিশিং বা ম্যালওয়্যার হতে পারে।", "It could be phishing or malware.")},
          {t: b("পাবলিক ওয়াই-ফাইতে ব্যাংকের লেনদেন করা ঝুঁকিপূর্ণ।", "Doing bank transactions on public Wi-Fi is risky."), a: true},
          {t: b("অন্যের অ্যাকাউন্টে ঢোকা মজা হলে অপরাধ না।", "Getting into someone's account is no crime if it's for fun."), a: false, why: b("অনুমতি ছাড়া ঢোকা আইনত অপরাধ।", "Entering without permission is a crime.")},
          {t: b("ফোনে স্ক্রিন লক রাখা ভালো অভ্যাস।", "Keeping a screen lock on your phone is a good habit."), a: true}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("ই-বর্জ্যে থাকা কোন ধাতু মানুষের জন্য ক্ষতিকর?", "Which metal found in e-waste is harmful to people?"),
            o: [b("সিসা", "Lead"), b("লোহা", "Iron"), b("সোনা", "Gold"), b("অ্যালুমিনিয়াম", "Aluminium")], a: 0,
            why: b("সিসা, পারদ আর ক্যাডমিয়াম বিষাক্ত।", "Lead, mercury and cadmium are poisonous.")},
          {q: b("পুরোনো ফোন বিক্রির আগে সবচেয়ে জরুরি কাজ কোনটি?", "What's the most important thing to do before selling an old phone?"),
            o: [b("নতুন কভার লাগানো", "Fit a new case"), b("নিজের তথ্য মুছে দেওয়া", "Erase your own data"), b("ব্যাটারি খুলে ফেলা", "Remove the battery"), b("রিংটোন বদলানো", "Change the ringtone")], a: 1,
            why: b("না মুছলে তোমার ছবি আর তথ্য অন্যের হাতে যাবে।", "Otherwise your photos and data go to someone else.")},
          {q: b("ফাইল আটকে টাকা দাবি করে কোন ম্যালওয়্যার?", "Which malware locks files and demands money?"),
            o: [b("স্পাইওয়্যার", "Spyware"), b("ওয়ার্ম", "Worm"), b("র‍্যানসমওয়্যার", "Ransomware"), b("ফায়ারওয়াল", "Firewall")], a: 2,
            why: b("র‍্যানসম মানে মুক্তিপণ।", "Ransom is money demanded for release.")},
          {q: b("ভালো প্রোগ্রাম সেজে ঢোকা ম্যালওয়্যার কোনটি?", "Which malware pretends to be a useful program?"),
            o: [b("ট্রোজান", "Trojan"), b("ওয়ার্ম", "Worm"), b("স্প্যাম", "Spam"), b("অ্যান্টিভাইরাস", "Antivirus")], a: 0,
            why: b("কাঠের ঘোড়ার গল্প থেকে নাম।", "Named after the wooden horse story.")},
          {q: b("বিশ্বস্ত প্রতিষ্ঠান সেজে ভুয়া ইমেইলে পাসওয়ার্ড চাওয়াকে কী বলে?", "What is asking for passwords in fake emails that pretend to be trusted called?"),
            o: [b("ব্যাকআপ", "Backup"), b("ফিশিং", "Phishing"), b("আপডেট", "Update"), b("ফায়ারওয়াল", "Firewall")], a: 1,
            why: b("মাছ ধরার মতো টোপ ফেলে।", "It dangles bait, like fishing.")},
          {q: b("জরুরি ফাইলের আরেকটা কপি আলাদা জায়গায় রাখাকে কী বলে?", "What is keeping another copy of important files elsewhere called?"),
            o: [b("হ্যাকিং", "Hacking"), b("স্প্যাম", "Spam"), b("ট্রোজান", "Trojan"), b("ব্যাকআপ", "Backup")], a: 3,
            why: b("কম্পিউটার নষ্ট হলেও তথ্য থাকে।", "Data survives even if the computer fails.")},
          {q: b("পাসওয়ার্ডের পর ফোনে আসা কোডও চাওয়াকে কী বলে?", "What is asking for a phone code after the password called?"),
            o: [b("দুই ধাপের যাচাই", "Two-step verification"), b("স্প্যাম", "Spam"), b("পাইরেসি", "Piracy"), b("ওয়ার্ম", "Worm")], a: 0,
            why: b("পাসওয়ার্ড জানলেও কোড ছাড়া ঢোকা যায় না।", "Knowing the password isn't enough without the code.")},
          {q: b("ম্যালওয়্যার থেকে বাঁচার উপায়—", "Ways to stay safe from malware:"),
            st: [b("অ্যান্টিভাইরাস হালনাগাদ রাখা", "keeping antivirus up to date"), b("অচেনা ফাইল না খোলা", "not opening unknown files"), b("নকল সফটওয়্যার ব্যবহার করা", "using pirated software")],
            o: I2, a: 0, why: b("নকল সফটওয়্যারে ম্যালওয়্যার থাকে, তাই iii ঠিক নয়।", "Pirated software often carries malware, so iii is wrong.")},
          {q: b("নেটওয়ার্কে নিজে থেকেই ছড়ায় কোন ম্যালওয়্যার?", "Which malware spreads by itself across a network?"),
            o: [b("ট্রোজান", "Trojan"), b("স্পাইওয়্যার", "Spyware"), b("ওয়ার্ম", "Worm"), b("র‍্যানসমওয়্যার", "Ransomware")], a: 2,
            why: b("কারও সাহায্য ছাড়াই ছড়ায়।", "It spreads without anyone's help.")},
          {q: b("অনলাইনে হয়রানির শিকার হলে প্রথমে কী করবে?", "If someone harasses you online, what should you do?"),
            o: [b("পাল্টা গালি দেওয়া", "Insult them back"), b("সবাইকে শেয়ার করা", "Share it with everyone"), b("কাউকে না বলা", "Tell no one"), b("স্ক্রিনশট রেখে ব্লক করে বড়দের জানানো", "Keep screenshots, block them and tell an adult")], a: 3,
            why: b("প্রমাণ রাখো, সাহায্য চাও।", "Keep evidence and get help.")}
        ]},

      {id: "cq", type: "cq", h: b("ইশরাতের অ্যাকাউন্ট", "Ishrat's account"),
        stem: [b("ইশরাত সব অ্যাকাউন্টে একই পাসওয়ার্ড \"ishrat123\" ব্যবহার করে। একদিন সে \"ফ্রি মুভি\" সাইট থেকে একটা প্লেয়ার নামাল। কয়েক দিন পর দেখল তার সামাজিক মাধ্যমের অ্যাকাউন্ট থেকে বন্ধুদের কাছে অদ্ভুত লিংক যাচ্ছে, যা সে পাঠায়নি। তার কম্পিউটারে কোনো অ্যান্টিভাইরাস ছিল না, আর অনেক দিন আপডেটও করা হয়নি। তার ভাই বলল, \"এখনই পাসওয়ার্ড বদলাও আর দুই ধাপের যাচাই চালু করো।\"", "Ishrat uses the same password, \"ishrat123\", on every account. One day she downloaded a player from a \"free movies\" site. A few days later, strange links she never sent were going from her social media account to her friends. Her computer had no antivirus and hadn't been updated in months. Her brother said, \"Change your passwords now and turn on two-step verification.\"")],
        parts: [
          {lv: "k", m: 1, q: b("ম্যালওয়্যার কী?", "What is malware?"),
            ans: b("কম্পিউটার বা তথ্যের ক্ষতি করার উদ্দেশ্যে তৈরি সফটওয়্যারকে ম্যালওয়্যার বলে, যেমন ভাইরাস, ওয়ার্ম আর ট্রোজান।", "Malware is software made to harm computers or data, such as viruses, worms and Trojans.")},
          {lv: "u", m: 2, q: b("সব অ্যাকাউন্টে একই পাসওয়ার্ড ব্যবহার করা ঝুঁকিপূর্ণ কেন?", "Why is using the same password everywhere risky?"),
            ans: b("একই পাসওয়ার্ড সব জায়গায় থাকলে কোনো একটা অ্যাকাউন্টের পাসওয়ার্ড ফাঁস হলেই অপরাধী বাকি সব অ্যাকাউন্টে ঢুকে যেতে পারে। তার ওপর \"ishrat123\"-এর মতো নাম আর সংখ্যার পাসওয়ার্ড সহজে অনুমান করা যায়।", "With one password everywhere, a single leak lets a criminal into every account. And a password like \"ishrat123\", made of a name and numbers, is easy to guess."),
            pts: [b("একটা ফাঁসে সব অ্যাকাউন্ট", "One leak opens all"), b("সহজে অনুমানযোগ্য", "Easy to guess")]},
          {lv: "a", m: 3, q: b("ইশরাতের অ্যাকাউন্ট থেকে অদ্ভুত লিংক যাওয়ার সম্ভাব্য কারণ ব্যাখ্যা করো।", "Explain the likely reasons strange links were sent from Ishrat's account."),
            ans: b("\"ফ্রি মুভি\" সাইট থেকে নামানো প্লেয়ারটি সম্ভবত ট্রোজান বা স্পাইওয়্যার ছিল, যা ভালো প্রোগ্রাম সেজে ঢুকে লুকিয়ে তার পাসওয়ার্ড চুরি করেছে। অ্যান্টিভাইরাস না থাকায় এটা ধরা পড়েনি, আর আপডেট না করায় নিরাপত্তার ফাঁকও খোলা ছিল। চুরি করা পাসওয়ার্ড দিয়ে অপরাধী তার অ্যাকাউন্টে ঢুকে বন্ধুদের কাছে ক্ষতিকর লিংক পাঠাচ্ছে, যাতে তারাও ফাঁদে পড়ে।", "The player from the \"free movies\" site was probably a Trojan or spyware, which got in disguised as a useful program and secretly stole her password. With no antivirus it went undetected, and without updates security holes were open. Using the stolen password, the criminal is sending harmful links to her friends so they fall into the trap too."),
            pts: [b("ট্রোজান বা স্পাইওয়্যার", "Trojan or spyware"), b("অ্যান্টিভাইরাস ও আপডেটের অভাব", "No antivirus or updates"), b("চুরি করা পাসওয়ার্ডে লিংক পাঠানো", "Links sent with the stolen password")]},
          {lv: "h", m: 4, q: b("ভাইয়ের পরামর্শ কতটা কার্যকর? ইশরাতের আর কী কী করা উচিত, মত দাও।", "How effective is her brother's advice? What else should Ishrat do?"),
            ans: [b("ভাইয়ের পরামর্শ খুবই কার্যকর। নতুন শক্ত আর প্রতিটা অ্যাকাউন্টে আলাদা পাসওয়ার্ড দিলে অপরাধীর হাতে থাকা পুরোনো পাসওয়ার্ড অকেজো হয়ে যাবে। দুই ধাপের যাচাই চালু থাকলে পরে কেউ পাসওয়ার্ড জেনে ফেললেও ফোনের কোড ছাড়া ঢুকতে পারবে না।", "The advice is very effective. New, strong passwords, different for each account, make the stolen one useless. With two-step verification, even someone who learns the password later can't get in without the phone code."),
              b("তবে শুধু এটুকুতে কাজ শেষ নয়। কম্পিউটারে ম্যালওয়্যার রয়ে গেলে নতুন পাসওয়ার্ডও চুরি হতে পারে। তাই আগে নামানো প্লেয়ারটা মুছে ফেলা, অ্যান্টিভাইরাস বসিয়ে পুরো কম্পিউটার পরীক্ষা করা, আর সিস্টেম আপডেট করা দরকার। বন্ধুদের জানিয়ে দেওয়া উচিত যেন ওই লিংকে চাপ না দেয়। ভবিষ্যতে অচেনা সাইট থেকে কিছু না নামানো আর জরুরি ফাইলের ব্যাকআপ রাখার অভ্যাস করতে হবে।", "But that alone isn't enough. If malware stays on the computer, the new password could be stolen too. So she should delete the player, install antivirus and scan the whole computer, and update the system. She should warn friends not to click the links. In future, she should avoid downloading from unknown sites and keep backups of important files.")],
            pts: [b("আলাদা শক্ত পাসওয়ার্ডের প্রভাব", "Effect of separate strong passwords"), b("দুই ধাপের যাচাইয়ের সুবিধা", "Benefit of two-step verification"), b("ম্যালওয়্যার সরানো ও আপডেট", "Removing malware and updating"), b("বন্ধুদের সতর্ক করা ও ভবিষ্যৎ অভ্যাস", "Warning friends and future habits")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
