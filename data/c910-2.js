/* Class 9-10, Chapter 2: Computer care and cyber security.
   2027 additions (phishing and hacking, online gambling, media literacy and deepfakes, cyber law) built from news reports of the book's plan; the law is kept general until the book names it. Check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["910-2"] = {
    cls: "910", n: 2, mins: 112,
    title: b("কম্পিউটার রক্ষণাবেক্ষণ ও সাইবার নিরাপত্তা", "Computer care and cyber security"),
    blurb: b("ভুয়া ভাইরাস সতর্কতা, প্রতারণার এসএমএস, পাসওয়ার্ড ল্যাব, সমস্যা খোঁজার খেলা আর পাইরেসির আসল দাম।", "Fake virus alerts, scam texts, a password lab, a troubleshooting game and the real cost of piracy."),
    outcomes: [
      b("কম্পিউটার ভালো রাখতে হার্ডওয়্যার আর সফটওয়্যারের যত্ন কেন দরকার, ব্যাখ্যা করতে পারবে", "Explain why hardware and software care keep a computer healthy"),
      b("সফটওয়্যার আনইনস্টল আর ডিলিটের পার্থক্য দেখাতে পারবে", "Show the difference between uninstalling and deleting software"),
      b("সাধারণ সমস্যা ধাপে ধাপে খুঁজে সমাধান (ট্রাবলশুটিং) করতে পারবে", "Troubleshoot common problems step by step"),
      b("সাইবার ঝুঁকি চিনতে এবং আক্রান্ত হলে কী করতে হয় বলতে পারবে", "Recognise cyber risks and say what to do if attacked"),
      b("ইন্টারনেট আর গেমের অতিরিক্ত ব্যবহারের ক্ষতি চিনতে পারবে", "Recognise the harm of overusing the internet and games"),
      b("সফটওয়্যার পাইরেসি আর কপিরাইটের গুরুত্ব ব্যাখ্যা করতে পারবে", "Explain software piracy and why copyright matters"),
      b("তথ্যের অবাধ প্রবাহের পাশাপাশি নিরাপত্তা কেন দরকার, যুক্তি দিতে পারবে", "Argue why information needs security as well as free flow"),
      b("ফিশিং মেসেজের লক্ষণ চিনে নিজেকে রক্ষা করতে পারবে", "Recognise the signs of a phishing message and protect yourself"),
      b("অনলাইন জুয়ার ঝুঁকি ব্যাখ্যা করতে পারবে", "Explain the risks of online gambling"),
      b("খবর, ছবি বা ভিডিও শেয়ারের আগে যাচাই করতে পারবে", "Check a story, photo or video before sharing it")
    ],
    summary: [
      b("হার্ডওয়্যারের যত্ন মানে ধুলো, পানি, তাপ আর বিদ্যুতের ওঠানামা থেকে বাঁচানো। সফটওয়্যারের যত্ন মানে আপডেট, অ্যান্টিভাইরাস আর অপ্রয়োজনীয় প্রোগ্রাম সরানো।", "Hardware care means protecting against dust, water, heat and power swings. Software care means updates, antivirus and removing what you don't use."),
      b("ডিলিট শুধু ফাইল মোছে। আনইনস্টল প্রোগ্রামের সব অংশ ঠিকভাবে সরায়।", "Deleting only removes files. Uninstalling removes every part of a program properly."),
      b("ট্রাবলশুটিংয়ে আগে সহজ আর বিনা খরচের জিনিস দেখো, একবারে একটা জিনিস বদলাও।", "When troubleshooting, check the simple, free things first and change one thing at a time."),
      b("ভুয়া সতর্কবার্তা, প্রতারণার মেসেজ আর ম্যালওয়্যার সবচেয়ে সাধারণ ঝুঁকি। PIN বা OTP কাউকে দেবে না।", "Fake alerts, scam messages and malware are the most common risks. Never give anyone your PIN or OTP."),
      b("আক্রান্ত হলে: থামো, প্রমাণ রাখো, বিশ্বস্ত বড় কাউকে জানাও, ব্লক ও রিপোর্ট করো। বিপদে ৯৯৯।", "If attacked: stop, keep evidence, tell a trusted adult, block and report. In danger, call 999."),
      b("পাইরেটেড সফটওয়্যার বেআইনি, নির্মাতার প্রতি অন্যায়, আর প্রায়ই ম্যালওয়্যার নিয়ে আসে। বিনামূল্যের বৈধ বিকল্প আছে।", "Pirated software is illegal, unfair to its makers and often carries malware. Free legal alternatives exist."),
      b("ফিশিংয়ে তাড়া দেওয়া, ভুয়া ঠিকানা, গোপন তথ্য চাওয়া আর অবিশ্বাস্য অফার থাকে; আসল প্রতিষ্ঠান পিন বা ওটিপি চায় না।", "Phishing rushes you, uses fake addresses, asks for secrets and makes unbelievable offers; real organisations never ask for a PIN or OTP."),
      b("বাংলাদেশে জুয়া আইনত নিষিদ্ধ; বেটিং অ্যাপ শুরুতে জিতিয়ে আসক্ত করে।", "Gambling is illegal in Bangladesh; betting apps let you win at first to get you hooked."),
      b("মিডিয়া লিটারেসি: কে বলছে, কবে, আর কে বলছে, ছবি আসল কি না, আর খবরটা রাগ বা ভয় জাগাচ্ছে কি না, দেখে তবেই শেয়ার।", "Media literacy: check who says it, when, who else says it, whether the photo is real, and whether it stirs anger or fear, before you share.")
    ],
    teacher: {
      flow: [
        {m: 5, t: b("ভুয়া ভাইরাস পপআপ দিয়ে শুরু। প্রজেক্টরে দেখিয়ে ক্লাসকে ভোট দিতে বলুন।", "Open with the fake virus popup. Project it and let the class vote.")},
        {m: 15, t: b("যত্নের পাঠ, বাছাই খেলা আর আনইনস্টল ল্যাব। দুই দলে ভাগ করে একদল ডিলিট, আরেকদল আনইনস্টল চালাক।", "Care lesson, sorting game and uninstall lab. Split the class: one side deletes, the other uninstalls.")},
        {m: 15, t: b("ট্রাবলশুটিং খেলা। প্রতিটি ধাপে ক্লাস থেকে উত্তর নিন, ভুল উত্তরের ব্যাখ্যাও পড়ুন।", "Troubleshooting game. Take answers from the class at each step and read out the explanation for wrong ones.")},
        {m: 20, t: b("সাইবার ঝুঁকি, প্রতারণার এসএমএস আর পাসওয়ার্ড ল্যাব। বোর্ডে বানানো পাসওয়ার্ড লিখে তুলনা করুন।", "Cyber risks, the scam text and the password lab. Compare made-up passwords on the board.")},
        {m: 15, t: b("আক্রান্ত হলে করণীয়, সাইবারবুলিং, অতিরিক্ত ব্যবহার আর পাইরেসি।", "What to do if attacked, cyberbullying, overuse and piracy.")},
        {m: 12, t: b("হ্যাকিং ও ফিশিং: প্রজেক্টরে ভুয়া এসএমএসটা দেখিয়ে লক্ষণ খুঁজতে বলুন, তারপর ফিশিং ধরার খেলা।", "Hacking and phishing: show the fake SMS on the projector and ask students to find the signs, then the phishing catch game.")},
        {m: 8, t: b("বেটিং অ্যাপের ঘটনা: ভোট নিন, তারপর আলোচনা কেন এসব অ্যাপ শুরুতে জিততে দেয়।", "The betting app situation: take a vote, then discuss why these apps let you win at first.")},
        {m: 12, t: b("মিডিয়া লিটারেসি: সাম্প্রতিক একটা ভাইরাল খবর নিয়ে পাঁচ প্রশ্নে যাচাই করুন, তারপর বাছাই খেলা আর আইনের রেস।", "Media literacy: check a recent viral story with the five questions, then the sorting game and the law race.")},
        {m: 10, t: b("বহুনির্বাচনি প্রশ্ন একসাথে, সৃজনশীল প্রশ্ন বাড়ির কাজ।", "MCQs together; the creative question as homework.")}
      ],
      discuss: [
        b("তোমার পরিবারের কেউ কি কখনো প্রতারণার ফোন বা মেসেজ পেয়েছে? কীভাবে বুঝেছিলে?", "Has anyone in your family had a scam call or message? How did you tell?"),
        b("বিনামূল্যে পাওয়া গেলে পাইরেটেড সফটওয়্যার ব্যবহারে ক্ষতি কী? কার ক্ষতি?", "If pirated software is free, what's the harm? Harm to whom?"),
        b("কতক্ষণ গেম খেলা 'বেশি'? সংখ্যা না দিয়ে লক্ষণ দিয়ে বলো।", "How much gaming is 'too much'? Answer with signs, not a number.")
      ],
      homework: b("বাসার কম্পিউটার বা ফোনে একটা অপ্রয়োজনীয় অ্যাপ খুঁজে বের করো আর বড় কাউকে সাথে নিয়ে সঠিকভাবে আনইনস্টল করো। কী কী ধাপ দেখলে, লিখে আনো। সাথে সৃজনশীল প্রশ্নটি।", "Find one unused app on a home computer or phone and, with an adult, uninstall it properly. Write down the steps you saw. Also do the creative question.")
    },
    screens: [
      {id: "popup", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("গেমের মোড নামাতে গিয়ে হঠাৎ এই পর্দা!", "You're downloading a game mod when this appears"),
        p: b("রাত ১১টা। তুমি একটা ওয়েবসাইট থেকে প্রিয় গেমের নতুন স্কিন নামাচ্ছ। হঠাৎ লাল একটা জানালা ভেসে উঠল, সাথে বিপ বিপ শব্দ।", "It's 11 pm. You're downloading a new skin for your favourite game from a website. Suddenly a red window pops up, beeping."),
        mock: {type: "popup", title: b("Windows Security Alert", "Windows Security Alert"), warn: b("আপনার কম্পিউটারে ৪২টি ভাইরাস পাওয়া গেছে!", "42 viruses found on your computer!"),
          lines: [b("আপনার ব্যাংক ও ফেসবুকের তথ্য চুরি হচ্ছে। ৫ মিনিটের মধ্যে পরিষ্কার না করলে হার্ড ডিস্ক নষ্ট হয়ে যাবে।", "Your bank and Facebook data are being stolen. Your hard disk will be destroyed if you don't clean it within 5 minutes.")],
          btns: [b("এখনই পরিষ্কার করুন", "Clean now"), b("বাতিল", "Cancel")]},
        q: b("তুমি কী করবে?", "What do you do?"),
        opts: [
          {t: b("\"এখনই পরিষ্কার করুন\" চাপব, ৫ মিনিট তো মাত্র!", "Press \"Clean now\", there are only 5 minutes!"), s: 0,
            res: b("এটাই ফাঁদ। বাটনটা একটা \"ক্লিনার\" নামায় যা নিজেই ম্যালওয়্যার, বা টাকা চায়। আসল উইন্ডোজ কখনো ওয়েবসাইটের ভেতর থেকে ভাইরাস গোনে না।", "That's the trap. The button downloads a \"cleaner\" that is itself malware, or asks for money. Real Windows never counts viruses from inside a website.")},
          {t: b("বন্ধুকে ফোন করে জিজ্ঞেস করব কী করা উচিত", "Call a friend and ask what to do"), s: 1,
            res: b("জিজ্ঞেস করা ভালো অভ্যাস, তবে আগে নিরাপদ পদক্ষেপ নাও: কিছু না চেপে ট্যাবটা বন্ধ করো।", "Asking is a good habit, but take the safe step first: close the tab without pressing anything.")},
          {t: b("কোনো বাটন না চেপে ট্যাব বা ব্রাউজার বন্ধ করব, তারপর কম্পিউটারের নিজস্ব অ্যান্টিভাইরাস দিয়ে স্ক্যান করব", "Close the tab or browser without pressing any button, then scan with the computer's own antivirus"), s: 2,
            res: b("একদম ঠিক। ভয় দেখানো, তাড়াহুড়ো করানো আর বড় সংখ্যা, এই তিনটি ভুয়া সতর্কবার্তার চিহ্ন। আসল অ্যান্টিভাইরাস তোমার নিজের কম্পিউটারের ভেতরে থাকে, ওয়েবসাইটে না।", "Exactly. Fear, a countdown and a scary number are the three signs of a fake alert. Your real antivirus lives on your computer, not on a website.")}
        ],
        box: {t: b("সত্যিকারের নিরাপত্তা সতর্কতা কখনো তাড়াহুড়ো করায় না, টাকা চায় না, আর ওয়েবসাইটের ভেতর থেকে আসে না।", "A real security warning never rushes you, never asks for money, and never comes from inside a website.")},
        tnote: b("ক্লাসকে হাত তুলে ভোট দিতে বলুন। তারপর জিজ্ঞেস করুন: এই পর্দার কোন তিনটি জিনিস সন্দেহজনক?", "Ask the class to vote by show of hands. Then ask: which three things on this screen are suspicious?")},

      {id: "care", type: "lesson", tag: b("কম্পিউটারের যত্ন", "Computer care"),
        h: b("দুই রকম যত্ন: যন্ত্রের আর প্রোগ্রামের", "Two kinds of care: the machine and the programs"),
        p: b("সাইকেল ভালো রাখতে চেইনে তেল দিতে হয়, চাকায় হাওয়া দিতে হয়। কম্পিউটারও তেমন। যত্ন না নিলে ধীর হয়, হঠাৎ বন্ধ হয়, তথ্য হারায়।", "A bicycle needs oil on the chain and air in the tyres. A computer is the same. Without care it slows down, shuts off suddenly and loses data."),
        terms: [
          [b("হার্ডওয়্যারের যত্ন", "Hardware care"), b("যেসব অংশ ধরা-ছোঁয়া যায় সেগুলোকে ধুলো, পানি, তাপ, ধাক্কা আর বিদ্যুতের ওঠানামা থেকে রক্ষা করা। যেমন: নিয়মিত ধুলো পরিষ্কার, ভোল্টেজ স্টেবিলাইজার বা UPS ব্যবহার, ঠিকমতো শাটডাউন করা।", "Protecting the parts you can touch from dust, water, heat, knocks and power swings. For example: regular dusting, using a voltage stabiliser or UPS, shutting down properly.")],
          [b("সফটওয়্যারের যত্ন", "Software care"), b("প্রোগ্রাম আর তথ্য ঠিক রাখা। যেমন: অপারেটিং সিস্টেম আর অ্যাপ আপডেট, অ্যান্টিভাইরাস চালু রাখা, অপ্রয়োজনীয় প্রোগ্রাম আনইনস্টল, জরুরি ফাইলের ব্যাকআপ রাখা।", "Keeping programs and data healthy. For example: updating the operating system and apps, keeping antivirus on, uninstalling unused programs, backing up important files.")]
        ],
        box: {t: b("আপডেট বিরক্তিকর লাগে, কিন্তু বেশিরভাগ আপডেট নিরাপত্তার ফুটো বন্ধ করে। আপডেট বন্ধ রাখা মানে দরজা খোলা রাখা।", "Updates are annoying, but most of them close security holes. Turning updates off is like leaving the door open.")}},

      {id: "careSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোনটা কোন যত্ন?", "Which kind of care is it?"),
        p: b("প্রতিটি কাজের পাশে ঠিক বাক্সটি চাপো।", "Tap the right box next to each job."),
        buckets: [b("হার্ডওয়্যার", "Hardware"), b("সফটওয়্যার", "Software")],
        items: [
          {t: b("কি-বোর্ড আর ফ্যানের ধুলো পরিষ্কার করা", "Cleaning dust from the keyboard and fan"), b: 0},
          {t: b("উইন্ডোজ আপডেট চালু রাখা", "Keeping Windows Update on"), b: 1},
          {t: b("বিদ্যুৎ চলে গেলে বাঁচাতে UPS লাগানো", "Using a UPS for power cuts"), b: 0},
          {t: b("ব্যবহার না করা গেম আনইনস্টল করা", "Uninstalling a game you no longer play"), b: 1},
          {t: b("ল্যাপটপের পাশে চায়ের কাপ না রাখা", "Keeping tea cups away from the laptop"), b: 0},
          {t: b("সপ্তাহে একবার অ্যান্টিভাইরাস স্ক্যান", "A weekly antivirus scan"), b: 1},
          {t: b("ল্যাপটপ বিছানায় না রেখে শক্ত জায়গায় রাখা, যাতে বাতাস চলাচল করে", "Using a laptop on a hard surface, not a bed, so air can flow"), b: 0, why: b("নরম বিছানা বাতাসের পথ বন্ধ করে, যন্ত্র গরম হয়।", "A soft bed blocks the air vents and the machine overheats.")},
          {t: b("জরুরি ফাইলের কপি পেনড্রাইভ বা ক্লাউডে রাখা", "Keeping copies of important files on a pen drive or in the cloud"), b: 1, why: b("ব্যাকআপ তথ্য রক্ষা করে, তাই এটা সফটওয়্যার ও তথ্যের যত্ন।", "A backup protects data, so it's software and data care.")}
        ]},

      {id: "unlab", type: "lab", lab: "uninstall", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("আনইনস্টল বনাম ডিলিট", "Uninstall vs delete"),
        box: {t: b("উইন্ডোজে: Settings → Apps → অ্যাপটি বাছাই → Uninstall। অ্যান্ড্রয়েডে: অ্যাপে চেপে ধরে রাখো → App info → Uninstall।", "On Windows: Settings → Apps → pick the app → Uninstall. On Android: press and hold the app → App info → Uninstall.")},
        tnote: b("দুই দলের ফলাফল পাশাপাশি তুলনা করান: কোন পদ্ধতিতে কত জায়গা খালি হলো, কী কী রয়ে গেল?", "Have the two groups compare results: how much space each way freed, and what was left behind?")},

      {id: "tsLesson", type: "lesson", tag: b("ট্রাবলশুটিং", "Troubleshooting"),
        h: b("ডাক্তারের মতো ভাবো", "Think like a doctor"),
        p: b("ডাক্তার মাথাব্যথা শুনেই অপারেশন করেন না। আগে জ্বর মাপেন, প্রশ্ন করেন। কম্পিউটারের সমস্যা খোঁজাও (ট্রাবলশুটিং) এভাবে করতে হয়।", "A doctor doesn't operate the moment you mention a headache. First they take your temperature and ask questions. Finding a computer's problem (troubleshooting) works the same way."),
        pts: [
          b("**সমস্যাটা ঠিকভাবে বলো।** কখন থেকে? কী করলে হয়?", "**Describe the problem exactly.** Since when? What triggers it?"),
          b("**সহজ আর বিনা খরচের জিনিস আগে।** তার লাগানো আছে? সুইচ অন? রিস্টার্ট করেছ?", "**Simple, free checks first.** Is it plugged in? Switched on? Have you restarted?"),
          b("**একবারে একটা জিনিস বদলাও।** তাহলে বুঝবে কোনটায় ঠিক হলো।", "**Change one thing at a time,** so you know what fixed it."),
          b("**যা করলে লিখে রাখো।** অন্যকে বোঝাতে সুবিধা হয়।", "**Write down what you tried.** It helps when you ask someone else."),
          b("**ঝুঁকির কাজে সাহায্য নাও।** কেস খোলা বা বিদ্যুতের কাজ বড় কারো সাথে।", "**Get help for risky jobs.** Opening the case or electrical work only with an adult.")
        ], ordered: true},

      {id: "tsLab", type: "lab", lab: "trouble", gate: true, tag: b("খেলা", "Game"),
        h: b("সমস্যা খুঁজে বের করো", "Find the fault"),
        p: b("তিনটি আসল ধরনের সমস্যা। প্রতি ধাপে সবচেয়ে ভালো পরের পরীক্ষাটা বাছো।", "Three real kinds of problem. At each step, pick the best next check."),
        tnote: b("ভুল উত্তরগুলোও ইচ্ছা করে চাপিয়ে ব্যাখ্যা পড়ান। শিক্ষার্থীরা প্রায়ই প্রথমেই দামি সমাধানের দিকে যায়।", "Press the wrong answers on purpose too and read the explanations. Students often jump to the expensive fix first.")},

      {id: "risks", type: "lesson", tag: b("সাইবার ঝুঁকি", "Cyber risks"),
        h: b("ইন্টারনেটে কী কী বিপদ ওত পেতে থাকে", "What's waiting to catch you online"),
        terms: [
          [b("ম্যালওয়্যার", "Malware"), b("ক্ষতিকর প্রোগ্রামের সাধারণ নাম। **ভাইরাস** অন্য ফাইলে লেগে ছড়ায়; **ওয়ার্ম** নিজে নিজে নেটওয়ার্কে ছড়ায়; **ট্রোজান** ভালো প্রোগ্রামের ছদ্মবেশে ঢোকে; **র‍্যানসমওয়্যার** ফাইল তালা দিয়ে টাকা চায়।", "The general name for harmful programs. A **virus** spreads by attaching to other files; a **worm** spreads by itself over networks; a **trojan** sneaks in disguised as a good program; **ransomware** locks your files and demands money.")],
          [b("ফিশিং", "Phishing"), b("ভুয়া মেসেজ, ইমেইল বা ওয়েবসাইট দিয়ে পাসওয়ার্ড, PIN বা OTP হাতিয়ে নেওয়া। মাছ ধরার টোপের মতো।", "Using a fake message, email or website to trick you into giving a password, PIN or OTP. Like bait on a fishing hook.")],
          [b("হ্যাকিং ও অ্যাকাউন্ট দখল", "Hacking and account takeover"), b("অনুমতি ছাড়া কারো কম্পিউটার বা অ্যাকাউন্টে ঢোকা। দুর্বল বা একই পাসওয়ার্ড সব জায়গায় ব্যবহার করলে সহজ হয়।", "Getting into someone's computer or account without permission. Weak passwords, or one password everywhere, make it easy.")],
          [b("পরিচয় চুরি", "Identity theft"), b("তোমার নাম, ছবি বা তথ্য দিয়ে অন্য কেউ ভুয়া অ্যাকাউন্ট খোলে বা প্রতারণা করে।", "Someone uses your name, photo or details to open fake accounts or cheat others.")],
          [b("সাইবারবুলিং", "Cyberbullying"), b("অনলাইনে কাউকে বারবার অপমান, ভয় দেখানো বা হেয় করা।", "Repeatedly insulting, threatening or humiliating someone online.")]
        ],
        box: {h: b("তথ্য নিরাপত্তার তিন খুঁটি", "Three pillars of information security"), t: [b("**গোপনীয়তা:** শুধু যার দেখার অধিকার সে-ই দেখবে।", "**Confidentiality:** only the right people can see it."), b("**অখণ্ডতা:** তথ্য কেউ চুপিচুপি বদলাতে পারবে না।", "**Integrity:** no one can secretly change it."), b("**প্রাপ্যতা:** দরকারের সময় তথ্য পাওয়া যাবে।", "**Availability:** it's there when you need it.")]}},

      {id: "sms", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("আম্মুর ফোনে এই এসএমএস এলো", "Your mother's phone gets this text"),
        mock: {type: "sms", from: b("TakaPay-Info", "TakaPay-Info"), sub: b("অপরিচিত নম্বর", "Unknown number"),
          msgs: [{t: b("প্রিয় গ্রাহক, আপনার টাকাপে অ্যাকাউন্ট আজ রাত ১২টায় বন্ধ হয়ে যাবে। চালু রাখতে এখনই এই লিংকে গিয়ে PIN দিয়ে যাচাই করুন: `takapay-verify.top/bd` অথবা কল করুন 017XXXXXXXX", "Dear customer, your TakaPay account will be blocked at 12 midnight tonight. To keep it active, verify with your PIN now: `takapay-verify.top/bd` or call 017XXXXXXXX"), time: b("রাত ৯:৪২", "9:42 pm")}]},
        p2: b("টাকাপে একটি কাল্পনিক মোবাইল ওয়ালেটের নাম।", "TakaPay is a made-up mobile wallet name."),
        q: b("আম্মু তোমাকে জিজ্ঞেস করলেন কী করবেন। তুমি কী বলবে?", "Your mother asks you what to do. What do you say?"),
        opts: [
          {t: b("লিংকে গিয়ে PIN দিয়ে দাও, নইলে টাকা আটকে যাবে", "Open the link and enter the PIN, or the money gets stuck"), s: 0,
            res: b("PIN দিলেই প্রতারক পুরো টাকা তুলে নেবে। কোনো আসল প্রতিষ্ঠান লিংকে PIN চায় না।", "The moment the PIN is entered, the scammer empties the account. No real company asks for a PIN through a link.")},
          {t: b("এসএমএসের নম্বরে ফোন করে জিজ্ঞেস করো", "Call the number in the text and ask"), s: 0,
            res: b("ওই নম্বরটাও প্রতারকের। ফোনে তারা কথার জালে OTP আদায় করবে।", "That number belongs to the scammer too. On the call they'll talk you into giving the OTP.")},
          {t: b("লিংকে চাপ দিয়ো না। ওয়ালেটের নিজের অ্যাপ বা কার্ডের পেছনের অফিসিয়াল নম্বরে খোঁজ নাও, আর মেসেজটা রিপোর্ট করে মুছে দাও", "Don't tap anything. Check in the wallet's own app or on the official number printed on its card, then report and delete the message"), s: 2,
            res: b("ঠিক তাই। খোঁজ নিতে হয় নিজের জানা পথে, মেসেজে দেওয়া পথে না। চিহ্নগুলো লক্ষ করো: অদ্ভুত ওয়েব ঠিকানা, ভয় দেখানো সময়সীমা, PIN চাওয়া।", "Right. Always check through a route you already know, never the one the message gives. Notice the signs: an odd web address, a scary deadline, a request for a PIN.")}
        ],
        box: {t: b("PIN, পাসওয়ার্ড আর OTP কাউকে বলবে না, সে যে-ই হোক, এমনকি \"কোম্পানির লোক\" বললেও।", "Never tell anyone your PIN, password or OTP, whoever they claim to be, even \"someone from the company\".")}},

      {id: "pwlab", type: "lab", lab: "password", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("পাসওয়ার্ড কত শক্ত?", "How strong is a password?"),
        p: b("লম্বা পাসওয়ার্ড জটিল ছোট পাসওয়ার্ডের চেয়ে প্রায়ই বেশি শক্ত। নিজে লিখে দেখো।", "A long password is often stronger than a short, complicated one. Try it yourself."),
        box: {t: b("ভালো পাসওয়ার্ড: লম্বা (অন্তত ১২ অক্ষর), অনুমান করা কঠিন, আর প্রতিটি অ্যাকাউন্টে আলাদা। সম্ভব হলে দুই ধাপের যাচাই (2FA) চালু রাখো।", "A good password is long (12+ characters), hard to guess and different for every account. Turn on two-step verification (2FA) where you can.")},
        tnote: b("শিক্ষার্থীদের কখনো নিজের আসল পাসওয়ার্ড বলতে বা লিখতে দেবেন না। বোর্ডে বানানো উদাহরণ ব্যবহার করুন।", "Never let students say or type their real passwords. Use made-up examples on the board.")},

      {id: "attacked", type: "lesson", tag: b("আক্রান্ত হলে", "If you're attacked"),
        h: b("ভুল হলে লুকিয়ো না, ব্যবস্থা নাও", "If it happens, act, don't hide"),
        p: b("অনেকে প্রতারিত হলে বা কেউ হুমকি দিলে লজ্জায় চুপ থাকে। এতে বিপদ বাড়ে। দোষ তোমার না, যে ঠকিয়েছে তার।", "Many people stay quiet out of embarrassment when they're cheated or threatened. That makes it worse. It's not your fault; it's the fault of the person who did it."),
        pts: [
          b("**থামো।** উত্তর দিয়ো না, টাকা পাঠিয়ো না, আর কিছু চেপো না।", "**Stop.** Don't reply, don't send money, don't tap anything else."),
          b("**প্রমাণ রাখো।** স্ক্রিনশট নাও, মেসেজ মুছে ফেলার আগে।", "**Keep evidence.** Take screenshots before deleting anything."),
          b("**বিশ্বস্ত বড় কাউকে জানাও।** মা-বাবা, শিক্ষক বা অভিভাবক।", "**Tell a trusted adult.** A parent, teacher or guardian."),
          b("**ব্লক ও রিপোর্ট করো** অ্যাপ বা ওয়েবসাইটের রিপোর্ট বাটনে।", "**Block and report** using the app's or site's report button."),
          b("**পাসওয়ার্ড বদলাও** আর 2FA চালু করো, যদি অ্যাকাউন্টে সমস্যা হয়।", "**Change the password** and turn on 2FA if an account was affected."),
          b("**টাকা গেলে** সাথে সাথে ওয়ালেট বা ব্যাংকের অফিসিয়াল হেল্পলাইনে জানাও।", "**If money was lost,** tell the wallet's or bank's official helpline at once.")
        ], ordered: true,
        box: {h: b("জরুরি নম্বর", "Emergency numbers"), t: [b("জীবনের ঝুঁকি বা হুমকি থাকলে: **৯৯৯** (জাতীয় জরুরি সেবা)", "If there's danger or a threat to life: **999** (national emergency service)"), b("শিশুদের সহায়তায়: **১০৯৮** (চাইল্ড হেল্পলাইন)", "Help for children: **1098** (child helpline)")]},
        tnote: b("ক্লাসে দেখানোর আগে আপনার এলাকার জন্য নম্বরগুলো একবার যাচাই করে নিন।", "Double-check these numbers for your area before showing them in class.")},

      {id: "bully", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("ক্লাসের গ্রুপে একটা পোস্ট", "A post in the class group"),
        mock: {type: "post", who: b("অচেনা_৭৭", "unknown_77"), when: b("১০ মিনিট আগে", "10 min ago"), t: b("দেখো আমাদের \"বিজ্ঞানী\" তানিয়া 😂😂 সবাই শেয়ার করো!", "Look at our \"scientist\" Tania 😂😂 everyone share!"), img: b("[তানিয়ার একটা বিকৃত, এডিট করা ছবি]", "[an edited, mocking photo of Tania]"), foot: b("৩২টি হাসির রিঅ্যাক্ট · ১৪টি শেয়ার", "32 laugh reacts · 14 shares")},
        q: b("তুমি কী করবে?", "What do you do?"),
        opts: [
          {t: b("সবাই তো হাসছে, আমিও একটা রিঅ্যাক্ট দিই", "Everyone's laughing, I'll react too"), s: 0, res: b("প্রতিটি রিঅ্যাক্ট আর শেয়ার পোস্টটাকে আরও মানুষের কাছে পৌঁছায়। তুমিও বুলিংয়ের অংশ হয়ে গেলে।", "Every react and share pushes the post to more people. You'd become part of the bullying.")},
          {t: b("কিছুই করব না, এটা আমার বিষয় না", "Do nothing, it's not my business"), s: 1, res: b("অন্তত ছড়াচ্ছ না, এটা ভালো। কিন্তু চুপ থাকলে তানিয়া একা পড়ে যায়, আর পোস্টটাও থেকে যায়।", "At least you're not spreading it. But silence leaves Tania alone, and the post stays up.")},
          {t: b("শেয়ার করব না। পোস্টটা রিপোর্ট করব, শিক্ষককে জানাব, আর তানিয়াকে আলাদা করে বলব যে আমি ওর পাশে আছি", "Don't share. Report the post, tell a teacher, and message Tania privately that I'm on her side"), s: 2, res: b("সবচেয়ে ভালো। রিপোর্ট পোস্ট সরাতে সাহায্য করে, শিক্ষক ব্যবস্থা নিতে পারেন, আর তানিয়া জানে সে একা না।", "The best choice. Reporting helps get it taken down, a teacher can act, and Tania knows she isn't alone.")}
        ],
        box: {t: b("পাশে দাঁড়িয়ে যে দেখছে, তার হাতেও অনেক কিছু করার আছে। ছড়িয়ো না, রিপোর্ট করো, বন্ধুর পাশে থাকো।", "Bystanders have power too. Don't spread it, report it, stand with the person.")}},

      {id: "overuse", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("ভালো অভ্যাস, নাকি বিপদের সংকেত?", "Healthy habit or warning sign?"),
        p: b("ইন্টারনেট আর গেম খারাপ না। সমস্যা হয় যখন এগুলো ঘুম, পড়া আর মানুষকে সরিয়ে দেয়।", "The internet and games aren't bad. The trouble starts when they push out sleep, study and people."),
        buckets: [b("ভালো অভ্যাস", "Healthy"), b("বিপদের সংকেত", "Warning sign")],
        items: [
          {t: b("হোমওয়ার্কের পর এক ঘণ্টা গেম খেলে", "Plays games for an hour after homework"), b: 0},
          {t: b("রাত ৩টা পর্যন্ত গেম খেলে সকালে স্কুলে ঘুমায়", "Games until 3 am and sleeps in class"), b: 1},
          {t: b("ফোন নিয়ে নিলে খুব রেগে যায়, চিৎকার করে", "Gets very angry and shouts when the phone is taken"), b: 1},
          {t: b("বিজ্ঞান প্রজেক্টের জন্য ভিডিও দেখে শেখে", "Watches videos to learn for a science project"), b: 0},
          {t: b("গেমের জন্য বাবা-মাকে না বলে টাকা খরচ করে", "Spends money on a game without telling parents"), b: 1},
          {t: b("প্রতি ৩০ মিনিটে চোখ আর শরীরকে বিরতি দেয়", "Gives eyes and body a break every 30 minutes"), b: 0},
          {t: b("বন্ধুদের সাথে মাঠে খেলা বাদ দিয়ে সারাদিন অনলাইনে", "Skips playing outside with friends to stay online all day"), b: 1},
          {t: b("ছুটির দিনে পরিবারের সাথে একসাথে গেম খেলে", "Plays a game together with family at the weekend"), b: 0}
        ],
        box: {t: b("প্রশ্ন করো: এটা কি আমার ঘুম, পড়া, শরীর বা সম্পর্ক থেকে সময় কেড়ে নিচ্ছে? হ্যাঁ হলে, সীমা টানার সময়।", "Ask: is this taking time from my sleep, study, health or relationships? If yes, it's time to set a limit.")}},

      {id: "privacy", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("তথ্য ছড়ানো বনাম তথ্য রক্ষা", "Sharing information vs protecting it"),
        p: b("ক্লাস ক্যাপ্টেন প্রস্তাব দিল: \"যোগাযোগ সহজ করতে চলো সবার ফোন নম্বর আর বাসার ঠিকানা ক্লাসের ফেসবুক পেজে দিয়ে দিই। পেজটা তো সবার জন্য খোলা।\"", "The class captain suggests: \"To make contact easy, let's post everyone's phone number and home address on the class Facebook page. The page is open to everyone anyway.\""),
        q: b("তুমি কী বলবে?", "What do you say?"),
        opts: [
          {t: b("ভালো বুদ্ধি, তথ্য যত খোলা তত সুবিধা", "Good idea, the more open the information, the better"), s: 0, res: b("খোলা পেজে অপরিচিত যে কেউ তোমাদের বাসা খুঁজে পাবে বা ফোনে প্রতারণা করবে। তথ্যের প্রবাহ ভালো, কিন্তু সব তথ্য সবার জন্য না।", "On an open page, any stranger could find your homes or target you with scam calls. Information flowing is good, but not all information is for everyone.")},
          {t: b("শুধু ফোন নম্বর দিই, ঠিকানা না", "Post only phone numbers, not addresses"), s: 1, res: b("কম ঝুঁকি, কিন্তু খোলা পেজে নম্বরও প্রতারক আর অপরিচিতদের হাতে যাবে।", "Less risky, but numbers on an open page still reach scammers and strangers.")},
          {t: b("তালিকাটা শিক্ষকের কাছে থাকুক, আর যার সম্মতি আছে শুধু তার নম্বর একটা বন্ধ গ্রুপে", "Keep the list with the teacher, and share only numbers people agree to, in a closed group"), s: 2, res: b("দারুণ। যোগাযোগও হলো, নিরাপত্তাও থাকল। এটাই তথ্যের অবাধ প্রবাহ আর নিরাপত্তার ভারসাম্য।", "Great. Contact is easy and everyone stays safe. That's the balance between free flow of information and security.")}
        ]},

      {id: "piracy", type: "lesson", tag: b("পাইরেসি ও কপিরাইট", "Piracy and copyright"),
        h: b("\"ফ্রি\" ক্র্যাক সফটওয়্যারের আসল দাম", "The real cost of a \"free\" cracked program"),
        p: b("কেউ একটা সফটওয়্যার, গান, সিনেমা বা বই বানাতে মাসের পর মাস খাটে। অনুমতি ছাড়া কপি করা, ছড়ানো বা বিক্রি করাকে **পাইরেসি** বলে। নির্মাতার এই অধিকার রক্ষা করে **কপিরাইট আইন**, বাংলাদেশেও এমন আইন আছে।", "Someone spends months making a program, a song, a film or a book. Copying, sharing or selling it without permission is **piracy**. The **copyright law** protects the maker's rights, and Bangladesh has such a law too."),
        pts: [
          b("**নিরাপত্তার ঝুঁকি:** ক্র্যাক আর \"অ্যাক্টিভেটর\" টুলে প্রায়ই ম্যালওয়্যার লুকানো থাকে।", "**Security risk:** cracks and \"activator\" tools often hide malware."),
          b("**আপডেট নেই:** পাইরেটেড কপি নিরাপত্তা আপডেট পায় না।", "**No updates:** pirated copies don't get security updates."),
          b("**অন্যায়:** দেশের তরুণ প্রোগ্রামাররাও সফটওয়্যার বানায়। পাইরেসি তাদের আয় কেড়ে নেয়।", "**Unfair:** young programmers in our own country make software too. Piracy takes their income."),
          b("**বেআইনি:** পাইরেটেড কপি বিক্রি বা ছড়ানো আইনত শাস্তিযোগ্য।", "**Illegal:** selling or spreading pirated copies can be punished by law.")
        ],
        box: {h: b("টাকা না থাকলে? বিনামূল্যের বৈধ বিকল্প", "No money? Free, legal alternatives"), t: b("অফিসের কাজে **LibreOffice**, ছবি এডিটে **GIMP**, ড্রয়িংয়ে **Inkscape**, ভিডিও দেখতে **VLC**, ব্রাউজার **Firefox**। সবসময় নির্মাতার নিজের ওয়েবসাইট থেকে নামাবে।", "**LibreOffice** for office work, **GIMP** for photo editing, **Inkscape** for drawing, **VLC** for video, **Firefox** as a browser. Always download from the maker's own website.")}},

      {id: "legalSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("বৈধ নাকি পাইরেটেড?", "Legal or pirated?"),
        buckets: [b("বৈধ", "Legal"), b("পাইরেটেড", "Pirated")],
        items: [
          {t: b("টরেন্ট থেকে নামানো ক্র্যাক করা ফটো এডিটর", "A cracked photo editor from a torrent"), b: 1},
          {t: b("LibreOffice-এর নিজের সাইট থেকে নামানো", "LibreOffice from its own website"), b: 0},
          {t: b("ইউটিউবের লিংক থেকে উইন্ডোজ \"অ্যাক্টিভেটর\"", "A Windows \"activator\" from a YouTube link"), b: 1, why: b("পাইরেসি তো বটেই, এমন টুলে ম্যালওয়্যারও থাকে প্রায়ই।", "It's piracy, and such tools often carry malware too.")},
          {t: b("লাইসেন্স করা স্ট্রিমিং অ্যাপে সিনেমা দেখা", "Watching a film on a licensed streaming app"), b: 0},
          {t: b("বন্ধুর কেনা গেমের লাইসেন্স কোড দিয়ে নিজের কম্পিউটারে গেম চালু করা", "Using a friend's paid game licence key on your own computer"), b: 1},
          {t: b("নির্মাতার সাইট থেকে ৩০ দিনের ফ্রি ট্রায়াল", "A 30-day free trial from the maker's site"), b: 0},
          {t: b("দোকানে কপি করা সিডি-ডিভিডি বিক্রি", "A shop selling copied CDs and DVDs"), b: 1},
          {t: b("স্কুলের লাইসেন্সে শিক্ষকের ইনস্টল করা সফটওয়্যার", "Software installed by the teacher under the school's licence"), b: 0}
        ]},

      {id: "phish", type: "lesson", tag: b("হ্যাকিং ও ফিশিং", "Hacking and phishing"),
        h: b("টোপ দিয়ে পাসওয়ার্ড ধরা", "Catching passwords with bait"),
        p: b("অনুমতি ছাড়া অন্যের কম্পিউটার, অ্যাকাউন্ট বা নেটওয়ার্কে ঢোকাকে বলে **হ্যাকিং**। হ্যাকারেরা প্রায়ই যন্ত্র ভাঙে না, মানুষকে ঠকায়। সবচেয়ে চেনা কৌশল **ফিশিং**: মাছ ধরার মতো টোপ ফেলে, ভুয়া মেসেজ বা ওয়েবসাইট দিয়ে পাসওয়ার্ড, ওটিপি বা পিন চেয়ে নেওয়া।",
          "Getting into someone else's computer, account or network without permission is **hacking**. Hackers often don't break machines; they trick people. The best-known trick is **phishing**: like fishing with bait, a fake message or website asks for a password, OTP or PIN."),
        mock: {type: "code", file: "এসএমএস", src: "প্রিয় গ্রাহক, আপনার অ্যাকাউন্ট ২৪ ঘণ্টার মধ্যে বন্ধ হয়ে যাবে!\nএখনই যাচাই করুন: http://bank-verify-bd.xyz/login\nআপনার পিন আর ওটিপি দিন।"},
        pts: [
          b("**তাড়া দেয়:** \"২৪ ঘণ্টার মধ্যে\", \"এখনই\"। ভয় পেলে মানুষ ভাবে কম।", "**It rushes you:** \"within 24 hours\", \"right now\". Scared people think less."),
          b("**ঠিকানা ভুয়া:** আসল প্রতিষ্ঠানের নাম থাকলেও ডোমেইন অচেনা, যেমন .xyz।", "**The address is fake:** it may use a real name, but the domain is strange, like .xyz."),
          b("**গোপন তথ্য চায়:** কোনো আসল ব্যাংক বা মোবাইল ব্যাংকিং সেবা পিন বা ওটিপি চায় না।", "**It asks for secrets:** no real bank or mobile banking service asks for your PIN or OTP."),
          b("**বেশি ভালো অফার:** \"আপনি আইফোন জিতেছেন\"। যা অবিশ্বাস্য, তা সাধারণত সত্য না।", "**The offer is too good:** \"You've won an iPhone\". What sounds unbelievable usually isn't true.")
        ],
        box: {t: b("সন্দেহ হলে লিংকে চাপ দিয়ো না। প্রতিষ্ঠানের অফিশিয়াল অ্যাপ বা কার্ডের পেছনের নম্বরে নিজে যোগাযোগ করো। দুই ধাপের যাচাই (টু-ফ্যাক্টর) চালু রাখলে পাসওয়ার্ড চুরি হলেও অ্যাকাউন্ট সহজে খোলা যায় না।", "If in doubt, don't tap the link. Contact the organisation yourself through its official app or the number on your card. With two-step verification on, a stolen password alone won't easily open your account.")}},

      {id: "phishCatch", type: "game", game: "catch", need: 5, tag: b("খেলা", "Game"),
        h: b("ফিশিংয়ের লক্ষণ ধরো!", "Catch the signs of phishing!"),
        how: b("ওপর থেকে মেসেজের টুকরো পড়ছে। যেগুলো ফিশিংয়ের লক্ষণ, শুধু সেগুলোতে চাপ দাও। ৫টা ধরলেই জয়!", "Pieces of messages are falling. Tap only the ones that are signs of phishing. Catch 5 to win!"),
        target: b("ফিশিংয়ের লক্ষণ", "Signs of phishing"),
        items: [
          {t: b("\"আপনার ওটিপি কোডটা আমাদের পাঠান\"", "\"Send us your OTP code\""), ok: true},
          {t: b("\"১ ঘণ্টার মধ্যে না করলে অ্যাকাউন্ট বন্ধ\"", "\"Act within 1 hour or your account closes\""), ok: true},
          {t: b("free-gift-bd.xyz লিংক", "A free-gift-bd.xyz link"), ok: true},
          {t: b("\"লটারিতে ৫০ লাখ টাকা জিতেছেন\"", "\"You've won 5 million taka in a lottery\""), ok: true},
          {t: b("অচেনা নম্বর থেকে \"আমি তোমার মামা, জরুরি টাকা পাঠাও\"", "An unknown number: \"I'm your uncle, send money urgently\""), ok: true},
          {t: b("\"পাসওয়ার্ড দিন, পুরস্কার পাবেন\"", "\"Enter your password to claim a prize\""), ok: true},
          {t: b("স্কুলের অফিশিয়াল পেজে পরীক্ষার রুটিন", "The exam routine on the school's official page"), ok: false},
          {t: b("নিজে খোলা অ্যাপে বিল পরিশোধের রসিদ", "A bill receipt in an app you opened yourself"), ok: false},
          {t: b("বন্ধুর মুখে শোনা ক্লাসের সময় বদল", "A friend telling you the class time changed"), ok: false},
          {t: b("পাসওয়ার্ড বদলের পর নিজের পাঠানো নিশ্চিতকরণ", "A confirmation after you changed your own password"), ok: false}
        ],
        tnote: b("খেলার পর শিক্ষার্থীদের জিজ্ঞেস করুন, তাদের পরিবারের কেউ এমন মেসেজ পেয়েছেন কি না, তখন কী করেছিলেন।", "After the game, ask whether anyone in their family has had a message like this and what they did.")},

      {id: "bet", type: "choice", tag: b("কী করবে?", "What would you do?"),
        h: b("১০০ টাকায় ১০ হাজার?", "Ten thousand for a hundred?"),
        p: b("খেলা দেখার সময় একটা বিজ্ঞাপন: \"বেটিং অ্যাপে ১০০ টাকা দাও, ঠিক দল বাছলে ১০,০০০ টাকা! প্রথমবার বোনাস।\" বন্ধু রিয়াদ বলছে, সে নাকি দুবার জিতেছে।", "During a match an advert pops up: \"Put 100 taka in this betting app, pick the right team and win 10,000! Bonus on your first bet.\" Your friend Riyad says he has won twice."),
        q: b("তুমি কী করবে?", "What do you do?"),
        opts: [
          {t: b("একবার ছোট করে চেষ্টা করে দেখব", "Try it once, with a small amount"), s: 0,
            res: b("এই অ্যাপগুলো শুরুতে জিততে দেয়, যাতে তুমি বারবার ফিরে আসো। হিসাব এমনভাবে বানানো যে শেষ পর্যন্ত লাভ হয় অ্যাপ মালিকের। অনেকে এভাবে ধার করে, পরিবারের টাকা নেয় আর আসক্ত হয়ে পড়ে।", "These apps let you win at first so you keep coming back. The maths is built so the owner wins in the end. Many people end up borrowing, taking family money and getting hooked.")},
          {t: b("খেলব না, রিয়াদকেও ঝুঁকিটা বুঝিয়ে বলব", "Not play, and explain the risk to Riyad too"), s: 2,
            res: b("ঠিক সিদ্ধান্ত। বাংলাদেশে জুয়া আইনত নিষিদ্ধ, অনলাইনেও। এসব অ্যাপে টাকা দিলে আইনের ঝামেলার সাথে ব্যাংক বা মোবাইল অ্যাকাউন্টের তথ্য চুরির ভয়ও থাকে। রিয়াদ যদি নিয়মিত খেলে, কোনো বড়কে জানানো দরকার।", "Good call. Gambling is illegal in Bangladesh, online too. Putting money in these apps risks trouble with the law and theft of your bank or mobile account details. If Riyad plays often, an adult needs to know.")},
          {t: b("অ্যাপটা ডাউনলোড করে রাখব, পরে ভাবব", "Download the app and decide later"), s: 1,
            res: b("এমন অ্যাপ নামালেই অনেক সময় ফোনের তথ্য চেয়ে নেয় আর বারবার লোভনীয় নোটিফিকেশন পাঠায়। না নামানোই নিরাপদ।", "Just installing such an app often lets it collect phone data and send tempting notifications. It's safer not to install it at all.")}
        ]},

      {id: "mediaLit", type: "lesson", tag: b("মিডিয়া লিটারেসি", "Media literacy"),
        h: b("খবরটা শেয়ার করার আগে পাঁচ প্রশ্ন", "Five questions before you share a story"),
        p: b("**মিডিয়া লিটারেসি** মানে খবর, ছবি বা ভিডিও দেখে বুঝতে পারা কে বানিয়েছে, কেন বানিয়েছে আর কতটা বিশ্বাস করা যায়। এখন এআই দিয়ে বানানো নকল ছবি বা কণ্ঠও (ডিপফেক) দেখা যায়, তাই এই দক্ষতা আগের চেয়ে বেশি দরকার।",
          "**Media literacy** means looking at a story, photo or video and working out who made it, why, and how far to trust it. Fake photos and even voices made with AI (deepfakes) are around now, so this skill matters more than ever."),
        pts: [
          b("**কে বলছে?** পরিচিত সংবাদমাধ্যম না নাম-পরিচয়হীন পেজ?", "**Who's saying it?** A known news outlet or a nameless page?"),
          b("**কবে?** পুরোনো ছবি অনেক সময় নতুন খবর বলে চালানো হয়।", "**When?** Old photos are often passed off as new news."),
          b("**আর কে বলছে?** বড় খবর হলে একাধিক নির্ভরযোগ্য সূত্রে থাকবে।", "**Who else says so?** Real big news appears in several reliable sources."),
          b("**ছবিটা আসল?** ছবি দিয়ে গুগল লেন্সের মতো উল্টো খোঁজ করলে আগের ব্যবহার ধরা পড়ে।", "**Is the photo real?** A reverse image search, such as with Google Lens, shows where it was used before."),
          b("**আমার রাগ বা ভয় হচ্ছে কেন?** খুব রাগ বা ভয় জাগানো খবর থেমে যাচাই করার সংকেত।", "**Why am I angry or scared?** A story that stirs strong anger or fear is a signal to stop and check.")
        ],
        box: {t: b("যাচাই করতে না পারলে শেয়ার করবে না। ভুল খবর ছড়ালে মানুষের ক্ষতি হয়, আর আইনেও শাস্তি হতে পারে।", "If you can't check it, don't share it. Spreading false news harms people and can be punished by law too.")}},

      {id: "newsSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("ভরসা করা যায়, নাকি আগে যাচাই?", "Trustworthy, or check first?"),
        buckets: [b("ভরসার লক্ষণ", "A sign of trust"), b("আগে যাচাই করো", "Check first")],
        items: [
          {t: b("একাধিক পরিচিত সংবাদমাধ্যমে একই খবর", "The same story in several known outlets"), b: 0},
          {t: b("খবরে তারিখ আর প্রতিবেদকের নাম আছে", "The story has a date and a reporter's name"), b: 0},
          {t: b("সরকারি ওয়েবসাইটে (gov.bd) দেওয়া নোটিশ", "A notice on a government website (gov.bd)"), b: 0},
          {t: b("\"সবাইকে শেয়ার করুন, নইলে বিপদ!\"", "\"Share with everyone or something bad will happen!\""), b: 1},
          {t: b("নাম-পরিচয়হীন পেজের ঝাপসা ভিডিও", "A blurry video from a nameless page"), b: 1},
          {t: b("শিরোনাম পুরো বড় হাতের আর ভরা বিস্ময়চিহ্নে", "A headline in capitals, full of exclamation marks"), b: 1},
          {t: b("বিখ্যাত কারও মুখে অদ্ভুত কথা, কোথাও আর নেই", "A famous person saying something odd, found nowhere else"), b: 1, why: b("এমন ভিডিও এআই দিয়ে বানানো ডিপফেক হতে পারে।", "A video like this may be an AI-made deepfake.")}
        ]},

      {id: "lawRace", type: "game", game: "race", secs: 12, tag: b("খেলা", "Game"),
        h: b("সাইবার আইন আর নিরাপত্তার রেস", "Cyber law and safety race"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে।", "Read each statement and say quickly whether it's true or false. You have three hearts."),
        qs: [
          {t: b("অনুমতি ছাড়া অন্যের অ্যাকাউন্টে ঢোকা অপরাধ।", "Getting into someone else's account without permission is a crime."), a: true},
          {t: b("মজা করে বন্ধুর ছবি বিকৃত করে ছড়ালে কোনো সমস্যা নেই।", "Editing a friend's photo as a joke and spreading it is fine."), a: false, why: b("এটা হয়রানি, আইনেও শাস্তিযোগ্য হতে পারে।", "It's harassment and can be punished by law.")},
          {t: b("আসল ব্যাংক কখনো ফোনে পিন জানতে চায় না।", "A real bank never asks for your PIN on the phone."), a: true},
          {t: b("অনলাইনে হুমকি পেলে চুপ থাকাই সবচেয়ে ভালো।", "If threatened online, it's best to stay quiet."), a: false, why: b("প্রমাণ রেখে বড়কে জানাও, দরকারে পুলিশে বা ৯৯৯-এ।", "Keep evidence and tell an adult, or the police or 999 if needed.")},
          {t: b("দুই ধাপের যাচাই অ্যাকাউন্টকে বেশি নিরাপদ রাখে।", "Two-step verification keeps an account safer."), a: true},
          {t: b("বাংলাদেশে অনলাইন জুয়া বৈধ।", "Online gambling is legal in Bangladesh."), a: false, why: b("জুয়া আইনত নিষিদ্ধ।", "Gambling is illegal.")},
          {t: b("যাচাই না করা খবর শেয়ার না করাই ভালো।", "It's best not to share news you haven't checked."), a: true},
          {t: b("ডিপফেক হলো এআই দিয়ে বানানো নকল ছবি, ভিডিও বা কণ্ঠ।", "A deepfake is a fake photo, video or voice made with AI."), a: true}
        ],
        tnote: b("বাংলাদেশের সাইবার আইনের নাম আর ধারা নতুন বইয়ে যেভাবে দেওয়া, ক্লাসে সেভাবেই বলুন; আইন সম্প্রতি বদলেছে।", "Name Bangladesh's cyber law and its sections in class exactly as the new book gives them; the law has changed recently.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("ভুয়া মেসেজ বা ওয়েবসাইট দিয়ে পাসওয়ার্ড চুরির কৌশলকে কী বলে?", "What is the trick of stealing passwords with a fake message or website called?"),
            o: [b("ফিশিং", "Phishing"), b("ক্লাউডিং", "Clouding"), b("স্ট্রিমিং", "Streaming"), b("ব্রাউজিং", "Browsing")], a: 0,
            why: b("টোপ দিয়ে মাছ ধরার মতো, তাই নাম ফিশিং।", "Like fishing with bait, hence the name.")},
          {q: b("কোনো খবর শেয়ার করার আগে প্রথমে কী দেখা উচিত?", "What should you check first before sharing a story?"),
            o: [b("কতজন লাইক দিয়েছে", "How many likes it has"), b("খবরের সূত্র আর তারিখ", "Its source and date"), b("ছবিটা কতটা সুন্দর", "How nice the photo is"), b("শিরোনাম কতটা বড়", "How big the headline is")], a: 1,
            why: b("লাইক দেখে সত্য-মিথ্যা বোঝা যায় না।", "Likes don't tell you whether it's true.")},
          {q: b("এআই দিয়ে বানানো কারও নকল ভিডিও বা কণ্ঠকে কী বলে?", "What is a fake video or voice of someone made with AI called?"),
            o: [b("ব্লগ", "Blog"), b("ডিপফেক", "Deepfake"), b("পডকাস্ট", "Podcast"), b("মিম", "Meme")], a: 1,
            why: b("ডিপ লার্নিং দিয়ে বানানো নকল, তাই ডিপফেক।", "A fake made with deep learning, hence deepfake.")},
          {q: b("কম্পিউটারের অপ্রয়োজনীয় প্রোগ্রাম সঠিকভাবে সরানোর উপায় কোনটি?", "What is the proper way to remove an unused program?"),
            o: [b("ফোল্ডার ডিলিট করা", "Deleting its folder"), b("আনইনস্টল করা", "Uninstalling it"), b("শর্টকাট মুছে ফেলা", "Deleting the shortcut"), b("রিস্টার্ট করা", "Restarting")], a: 1,
            why: b("আনইনস্টল প্রোগ্রামের ফাইল, সেটিংস, সার্ভিস আর শর্টকাট সব সরায়।", "Uninstalling removes the program's files, settings, services and shortcuts.")},
          {q: b("ভুয়া ওয়েবসাইট বা মেসেজ দিয়ে পাসওয়ার্ড হাতিয়ে নেওয়াকে কী বলে?", "What is tricking someone into giving a password through a fake site or message called?"),
            o: [b("হ্যাকিং", "Hacking"), b("স্প্যামিং", "Spamming"), b("ফিশিং", "Phishing"), b("পাইরেসি", "Piracy")], a: 2,
            why: b("ফিশিংয়ে টোপ ফেলে তথ্য আদায় করা হয়।", "Phishing uses bait to get information out of you.")},
          {q: b("যে ম্যালওয়্যার ফাইল তালাবদ্ধ করে মুক্তিপণ চায়, তাকে কী বলে?", "What do we call malware that locks files and demands a ransom?"),
            o: [b("ওয়ার্ম", "Worm"), b("র‍্যানসমওয়্যার", "Ransomware"), b("ট্রোজান", "Trojan"), b("স্পাইওয়্যার", "Spyware")], a: 1,
            why: b("র‍্যানসম মানে মুক্তিপণ।", "A ransom is money demanded to release something.")},
          {q: b("শক্তিশালী পাসওয়ার্ডের বৈশিষ্ট্য—", "Features of a strong password:"),
            st: [b("অন্তত ১২ অক্ষর লম্বা", "at least 12 characters long"), b("নিজের জন্মসাল দিয়ে তৈরি", "built from your birth year"), b("প্রতিটি অ্যাকাউন্টে আলাদা", "different for every account")],
            o: I2, a: 1, why: b("জন্মসাল অনুমান করা সহজ, তাই ii ভুল।", "A birth year is easy to guess, so ii is wrong.")},
          {q: b("ট্রাবলশুটিংয়ের সঠিক নিয়ম কোনটি?", "Which is a correct troubleshooting rule?"),
            o: [b("প্রথমেই দামি যন্ত্রাংশ বদলানো", "Replace expensive parts first"), b("একসাথে অনেক কিছু বদলানো", "Change many things at once"), b("সহজ ও বিনা খরচের পরীক্ষা আগে করা", "Do simple, free checks first"), b("উইন্ডোজ নতুন করে ইনস্টল করা", "Reinstall Windows")], a: 2,
            why: b("সহজ পরীক্ষায় বেশিরভাগ সমস্যা ধরা পড়ে, সময় আর টাকা বাঁচে।", "Simple checks catch most problems and save time and money.")},
          {q: b("পাইরেটেড সফটওয়্যার ব্যবহারের ঝুঁকি—", "Risks of using pirated software:"),
            st: [b("ম্যালওয়্যার আক্রমণের আশঙ্কা", "a chance of malware"), b("নিরাপত্তা আপডেট না পাওয়া", "no security updates"), b("আইনি ঝামেলা", "legal trouble")],
            o: I2, a: 3, why: b("তিনটিই পাইরেসির ঝুঁকি।", "All three are risks of piracy.")},
          {q: b("অনলাইনে কেউ হুমকি দিলে প্রথম করণীয় কোনটি?", "What should you do first if someone threatens you online?"),
            o: [b("পাল্টা হুমকি দেওয়া", "Threaten them back"), b("সব মেসেজ মুছে ফেলা", "Delete all the messages"), b("উত্তর না দিয়ে প্রমাণ রাখা ও বড় কাউকে জানানো", "Don't reply, keep evidence and tell an adult"), b("চুপ করে থাকা", "Keep quiet")], a: 2,
            why: b("মেসেজ মুছলে প্রমাণ হারায়, পাল্টা হুমকিতে বিপদ বাড়ে।", "Deleting loses evidence, and threatening back makes it worse.")},
          {q: b("রাফি রোজ রাত ৩টা পর্যন্ত গেম খেলে। এর সম্ভাব্য প্রভাব—", "Rafi plays games until 3 am every night. Likely effects:"),
            st: [b("ঘুমের অভাবে মনোযোগ কমা", "less focus from lack of sleep"), b("পরীক্ষার ফল খারাপ হওয়া", "worse exam results"), b("চোখের ক্লান্তি", "tired eyes")],
            o: I2, a: 3, why: b("অতিরিক্ত গেম ঘুম, পড়া আর শরীর সবকিছুতে প্রভাব ফেলে।", "Too much gaming affects sleep, study and health.")}
        ],
        tnote: b("প্রজেক্টরে একটা করে প্রশ্ন দেখান। ক্লাস আঙুল তুলে উত্তর দেবে: ক হলে এক আঙুল, খ হলে দুই, গ হলে তিন, ঘ হলে চার।", "Show one question at a time and let the class answer by holding up fingers for ক, খ, গ, ঘ.")},

      {id: "cq", type: "cq", h: b("নীলার ধীর ল্যাপটপ", "Nila's slow laptop"),
        stem: [b("নীলা একটা ওয়েবসাইট থেকে একটি জনপ্রিয় গেমের ক্র্যাক করা সংস্করণ নামিয়ে ইনস্টল করে। কয়েকদিন পর তার ল্যাপটপ খুব ধীর হয়ে যায়, ব্রাউজারে বারবার বিজ্ঞাপন ভেসে ওঠে, আর তার ফেসবুক থেকে বন্ধুদের কাছে অদ্ভুত লিংক যেতে থাকে। বিরক্ত হয়ে সে গেমের ফোল্ডারটি ডিলিট করে দেয়, কিন্তু সমস্যা থেকেই যায়।",
          "Nila downloads and installs a cracked version of a popular game from a website. A few days later her laptop becomes very slow, ads keep popping up in the browser, and strange links start going from her Facebook to her friends. Annoyed, she deletes the game's folder, but the problems remain.")],
        parts: [
          {lv: "k", m: 1, q: b("ম্যালওয়্যার কী?", "What is malware?"), ans: b("ম্যালওয়্যার হলো কম্পিউটার বা তথ্যের ক্ষতি করার জন্য তৈরি যেকোনো প্রোগ্রাম, যেমন ভাইরাস, ওয়ার্ম, ট্রোজান বা র‍্যানসমওয়্যার।", "Malware is any program made to harm a computer or its data, such as a virus, worm, trojan or ransomware.")},
          {lv: "u", m: 2, q: b("ফোল্ডার ডিলিট করার পরও নীলার সমস্যা থেকে গেল কেন? ব্যাখ্যা করো।", "Why did Nila's problems remain after she deleted the folder? Explain."),
            ans: b("ডিলিট শুধু প্রোগ্রামের মূল ফোল্ডার মোছে। ক্র্যাকের সাথে আসা ম্যালওয়্যার অন্য জায়গায় ফাইল রাখে, ব্যাকগ্রাউন্ডে চলে, আর ব্রাউজারে এক্সটেনশন বসায়। এগুলো ডিলিটে সরে না, তাই সমস্যা থেকে যায়।", "Deleting removes only the program's main folder. Malware that came with the crack keeps files elsewhere, runs in the background and installs browser extensions. Deleting doesn't touch these, so the problems stay."),
            pts: [b("ডিলিট সব অংশ সরায় না", "Deleting doesn't remove every part"), b("ম্যালওয়্যার অন্য জায়গায় ও ব্যাকগ্রাউন্ডে থাকে", "Malware lives elsewhere and in the background")]},
          {lv: "a", m: 3, q: b("নীলার ল্যাপটপ ঠিক করতে ধাপগুলো সাজিয়ে লেখো।", "Write the steps Nila should follow to fix her laptop, in order."),
            ans: [b("১. ইন্টারনেট বিচ্ছিন্ন করবে যাতে আর লিংক না ছড়ায়। ২. Settings থেকে গেম ও অচেনা প্রোগ্রাম আনইনস্টল করবে। ৩. ব্রাউজারের অচেনা এক্সটেনশন সরাবে। ৪. হালনাগাদ অ্যান্টিভাইরাস দিয়ে পুরো স্ক্যান করবে।", "1. Disconnect from the internet so no more links spread. 2. Uninstall the game and unknown programs from Settings. 3. Remove unknown browser extensions. 4. Run a full scan with up-to-date antivirus."),
              b("৫. অন্য নিরাপদ ডিভাইস থেকে ফেসবুকের পাসওয়ার্ড বদলাবে ও 2FA চালু করবে। ৬. বন্ধুদের জানাবে যেন লিংকে না চাপে।", "5. From another safe device, change her Facebook password and turn on 2FA. 6. Warn friends not to click the links.")],
            pts: [b("সংযোগ বিচ্ছিন্ন ও আনইনস্টল", "Disconnect and uninstall"), b("স্ক্যান ও এক্সটেনশন সরানো", "Scan and remove extensions"), b("পাসওয়ার্ড বদল ও বন্ধুদের সতর্ক করা", "Change password and warn friends")]},
          {lv: "h", m: 4, q: b("\"টাকা না থাকলে পাইরেটেড সফটওয়্যার ব্যবহার করা যুক্তিসংগত\"—নীলার ঘটনার আলোকে উক্তিটির যথার্থতা বিশ্লেষণ করো।", "\"If you have no money, using pirated software is reasonable.\" Analyse this claim in the light of Nila's case."),
            ans: [b("উক্তিটি যথার্থ নয়। প্রথমত, নীলার ঘটনা দেখায় ক্র্যাক করা সফটওয়্যার প্রায়ই ম্যালওয়্যার নিয়ে আসে; \"বিনামূল্যের\" গেমের দাম দিতে হলো ধীর কম্পিউটার আর হ্যাক হওয়া অ্যাকাউন্টে, যা বন্ধুদেরও ঝুঁকিতে ফেলল।", "The claim doesn't hold. First, Nila's case shows cracked software often brings malware; the \"free\" game was paid for with a slow computer and a hacked account that put her friends at risk too."),
              b("দ্বিতীয়ত, পাইরেসি বেআইনি এবং নির্মাতাদের প্রতি অন্যায়। তৃতীয়ত, টাকা না থাকলেও উপায় আছে: বিনামূল্যের বৈধ গেম ও সফটওয়্যার (যেমন LibreOffice, GIMP) বা নির্মাতার ফ্রি সংস্করণ। তাই আর্থিক সমস্যা পাইরেসির যুক্তি হতে পারে না।", "Second, piracy is illegal and unfair to the makers. Third, there are options without money: free legal games and software (such as LibreOffice, GIMP) or a maker's free edition. So lack of money doesn't justify piracy.")],
            pts: [b("নিরাপত্তার ঝুঁকি (নীলার ঘটনা থেকে)", "Security risk (from Nila's case)"), b("আইনি ও নৈতিক দিক", "Legal and moral side"), b("বিনামূল্যের বৈধ বিকল্প", "Free legal alternatives"), b("স্পষ্ট সিদ্ধান্ত", "A clear conclusion")]}
        ],
        tnote: b("সৃজনশীল প্রশ্নের নম্বর বিভাজন: জ্ঞান ১, অনুধাবন ২, প্রয়োগ ৩, উচ্চতর দক্ষতা ৪। শিক্ষার্থীরা নিজের উত্তর লিখে নমুনা উত্তরের সাথে মিলিয়ে নিজে নম্বর দেবে।", "Marks: knowledge 1, understanding 2, application 3, higher skills 4. Students write their answer, compare it with the model answer and mark themselves.")},

      {id: "end", type: "end"}
    ]
  };
})();
