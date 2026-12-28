/* Class 8, Chapter 1: Why ICT matters.
   2027 additions (robots, IoT, smart home, AI) built from news reports of the book's plan; check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["8-1"] = {
    cls: "8", n: 1, mins: 90,
    title: b("তথ্য ও যোগাযোগ প্রযুক্তির গুরুত্ব", "Why ICT matters"),
    blurb: b("পৃথিবী কীভাবে একটা গ্রামের মতো কাছে এল, আইসিটি কী কী নতুন কাজ আর পেশা তৈরি করল, ফ্রিল্যান্সিং, রোবট, আইওটি, স্মার্ট হোম আর এআই, আর এই পরিবর্তনে তোমার প্রস্তুতি।", "How the world became as close as a village, the new jobs and careers ICT has created, freelancing, robots, IoT, smart homes and AI, and how you can get ready for the change."),
    outcomes: [
      b("বিশ্বগ্রাম ধারণা ব্যাখ্যা করতে পারবে", "Explain the idea of the global village"),
      b("অর্থনীতি ও কর্মসংস্থানে আইসিটির ভূমিকা বলতে পারবে", "Describe ICT's role in the economy and jobs"),
      b("আইসিটিনির্ভর নতুন পেশা চিনতে পারবে", "Recognise new ICT-based careers"),
      b("ফ্রিল্যান্সিং ও আউটসোর্সিং কী, বলতে পারবে", "Say what freelancing and outsourcing are"),
      b("কাজের সুযোগ নিয়ে প্রতারণা চিনতে পারবে", "Recognise job scams"),
      b("রোবট, আইওটি, স্মার্ট হোম আর এআই-এর ব্যবহার বলতে পারবে", "Describe how robots, IoT, smart homes and AI are used")
    ],
    summary: [
      b("আইসিটির কারণে দূরের মানুষের সাথেও মুহূর্তে যোগাযোগ, তথ্য আর ব্যবসা চলে। পৃথিবী যেন একটা গ্রাম, একে বিশ্বগ্রাম বলে।", "Thanks to ICT, people far apart can talk, share information and trade in an instant. The world is like one village; this is called the global village."),
      b("আইসিটি পুরোনো কাজ সহজ করেছে আর নতুন পেশা তৈরি করেছে: প্রোগ্রামার, ওয়েব ডিজাইনার, গ্রাফিক ডিজাইনার, ডেটা বিশ্লেষক, ডিজিটাল মার্কেটার।", "ICT has made old jobs easier and created new careers: programmer, web designer, graphic designer, data analyst, digital marketer."),
      b("এক দেশের প্রতিষ্ঠান অন্য দেশের মানুষ দিয়ে কাজ করালে তাকে আউটসোর্সিং বলে। নিজে স্বাধীনভাবে অনলাইনে কাজ নেওয়াকে ফ্রিল্যান্সিং বলে।", "When a company gets people in another country to do work, that's outsourcing. Taking on work independently online is freelancing."),
      b("এসব কাজে দক্ষতা, ইংরেজি আর যোগাযোগের সামর্থ্য, আর সময়মতো কাজ জমা দেওয়ার অভ্যাস লাগে।", "This work needs skills, English and communication, and the habit of delivering on time."),
      b("কাজ দেওয়ার আগে টাকা চাওয়া প্রতারণার বড় লক্ষণ।", "Being asked for money before you get work is a big sign of a scam."),
      b("প্রযুক্তি কিছু পুরোনো কাজ কমিয়েও দেয়, তাই নতুন দক্ষতা শেখা চালিয়ে যেতে হয়।", "Technology also replaces some older jobs, so you have to keep learning new skills."),
      b("রোবট সেন্সর দিয়ে অনুভব করে, কন্ট্রোলার দিয়ে সিদ্ধান্ত নেয় আর মোটর দিয়ে কাজ করে। আইওটি যন্ত্র ইন্টারনেটে নিজে তথ্য পাঠায়; এআই উদাহরণ থেকে শেখে।", "A robot senses with sensors, decides with a controller and acts with motors. IoT devices send information over the internet by themselves; AI learns from examples.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: কুমিল্লা থেকে কানাডার ক্রেতার জন্য লোগো।", "First question: a logo from Cumilla for a buyer in Canada.")},
        {m: 12, t: b("বিশ্বগ্রাম; আগের আর এখনের তুলনা।", "The global village; then and now.")},
        {m: 12, t: b("নতুন পেশা; বাছাই খেলা। শিক্ষার্থীরা বড় হয়ে কী হতে চায়, জিজ্ঞেস করুন।", "New careers; the sorting game. Ask what students want to be.")},
        {m: 10, t: b("ফ্রিল্যান্সিং ও আউটসোর্সিং; ধাপ মেলানো।", "Freelancing and outsourcing; the ordering game.")},
        {m: 8, t: b("কাজের নামে প্রতারণা; সিদ্ধান্তের প্রশ্ন।", "Job scams; the decision question.")},
        {m: 14, t: b("রোবট, আইওটি, স্মার্ট হোম আর এআই। তারপর রোবটের অংশ বাছাই আর আইওটি যন্ত্র ধরার খেলা। প্রজেক্টরে দলে দলে খেলান।", "Robots, IoT, smart homes and AI. Then sorting robot parts and the catch-the-IoT game. Play it in teams on the projector.")},
        {m: 26, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("কোন কোন পুরোনো কাজ প্রযুক্তির কারণে কমে যাচ্ছে? সেই মানুষেরা কী করতে পারেন?", "Which older jobs are shrinking because of technology? What can those workers do?"),
        b("ঘরে বসে অনলাইনে কাজ করার সুবিধা আর অসুবিধা কী?", "What are the pros and cons of working online from home?"),
        b("আইসিটির কোন দক্ষতা তুমি এখন থেকেই শিখতে পারো?", "Which ICT skill could you start learning now?")
      ],
      homework: b("তোমার এলাকার এমন একজনের সাথে কথা বলো যাঁর কাজে কম্পিউটার বা মোবাইল লাগে (দোকানি, শিক্ষক, ব্যাংককর্মী, ফ্রিল্যান্সার)। আইসিটি তাঁর কাজ কীভাবে বদলেছে, তিনটা বাক্যে লেখো।", "Talk to someone local whose work uses a computer or phone (a shopkeeper, teacher, bank worker, freelancer). Write three sentences on how ICT has changed their work.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("কুমিল্লা থেকে কানাডায়", "From Cumilla to Canada"),
        p: b("কুমিল্লার মেয়ে সাদিয়া ঘরে বসে কানাডার একটা বেকারির জন্য লোগো বানায়। বেকারির মালিকের সাথে সে কখনো দেখা করেনি, তবু কাজ শেষে টাকা পায়।", "Sadia, from Cumilla, designs a logo for a bakery in Canada from her home. She has never met the bakery's owner, yet she gets paid when the job is done."),
        q: b("এটা কীভাবে সম্ভব হলো?", "How is this possible?"),
        opts: [
          {t: b("বেকারির মালিক বিমানে করে কাগজের নকশা নিয়ে গেছেন", "The owner flew the paper design home"), s: 0,
            res: b("তাঁরা কখনো দেখাই করেননি।", "They've never met.")},
          {t: b("সাদিয়া ডাকে নকশা পাঠিয়েছে", "Sadia posted the design"), s: 1,
            res: b("সম্ভব, কিন্তু অনেক দিন লাগত, আর বারবার বদলানো কঠিন হতো।", "Possible, but it would take weeks, and changes would be hard.")},
          {t: b("ইন্টারনেটে কাজ নিয়েছে, ফাইল পাঠিয়েছে, আর অনলাইনে টাকা পেয়েছে", "She took the job online, sent the files and was paid online"), s: 2,
            res: b("ঠিক। ইন্টারনেট দূরত্বকে প্রায় মুছে দিয়েছে। একে বিশ্বগ্রাম বলে। আজ দেখবে আইসিটি কীভাবে কাজ, ব্যবসা আর পেশার ধরন বদলে দিচ্ছে।", "Right. The internet has almost erased distance. This is called the global village. Today you'll see how ICT is changing work, business and careers.")}
        ]},

      {id: "village", type: "lesson", tag: b("বিশ্বগ্রাম", "The global village"),
        h: b("পৃথিবী যখন একটা গ্রাম", "When the world is one village"),
        p: b("গ্রামে সবাই সবাইকে চেনে, খবর মুহূর্তে ছড়ায়, প্রয়োজনে একে অন্যের পাশে দাঁড়ায়। আইসিটির কারণে পুরো পৃথিবী এখন এমনই কাছাকাছি। এক দেশের খেলা আরেক দেশে সরাসরি দেখা যায়, দূরের আত্মীয়ের সাথে ভিডিও কল হয়, আর অন্য মহাদেশের মানুষের সাথে ব্যবসা চলে।", "In a village everyone knows each other, news spreads instantly, and people help one another. ICT has made the whole world that close. A match in one country is watched live in another, distant relatives talk on video calls, and people trade across continents."),
        mock: {type: "table", cols: [b("কাজ", "Task"), b("আগে", "Before"), b("এখন", "Now")], rows: [
          [b("বিদেশে চিঠি", "A letter abroad"), b("দুই-তিন সপ্তাহ", "Two or three weeks"), b("ইমেইলে কয়েক সেকেন্ড", "Seconds by email")],
          [b("খবর জানা", "Getting news"), b("পরদিনের পত্রিকা", "Next day's paper"), b("ঘটার সাথে সাথে", "As it happens")],
          [b("বই কেনা", "Buying a book"), b("শহরের দোকানে যাওয়া", "A trip to a town shop"), b("অনলাইনে অর্ডার বা ই-বুক", "Order online or read an e-book")],
          [b("বিদেশি ক্রেতা", "Overseas buyers"), b("বড় কোম্পানির পক্ষেই সম্ভব", "Only for big companies"), b("ছোট উদ্যোক্তাও পারেন", "Small businesses can too")]
        ]},
        tnote: b("মনে করিয়ে দিন, বিশ্বগ্রামে গুজব আর ভুল তথ্যও একইভাবে মুহূর্তে ছড়ায়।", "Remind students that in the global village, rumours and false information also spread instantly.")},

      {id: "jobs", type: "lesson", tag: b("নতুন পেশা", "New careers"),
        h: b("আইসিটি যে কাজগুলো তৈরি করেছে", "Jobs ICT has created"),
        terms: [
          [b("প্রোগ্রামার", "Programmer"), b("কম্পিউটারের জন্য সফটওয়্যার আর অ্যাপ লেখেন।", "Writes software and apps.")],
          [b("ওয়েব ডিজাইনার", "Web designer"), b("ওয়েবসাইট দেখতে কেমন হবে আর কীভাবে চলবে, তা বানান।", "Designs how websites look and work.")],
          [b("গ্রাফিক ডিজাইনার", "Graphic designer"), b("লোগো, পোস্টার, বইয়ের প্রচ্ছদ বানান।", "Makes logos, posters and book covers.")],
          [b("ডেটা বিশ্লেষক", "Data analyst"), b("অনেক তথ্য ঘেঁটে সিদ্ধান্তের জন্য কাজের কথা বের করেন।", "Digs through data to find what helps decisions.")],
          [b("ডিজিটাল মার্কেটার", "Digital marketer"), b("অনলাইনে পণ্যের প্রচার করেন।", "Promotes products online.")],
          [b("হার্ডওয়্যার ও নেটওয়ার্ক টেকনিশিয়ান", "Hardware and network technician"), b("কম্পিউটার আর নেটওয়ার্ক ঠিক রাখেন।", "Keeps computers and networks running.")]
        ],
        p2: b("পুরোনো পেশাও বদলেছে: কৃষক অ্যাপে আবহাওয়া দেখেন, চিকিৎসক কম্পিউটারে রিপোর্ট দেখেন, শিক্ষক প্রজেক্টরে পড়ান।", "Older jobs have changed too: farmers check weather in an app, doctors read reports on a computer, teachers use projectors.")},

      {id: "jobSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন কাজ কার?", "Whose job is it?"),
        buckets: [b("প্রোগ্রামার", "Programmer"), b("গ্রাফিক ডিজাইনার", "Graphic designer"), b("ডিজিটাল মার্কেটার", "Digital marketer"), b("নেটওয়ার্ক টেকনিশিয়ান", "Network technician")],
        items: [
          {t: b("মোবাইল গেম বানানো", "Making a mobile game"), b: 0},
          {t: b("একটা দোকানের লোগো আঁকা", "Drawing a shop's logo"), b: 1},
          {t: b("অনলাইনে নতুন জুতার বিজ্ঞাপন চালানো", "Running online ads for new shoes"), b: 2},
          {t: b("অফিসের ইন্টারনেট সংযোগ ঠিক করা", "Fixing the office internet connection"), b: 3},
          {t: b("স্কুলের ফল দেখার সফটওয়্যার লেখা", "Writing software to show school results"), b: 0},
          {t: b("বইয়ের প্রচ্ছদ বানানো", "Designing a book cover"), b: 1},
          {t: b("নতুন কম্পিউটারগুলো সুইচে জোড়া লাগানো", "Connecting new computers to the switch"), b: 3}
        ]},

      {id: "free", type: "lesson", tag: b("ফ্রিল্যান্সিং", "Freelancing"),
        h: b("ঘরে বসে বিশ্বের কাজ", "Working for the world from home"),
        terms: [
          [b("আউটসোর্সিং", "Outsourcing"), b("কোনো প্রতিষ্ঠান নিজের কাজ অন্য প্রতিষ্ঠান বা অন্য দেশের মানুষকে দিয়ে করিয়ে নেয়।", "A company has another company, or people in another country, do some of its work.")],
          [b("ফ্রিল্যান্সিং", "Freelancing"), b("কোনো প্রতিষ্ঠানের স্থায়ী কর্মী না হয়ে নিজে স্বাধীনভাবে কাজ নেওয়া আর জমা দেওয়া।", "Taking on and delivering work independently, without being a permanent employee.")],
          [b("কী লাগে", "What it takes"), b("একটা কাজে ভালো দক্ষতা, ইংরেজিতে যোগাযোগ, কম্পিউটার আর ইন্টারনেট, আর সময়মতো কাজ দেওয়ার অভ্যাস।", "Real skill in one area, communicating in English, a computer and internet access, and the habit of delivering on time.")]
        ],
        box: {t: b("ফ্রিল্যান্সিং দ্রুত বড়লোক হওয়ার পথ নয়। দক্ষতা গড়তে মাসের পর মাস অনুশীলন লাগে, প্রথম দিকে কাজও কম আসে। আর অনলাইনে কাজের অ্যাকাউন্ট খুলতে সাধারণত ১৮ বছর বয়স লাগে, তাই এখন দক্ষতা শেখার সময়।", "Freelancing isn't a get-rich-quick route. Building a skill takes months of practice, and work is slow at first. And online work accounts usually need you to be 18, so now is the time to learn the skill.")}},

      {id: "steps", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("দক্ষ হওয়ার পথ", "The road to a skill"),
        p: b("রাফি বড় হয়ে ওয়েব ডিজাইনার হতে চায়। কোন ক্রমে এগোলে ভালো হয়?", "Rafi wants to be a web designer when he grows up. What order makes most sense?"),
        steps: [
          b("কম্পিউটারের মৌলিক ব্যবহার ভালো করে শেখা", "Learn basic computer use well"),
          b("ওয়েব পেজ বানানোর মূল ভাষা এইচটিএমএল শেখা", "Learn HTML, the basic language of web pages"),
          b("ছোট ছোট নিজের পেজ বানিয়ে অনুশীলন করা", "Practise by making small pages of his own"),
          b("স্কুল বা পাড়ার জন্য বিনা মূল্যে একটা সাইট বানানো", "Build a free site for his school or neighbourhood"),
          b("কাজগুলো একসাথে করে নিজের কাজের নমুনা (পোর্টফোলিও) সাজানো", "Collect the work into a portfolio")],
        after: b("নিজের বানানো কাজের নমুনাই পরে কাজ পাওয়ার সবচেয়ে বড় প্রমাণ।", "A portfolio of your own work is the best proof when you look for work later.")},

      {id: "scam", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("\"দিনে ৫০০০ টাকা আয়!\"", "\"Earn Tk 5000 a day!\""),
        mock: {type: "post", who: b("ইজি আর্নিং বিডি", "Easy Earning BD"), when: b("প্রচারিত", "Sponsored"), t: b("কোনো দক্ষতা লাগবে না! শুধু ১৫০০ টাকা রেজিস্ট্রেশন ফি দিন, প্রতিদিন বিজ্ঞাপনে ক্লিক করে আয় করুন ৫০০০ টাকা! 💰💰", "No skills needed! Just pay a Tk 1500 registration fee and earn Tk 5000 every day by clicking ads! 💰💰"), foot: b("২ হাজার লাইক · ৫০০ শেয়ার", "2K likes · 500 shares")},
        q: b("রাফির বড় ভাই এই বিজ্ঞাপন দেখে আগ্রহী। তুমি কী বলবে?", "Rafi's older brother is interested in this ad. What would you tell him?"),
        opts: [
          {t: b("এত লাইক, নিশ্চয়ই সত্যি; টাকা দিয়ে দাও", "So many likes, it must be real; pay up"), s: 0,
            res: b("লাইক কেনা যায়, আর প্রতারকেরাও প্রচারে টাকা খরচ করে।", "Likes can be bought, and scammers pay for ads too.")},
          {t: b("এটা প্রতারণার লক্ষণ; আসল কাজে আগে টাকা চায় না, আর দক্ষতা ছাড়া এত আয় হয় না", "These are signs of a scam; real work doesn't ask for money first, and no one earns that much without skills"), s: 2,
            res: b("ঠিক। কাজ দেওয়ার আগে টাকা চাওয়া, দক্ষতা ছাড়াই বিশাল আয়ের প্রতিশ্রুতি আর তাড়াহুড়ো করানো প্রতারণার সাধারণ চিহ্ন।", "Right. Asking for money before giving work, promising huge earnings with no skills, and rushing you are the usual signs of a scam.")},
          {t: b("অল্প টাকা দিয়ে দেখো কাজ হয় কি না", "Pay a little and see if it works"), s: 0,
            res: b("একবার টাকা দিলে আরও \"ফি\" চাইতে থাকবে, আর প্রথম টাকাও ফেরত আসবে না।", "Once paid, they'll keep asking for more \"fees\", and the first payment won't come back.")}
        ]},

      {id: "smartHome", type: "lesson", tag: b("স্মার্ট প্রযুক্তি", "Smart technology"),
        h: b("রোবট, আইওটি, স্মার্ট হোম আর এআই", "Robots, IoT, smart homes and AI"),
        p: b("আইসিটির সবচেয়ে নতুন পরিবর্তনগুলো ঘটছে চারটা জায়গায়। এগুলো এখন কারখানা, হাসপাতাল, খেত আর ঘরেও পৌঁছে গেছে।", "ICT's newest changes are happening in four areas. They have already reached factories, hospitals, fields and homes."),
        terms: [
          [b("রোবট", "Robot"), b("সেন্সর দিয়ে চারপাশ বোঝে, ভেতরের কন্ট্রোলার সিদ্ধান্ত নেয়, আর মোটর দিয়ে কাজ করে। পোশাক কারখানায় কাপড় কাটা, হাসপাতালে সূক্ষ্ম অস্ত্রোপচারে রোবট কাজে লাগে।", "It senses its surroundings with sensors, a controller inside decides, and motors do the work. Robots cut cloth in garment factories and help with delicate surgery in hospitals.")],
          [b("আইওটি (ইন্টারনেট অব থিংস)", "IoT (Internet of Things)"), b("সাধারণ জিনিসে সেন্সর আর ইন্টারনেট জুড়ে দেওয়া, যাতে সেগুলো নিজেরা তথ্য পাঠাতে পারে। যেমন খেতের মাটির আর্দ্রতা মাপার সেন্সর কৃষকের ফোনে খবর পাঠায়।", "Adding sensors and the internet to everyday things so they can send information by themselves. A soil sensor in a field, for example, tells the farmer's phone how wet the soil is.")],
          [b("স্মার্ট হোম", "Smart home"), b("যে বাড়ির বাতি, ফ্যান, দরজার তালা বা সিসি ক্যামেরা ফোন থেকে দেখা ও চালানো যায়, কিংবা নিজেরাই সময়মতো চালু-বন্ধ হয়।", "A home whose lights, fans, door locks or CCTV can be checked and controlled from a phone, or switch on and off by themselves on time.")],
          [b("এআই (কৃত্রিম বুদ্ধিমত্তা)", "AI (artificial intelligence)"), b("প্রচুর উদাহরণ থেকে শিখে যন্ত্র মানুষের মতো কিছু কাজ করে: কথা বোঝা, ছবি চেনা, অনুবাদ, রাস্তায় যানজট আন্দাজ।", "Machines learn from lots of examples to do some human-like jobs: understanding speech, recognising pictures, translating, predicting traffic.")]
        ],
        box: {t: b("এসব প্রযুক্তি অনেক তথ্য জমা রাখে: তুমি কোথায় যাও, কখন ঘরে থাকো। তাই স্মার্ট যন্ত্রের পাসওয়ার্ড বদলে নেওয়া আর এআই-এর উত্তর যাচাই করা জরুরি।", "These technologies store a lot of information: where you go, when you're home. So change the passwords on smart devices and check what AI tells you.")}},

      {id: "robotSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("রোবটের কোন অংশ কী করে?", "What does each part of a robot do?"),
        buckets: [b("অনুভব করে (সেন্সর)", "Senses (sensor)"), b("সিদ্ধান্ত নেয় (কন্ট্রোলার)", "Decides (controller)"), b("কাজ করে (অ্যাকচুয়েটর)", "Acts (actuator)")],
        items: [
          {t: b("ক্যামেরা", "Camera"), b: 0},
          {t: b("তাপমাত্রা সেন্সর", "Temperature sensor"), b: 0},
          {t: b("দূরত্ব মাপার সেন্সর", "Distance sensor"), b: 0},
          {t: b("মাইক্রোকন্ট্রোলার চিপ", "Microcontroller chip"), b: 1},
          {t: b("ভেতরের প্রোগ্রাম", "The program inside"), b: 1},
          {t: b("চাকা ঘোরানোর মোটর", "Wheel motor"), b: 2},
          {t: b("যান্ত্রিক হাত", "Robotic arm"), b: 2},
          {t: b("স্পিকার", "Speaker"), b: 2}
        ]},

      {id: "iotCatch", type: "game", game: "catch", need: 5, tag: b("খেলা", "Game"),
        h: b("আইওটি যন্ত্র ধরো!", "Catch the IoT devices!"),
        how: b("ওপর থেকে নানা জিনিস পড়ছে। যেগুলো ইন্টারনেটে যুক্ত হয়ে নিজে তথ্য পাঠায় বা দূর থেকে চালানো যায়, শুধু সেগুলোতে চাপ দাও। ৫টা ধরলেই জয়!", "Things are falling from the top. Tap only the ones that connect to the internet to send information or be controlled from afar. Catch 5 to win!"),
        target: b("আইওটি যন্ত্র", "IoT devices"),
        items: [
          {t: b("ফোনে ছবি পাঠানো সিসি ক্যামেরা", "CCTV that sends video to a phone"), ok: true},
          {t: b("অ্যাপ দিয়ে চালানো স্মার্ট বাতি", "Smart bulb run from an app"), ok: true},
          {t: b("খেতের মাটির আর্দ্রতা সেন্সর", "Soil moisture sensor in a field"), ok: true},
          {t: b("বাসের অবস্থান জানানো জিপিএস ট্র্যাকার", "GPS tracker showing where the bus is"), ok: true},
          {t: b("ফোনে হাঁটার হিসাব পাঠানো স্মার্টওয়াচ", "Smartwatch sending step counts to a phone"), ok: true},
          {t: b("ফোনে খবর দেওয়া স্মার্ট দরজার ঘণ্টি", "Smart doorbell that alerts a phone"), ok: true},
          {t: b("সাধারণ টর্চলাইট", "An ordinary torch"), ok: false},
          {t: b("ক্যালকুলেটর", "Calculator"), ok: false},
          {t: b("সাইকেল", "Bicycle"), ok: false},
          {t: b("দেয়ালঘড়ি", "Wall clock"), ok: false}
        ],
        tnote: b("খেলার পর জিজ্ঞেস করুন: শ্রেণিকক্ষের কোন জিনিসটাকে আইওটি যন্ত্র বানালে সবচেয়ে কাজে লাগবে, আর সেটা কী তথ্য পাঠাবে?", "After the game ask: which object in the classroom would be most useful as an IoT device, and what would it report?")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("আইওটি-এর পূর্ণরূপ কী?", "What does IoT stand for?"),
            o: [b("Internet of Things", "Internet of Things"), b("Input of Text", "Input of Text"), b("Internet of Time", "Internet of Time"), b("Index of Tools", "Index of Tools")], a: 0,
            why: b("সাধারণ জিনিস ইন্টারনেটে যুক্ত হলে তাকে আইওটি বলে।", "Everyday things joined to the internet make up the IoT.")},
          {q: b("রোবটের কোন অংশ চারপাশের তথ্য সংগ্রহ করে?", "Which part of a robot collects information about its surroundings?"),
            o: [b("মোটর", "Motor"), b("সেন্সর", "Sensor"), b("চাকা", "Wheel"), b("ব্যাটারি", "Battery")], a: 1,
            why: b("সেন্সর হলো রোবটের চোখ-কান।", "Sensors are the robot's eyes and ears.")},
          {q: b("আইসিটির কারণে পৃথিবী ছোট হয়ে আসাকে কী বলে?", "What is the world 'shrinking' because of ICT called?"),
            o: [b("ডিজিটাল বৈষম্য", "The digital divide"), b("আউটসোর্সিং", "Outsourcing"), b("বিশ্বগ্রাম", "The global village"), b("ই-বুক", "E-book")], a: 2,
            why: b("পৃথিবী যেন একটা গ্রাম।", "The world is like one village.")},
          {q: b("প্রতিষ্ঠানের স্থায়ী কর্মী না হয়ে স্বাধীনভাবে কাজ করাকে কী বলে?", "What is working independently, not as a permanent employee, called?"),
            o: [b("ফ্রিল্যান্সিং", "Freelancing"), b("পাইরেসি", "Piracy"), b("হ্যাকিং", "Hacking"), b("ব্যাকআপ", "Backup")], a: 0,
            why: b("নিজে কাজ নেন, নিজে জমা দেন।", "You take on and deliver work yourself.")},
          {q: b("লোগো আর পোস্টার কে বানান?", "Who makes logos and posters?"),
            o: [b("ডেটা বিশ্লেষক", "Data analyst"), b("গ্রাফিক ডিজাইনার", "Graphic designer"), b("নেটওয়ার্ক টেকনিশিয়ান", "Network technician"), b("প্রোগ্রামার", "Programmer")], a: 1,
            why: b("এটা নকশার কাজ।", "That's design work.")},
          {q: b("এক দেশের প্রতিষ্ঠান অন্য দেশের মানুষকে দিয়ে কাজ করালে তাকে কী বলে?", "When a company has people in another country do its work, what is it called?"),
            o: [b("ই-কমার্স", "E-commerce"), b("টেলিমেডিসিন", "Telemedicine"), b("প্লেজিয়ারিজম", "Plagiarism"), b("আউটসোর্সিং", "Outsourcing")], a: 3,
            why: b("বাইরের কাউকে দিয়ে কাজ করানো।", "Getting someone outside to do the work.")},
          {q: b("কাজের নামে প্রতারণার লক্ষণ—", "Signs of a job scam:"),
            st: [b("কাজের আগে টাকা চাওয়া", "asking for money before the work"), b("দক্ষতা ছাড়াই বিশাল আয়ের প্রতিশ্রুতি", "promising huge earnings with no skills"), b("কাজের বিস্তারিত লিখিত বিবরণ দেওয়া", "giving a detailed written description of the work")],
            o: I2, a: 0, why: b("লিখিত বিবরণ দেওয়া প্রতারণার লক্ষণ নয়, তাই iii ঠিক নয়।", "A written description isn't a scam sign, so iii is wrong.")},
          {q: b("ফ্রিল্যান্সিংয়ে কাজ পাওয়ার সবচেয়ে বড় প্রমাণ কোনটি?", "What is the best proof when looking for freelance work?"),
            o: [b("নিজের কাজের নমুনা বা পোর্টফোলিও", "A portfolio of your own work"), b("দামি ফোন", "An expensive phone"), b("অনেক বন্ধু", "Lots of friends"), b("বড় অফিস", "A big office")], a: 0,
            why: b("কাজ দেখেই ক্রেতা ভরসা পান।", "Buyers trust what they can see you've done.")},
          {q: b("প্রযুক্তির কারণে কিছু কাজ কমে গেলে কী করা উচিত?", "If technology replaces some jobs, what should people do?"),
            o: [b("প্রযুক্তি বর্জন করা", "Reject technology"), b("কিছুই না", "Nothing"), b("নতুন দক্ষতা শেখা", "Learn new skills"), b("শুধু অপেক্ষা করা", "Just wait")], a: 2,
            why: b("শেখা চালিয়ে গেলে নতুন সুযোগ আসে।", "Keep learning and new chances come.")},
          {q: b("ডেটা বিশ্লেষকের কাজ কী?", "What does a data analyst do?"),
            o: [b("কম্পিউটার মেরামত", "Repairs computers"), b("পোস্টার আঁকা", "Draws posters"), b("পণ্য বিক্রি", "Sells products"), b("তথ্য ঘেঁটে কাজের কথা বের করা", "Finds useful patterns in data")], a: 3,
            why: b("সিদ্ধান্ত নিতে সাহায্য করে।", "Helps people make decisions.")}
        ]},

      {id: "cq", type: "cq", h: b("নাসরিন আপার প্রশিক্ষণকেন্দ্র", "Nasrin's training centre"),
        stem: [b("নাসরিন আপা গ্রামে একটা ছোট প্রশিক্ষণকেন্দ্র চালান। সেখানে তরুণেরা গ্রাফিক ডিজাইন আর ওয়েব ডিজাইন শেখে। তাঁর এক ছাত্র এখন ঘরে বসে বিদেশি প্রতিষ্ঠানের জন্য কাজ করে আয় করে। অন্যদিকে গ্রামের অনেকে \"কোনো দক্ষতা ছাড়াই আয়\" বিজ্ঞাপন দেখে রেজিস্ট্রেশন ফি দিয়ে টাকা হারিয়েছেন। নাসরিন আপা বলেন, \"দক্ষতা ছাড়া অনলাইনে আয়ের কোনো সহজ পথ নেই।\"", "Nasrin runs a small training centre in her village, where young people learn graphic and web design. One of her students now earns by working from home for companies abroad. Meanwhile, several villagers lost money paying \"registration fees\" after seeing \"earn with no skills\" ads. Nasrin says, \"There's no easy way to earn online without skills.\"")],
        parts: [
          {lv: "k", m: 1, q: b("বিশ্বগ্রাম কী?", "What is the global village?"),
            ans: b("আইসিটির কারণে পৃথিবীর দূর দূরান্তের মানুষ একটা গ্রামের মতো কাছাকাছি এসে মুহূর্তে যোগাযোগ, তথ্য আদান-প্রদান আর ব্যবসা করতে পারে; এই ধারণাকে বিশ্বগ্রাম বলে।", "The global village is the idea that, thanks to ICT, people all over the world are as close as a village, able to communicate, share information and trade instantly.")},
          {lv: "u", m: 2, q: b("ফ্রিল্যান্সিংয়ে সফল হতে কী কী দক্ষতা লাগে?", "What skills does success in freelancing need?"),
            ans: b("ফ্রিল্যান্সিংয়ে সফল হতে একটা নির্দিষ্ট কাজে, যেমন ডিজাইন বা প্রোগ্রামিংয়ে, ভালো দক্ষতা লাগে। সাথে ইংরেজিতে ক্রেতার সাথে যোগাযোগের সামর্থ্য, কম্পিউটার ও ইন্টারনেট ব্যবহারের জ্ঞান, আর সময়মতো মানসম্মত কাজ জমা দেওয়ার অভ্যাস জরুরি।", "Success needs strong skill in one area, such as design or programming, plus the ability to communicate with buyers in English, comfort with computers and the internet, and the habit of delivering good work on time."),
            pts: [b("নির্দিষ্ট কাজে দক্ষতা", "Skill in one area"), b("যোগাযোগ ও সময়ানুবর্তিতা", "Communication and punctuality")]},
          {lv: "a", m: 3, q: b("নাসরিন আপার ছাত্রের আয় কীভাবে বিশ্বগ্রাম ধারণার উদাহরণ, ব্যাখ্যা করো।", "Explain how Nasrin's student's income is an example of the global village."),
            ans: b("ছাত্রটি গ্রামে নিজের ঘরে বসে থেকেও বিদেশি প্রতিষ্ঠানের কাজ করছে। ইন্টারনেটে সে কাজ পায়, ক্রেতার সাথে কথা বলে, কাজের ফাইল পাঠায় আর অনলাইনে পারিশ্রমিক পায়। হাজার কিলোমিটার দূরের প্রতিষ্ঠান আর গ্রামের তরুণের মধ্যে দূরত্ব আর বাধা হয়নি। পৃথিবী যেন একটা গ্রামের মতো কাছে এসেছে, এটাই বিশ্বগ্রাম।", "The student works for companies abroad while sitting at home in a village. Through the internet he finds work, talks to buyers, sends files and gets paid online. Thousands of kilometres between the company and a village youth are no barrier. The world has come as close as a village, which is exactly the global village."),
            pts: [b("গ্রামে বসে বিদেশি কাজ", "Foreign work from a village"), b("ইন্টারনেটে যোগাযোগ ও লেনদেন", "Communication and payment online"), b("দূরত্ব বাধা নয়", "Distance no barrier")]},
          {lv: "h", m: 4, q: b("\"দক্ষতা ছাড়া অনলাইনে আয়ের কোনো সহজ পথ নেই\" নাসরিন আপার এই উক্তিটি মূল্যায়ন করো।", "Evaluate Nasrin's statement: \"There's no easy way to earn online without skills.\""),
            ans: [b("উক্তিটি যথার্থ। তাঁর ছাত্র আয় করতে পেরেছে কারণ সে আগে প্রশিক্ষণ নিয়ে ডিজাইনের দক্ষতা অর্জন করেছে; ক্রেতা টাকা দেন কাজের মানের জন্য। অন্যদিকে যারা \"দক্ষতা ছাড়াই আয়\" বিজ্ঞাপনে টাকা দিয়েছেন, তাঁরা প্রতারিত হয়েছেন। আসল কাজ দেওয়ার আগে কেউ টাকা চায় না, আর বিজ্ঞাপনে ক্লিক করে দিনে হাজার টাকা আয়ের প্রতিশ্রুতি বাস্তবসম্মত নয়।", "The statement is right. Her student could earn because he trained first and built design skills; buyers pay for quality work. Those who paid for \"earn with no skills\" ads were cheated. Real work never asks for money first, and promises of thousands a day from clicking ads aren't realistic."),
              b("তাই অনলাইনে আয় করতে চাইলে আগে সময় নিয়ে একটা দক্ষতা শিখতে হবে, অনুশীলন করে কাজের নমুনা বানাতে হবে, আর প্রতারণার লক্ষণ চিনতে হবে। নাসরিন আপার মতো প্রশিক্ষণকেন্দ্র গ্রামের তরুণদের এই পথ দেখাতে পারে, আর সচেতনতা ছড়িয়ে প্রতারণা থেকেও বাঁচাতে পারে।", "So anyone wanting to earn online should first take time to learn a skill, build a portfolio through practice, and learn to spot scams. Training centres like Nasrin's can show village youth that path and, by spreading awareness, protect them from fraud too.")],
            pts: [b("দক্ষতার কারণে ছাত্রের সাফল্য", "Student's success from skill"), b("প্রতারণার বিশ্লেষণ", "Analysing the scam"), b("করণীয়: শেখা ও পোর্টফোলিও", "What to do: learn and build a portfolio"), b("প্রশিক্ষণ ও সচেতনতার ভূমিকা", "Role of training and awareness")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
