/* Class 9-10, Chapter 1: ICT and our Bangladesh.
   2027 additions (fourth industrial revolution, VR, AR, nanotechnology) built from news reports of the book's plan; check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["910-1"] = {
    cls: "910", n: 1, mins: 90,
    title: b("তথ্য ও যোগাযোগ প্রযুক্তি ও আমাদের বাংলাদেশ", "ICT and our Bangladesh"),
    blurb: b("দাদুর জমির কাগজ, বাবার টমেটোর দাম, অর্ধেক দামের ফোনের ফাঁদ আর ঘরে বসে আয়ের আসল-নকল। দেখো, আইসিটি কীভাবে দেশ বদলাচ্ছে।", "Grandpa's land papers, Dad's tomato price, the half-price phone trap and real versus fake online work. See how ICT is changing the country."),
    outcomes: [
      b("তথ্য ও যোগাযোগ প্রযুক্তি কী, নিজের ভাষায় বলতে পারবে", "Say in your own words what ICT is"),
      b("সরকারি সেবা অনলাইনে পাওয়ার (ই-গভর্ন্যান্স) সুবিধা ব্যাখ্যা করতে পারবে", "Explain the benefits of getting government services online (e-governance)"),
      b("শিক্ষা, স্বাস্থ্য আর কৃষিতে আইসিটির ব্যবহারের উদাহরণ দিতে পারবে", "Give examples of ICT in education, health and farming"),
      b("ই-কমার্স আর মোবাইল আর্থিক সেবা নিরাপদে ব্যবহারের নিয়ম বলতে পারবে", "Say how to use e-commerce and mobile money safely"),
      b("আইসিটিতে কাজের সুযোগ আর প্রতারণার ফাঁদ আলাদা করতে পারবে", "Tell real ICT work opportunities apart from scams"),
      b("ডিজিটাল বৈষম্য কী, আর তা কমাতে কী করা যায়, বলতে পারবে", "Say what the digital divide is and how to narrow it"),
      b("চার শিল্পবিপ্লবের মূল প্রযুক্তি ক্রম অনুযায়ী বলতে পারবে", "Name the key technology of each of the four industrial revolutions in order"),
      b("ভার্চুয়াল রিয়েলিটি, অগমেন্টেড রিয়েলিটি আর ন্যানোপ্রযুক্তির ব্যবহার উদাহরণসহ বলতে পারবে", "Give examples of how virtual reality, augmented reality and nanotechnology are used")
    ],
    summary: [
      b("আইসিটি মানে তথ্য তৈরি, রাখা, খোঁজা আর অন্যের কাছে পাঠানোর সব প্রযুক্তি: কম্পিউটার, মোবাইল, ইন্টারনেট, রেডিও-টিভি সবই।", "ICT means every technology for creating, storing, finding and sending information: computers, phones, the internet, radio and TV."),
      b("ই-গভর্ন্যান্সে সরকারি সেবা অনলাইনে মেলে। এতে সময় আর খরচ কমে, দালালের দরকার পড়ে না, কাজে স্বচ্ছতা আসে।", "E-governance puts government services online. It saves time and money, cuts out middlemen and makes the work more transparent."),
      b("শিক্ষায় অনলাইন ক্লাস ও ডিজিটাল কনটেন্ট, স্বাস্থ্যে টেলিমেডিসিন, কৃষিতে আবহাওয়া আর বাজারদরের খবর।", "Online classes and digital content in education, telemedicine in health, weather and market prices in farming."),
      b("অনলাইনে কেনাকাটায় অগ্রিম টাকা চাওয়া, অস্বাভাবিক কম দাম আর তাড়াহুড়ো, এই তিনটি সতর্ক হওয়ার চিহ্ন।", "When shopping online, advance payment, an unusually low price and pressure to hurry are three warning signs."),
      b("আসল কাজে দক্ষতা লাগে, আর টাকা কাজ শেষে আসে। কাজ পেতে আগে টাকা দিতে বললে সেটা ফাঁদ।", "Real work needs a skill, and the money comes after the work. If you must pay first to get work, it's a trap."),
      b("সবাই সমানভাবে প্রযুক্তি পায় না। বাংলা কনটেন্ট, সহজ যন্ত্র আর প্রশিক্ষণ এই ফারাক কমায়।", "Not everyone gets technology equally. Bangla content, easy devices and training narrow the gap."),
      b("প্রথম শিল্পবিপ্লব বাষ্পে, দ্বিতীয়টি বিদ্যুতে, তৃতীয়টি কম্পিউটার আর ইন্টারনেটে; চতুর্থটি চলছে এআই, আইওটি, রোবটিক্স, ভিআর আর ন্যানোপ্রযুক্তি নিয়ে।", "The first industrial revolution ran on steam, the second on electricity, the third on computers and the internet; the fourth is happening now with AI, IoT, robotics, VR and nanotechnology.")
    ],
    teacher: {
      flow: [
        {m: 5, t: b("দাদুর জমির কাগজের ঘটনা দিয়ে শুরু। ক্লাসকে ভোট দিতে বলুন, তারপর আগে-এখনের তুলনা।", "Open with Grandpa's land papers. Let the class vote, then compare before and now.")},
        {m: 15, t: b("ই-গভর্ন্যান্সের পাঠ আর অনলাইনে আবেদনের ধাপ সাজানোর খেলা।", "The e-governance lesson and the online-application ordering game.")},
        {m: 15, t: b("শিক্ষা, স্বাস্থ্য, কৃষি: পাঠ, বাছাই খেলা আর টমেটোর দামের ঘটনা।", "Education, health, farming: the lesson, the sorting game and the tomato-price situation.")},
        {m: 15, t: b("ই-কমার্স, অর্ধেক দামের ফোনের ফাঁদ, তারপর কাজের সুযোগ আর আসল-নকল বাছাই।", "E-commerce, the half-price phone trap, then work opportunities and the real-or-scam sort.")},
        {m: 10, t: b("ডিজিটাল বৈষম্য আর ভবিষ্যতের প্রযুক্তি নিয়ে আলোচনা।", "Discuss the digital divide and future technology.")},
        {m: 15, t: b("চতুর্থ শিল্পবিপ্লব: চার বিপ্লবের ছক বোর্ডে, তারপর ক্রম সাজানো আর নতুন প্রযুক্তির জোড়া মেলানো। কারও ফোনে এআর অ্যাপ থাকলে প্রজেক্টরে দেখান।", "The fourth industrial revolution: the table of four revolutions on the board, then the ordering game and the new-technology matching game. If a phone has an AR app, show it on the projector.")},
        {m: 15, t: b("বহুনির্বাচনি প্রশ্ন একসাথে, সৃজনশীল প্রশ্ন বাড়ির কাজ।", "MCQs together; the creative question as homework.")}
      ],
      discuss: [
        b("তোমার পরিবার গত এক মাসে কোন কোন কাজ মোবাইল বা ইন্টারনেটে করেছে, যা দশ বছর আগে করতে বাইরে যেতে হতো?", "In the last month, what has your family done by phone or internet that ten years ago meant going out?"),
        b("তোমার এলাকায় কারা এখনো প্রযুক্তির সুবিধা কম পায়? কেন?", "Who in your area still gets less out of technology? Why?"),
        b("ঘরে বসে আয়ের বিজ্ঞাপন দেখলে কোন প্রশ্নগুলো করবে?", "What questions would you ask when you see an earn-from-home advert?")
      ],
      homework: b("বাসার একজন বড় মানুষের সাথে বসে একটা সরকারি অনলাইন সেবা খুঁজে বের করো (যেমন জন্মনিবন্ধন যাচাই)। সাইটের ঠিকানা কীভাবে শেষ হয়েছে, আর কোন কোন ধাপ আছে, লিখে আনো। কোনো ফি দেবে না বা আবেদন জমা দেবে না। সাথে সৃজনশীল প্রশ্নটি।", "With an adult at home, find one government online service (such as checking a birth registration). Note how the site's address ends and what steps it has. Don't pay anything or submit an application. Also do the creative question.")
    },
    screens: [
      {id: "dadu", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("দাদুর জমির কাগজ লাগবে", "Grandpa needs his land papers"),
        p: b("গ্রাম থেকে দাদু ফোনে মেসেজ পাঠিয়েছেন। জমির খতিয়ানের একটা কপি লাগবে, ব্যাংক থেকে কৃষিঋণ নিতে।", "Grandpa has texted from the village. He needs a copy of his land record to get a farm loan from the bank."),
        mock: {type: "sms", from: b("দাদু", "Grandpa"), sub: b("মোবাইল", "Mobile"),
          msgs: [{t: b("দাদুভাই, খতিয়ানের কপি লাগবে। লোকে বলছে জেলা শহরে গিয়ে দালাল ধরলে তাড়াতাড়ি হবে, ২০০০ টাকা লাগবে। কী করি?", "Hey kiddo, I need a copy of the land record. People say if I go to the district town and pay a middleman it'll be quick, 2000 taka. What should I do?"), time: b("সকাল ১০:১৫", "10:15 am")}]},
        q: b("তুমি দাদুকে কী বলবে?", "What do you tell Grandpa?"),
        opts: [
          {t: b("দালালকেই টাকা দিন, ঝামেলা কম", "Pay the middleman, less hassle"), s: 0,
            res: b("দালালকে বাড়তি টাকা দেওয়ার দরকার নেই, আর ভুয়া কাগজ পাওয়ার ঝুঁকিও থাকে। এই সেবা এখন সরকারিভাবেই অনলাইনে মেলে।", "There's no need to pay a middleman extra, and there's a risk of getting fake papers. This service is now available officially online.")},
          {t: b("ছুটির দিনে আমি নিজে জেলা অফিসে গিয়ে লাইনে দাঁড়াব", "I'll go to the district office myself on a holiday and queue"), s: 1,
            res: b("এভাবেও হয়, তবে যাতায়াতে সময় আর টাকা দুটোই যাবে। আগে দেখো ঘরের কাছেই কাজটা হয় কি না।", "That works too, but it costs time and travel money. First see if it can be done close to home.")},
          {t: b("কাছের ইউনিয়ন ডিজিটাল সেন্টারে যান, অথবা আমি সরকারি ভূমি সেবার ওয়েবসাইটে আবেদন করে দিই", "Go to the nearby Union Digital Centre, or I'll apply on the government land-services website"), s: 2,
            res: b("ঠিক তাই। সরকারি নির্ধারিত ফিতে অনলাইনে আবেদন করা যায়, আর ইউনিয়ন ডিজিটাল সেন্টারের উদ্যোক্তা আবেদন করতে সাহায্য করেন। দালাল লাগে না।", "Exactly. You can apply online for the official fee, and the Union Digital Centre's operator helps with the application. No middleman needed.")}
        ],
        box: {t: b("সরকারি সেবার জন্য সবসময় সরকারি পথ খোঁজো। সরকারি ওয়েবসাইটের ঠিকানা সাধারণত **.gov.bd** দিয়ে শেষ হয়।", "Always look for the official route to a government service. Government website addresses in Bangladesh usually end in **.gov.bd**.")},
        tnote: b("ক্লাসে জিজ্ঞেস করুন: কার পরিবারে কেউ ইউনিয়ন ডিজিটাল সেন্টারে গেছেন? কী কাজে?", "Ask the class: has anyone's family been to a Union Digital Centre? What for?")},

      {id: "what", type: "lesson", tag: b("আইসিটি কী", "What ICT is"),
        h: b("তথ্য, যোগাযোগ আর প্রযুক্তি: তিনটা একসাথে", "Information, communication and technology, all together"),
        p: b("যে প্রযুক্তি দিয়ে আমরা তথ্য তৈরি করি, জমিয়ে রাখি, খুঁজে পাই আর অন্যের কাছে পাঠাই, সেটাই তথ্য ও যোগাযোগ প্রযুক্তি। কম্পিউটার, মোবাইল ফোন, ইন্টারনেট, এমনকি রেডিও আর টিভিও এর মধ্যে পড়ে।", "Any technology we use to create, store, find and send information is ICT. Computers, mobile phones, the internet, even radio and TV all count."),
        mock: {type: "table", cols: [b("কাজ", "Task"), b("আগে", "Before"), b("এখন", "Now")], rows: [
          [b("বিদ্যুৎ বিল দেওয়া", "Paying the electricity bill"), b("ব্যাংকে গিয়ে লাইনে দাঁড়ানো", "Queueing at the bank"), b("মোবাইলেই কয়েক মিনিটে", "A few minutes on the phone")],
          [b("দূরে টাকা পাঠানো", "Sending money far away"), b("মানি অর্ডার, কয়েক দিন", "A money order, several days"), b("মোবাইল আর্থিক সেবায় সাথে সাথে", "Instantly with mobile money")],
          [b("ট্রেনের টিকিট", "Train tickets"), b("স্টেশনের লম্বা লাইন", "A long queue at the station"), b("অনলাইনে বা অ্যাপে", "Online or in an app")],
          [b("পাবলিক পরীক্ষার ফল", "Public exam results"), b("স্কুলের নোটিশ বোর্ডে ভিড়", "A crowd at the school notice board"), b("এসএমএস বা ওয়েবসাইটে", "By SMS or on a website")],
          [b("বিদেশে থাকা স্বজনের সাথে কথা", "Talking to relatives abroad"), b("চিঠি, উত্তর আসতে মাস", "Letters, a month for a reply"), b("ভিডিও কলে মুখোমুখি", "Face to face on a video call")]]},
        box: {t: b("আইসিটির আসল জাদু তিনটি: **সময়** বাঁচায়, **খরচ** কমায়, আর **দূরত্ব** মুছে দেয়।", "ICT's real magic is threefold: it saves **time**, cuts **cost** and removes **distance**.")}},

      {id: "egov", type: "lesson", tag: b("ই-গভর্ন্যান্স", "E-governance"),
        h: b("অফিসে না গিয়েও সরকারি সেবা", "Government services without going to the office"),
        p: b("সরকারি সেবা ইন্টারনেট আর মোবাইলের মাধ্যমে মানুষের কাছে পৌঁছে দেওয়াকে **ই-গভর্ন্যান্স** বলে। কয়েকটা চেনা উদাহরণ:", "Delivering government services to people through the internet and mobile phones is called **e-governance**. A few familiar examples:"),
        terms: [
          [b("জন্মনিবন্ধন", "Birth registration"), b("অনলাইনে আবেদন আর নিবন্ধন যাচাই করা যায়।", "You can apply and check a registration online.")],
          [b("ই-পাসপোর্ট", "E-passport"), b("আবেদন ফর্ম অনলাইনে পূরণ করে ফি দেওয়া যায়, তারপর ছবি আর আঙুলের ছাপ দিতে অফিসে যেতে হয়।", "You fill in the form and pay the fee online, then visit the office for a photo and fingerprints.")],
          [b("ভূমি সেবা", "Land services"), b("খতিয়ানের কপি, নামজারি আর ভূমি উন্নয়ন কর অনলাইনে।", "Land record copies, mutation and land tax online.")],
          [b("আয়কর রিটার্ন", "Income tax return"), b("ঘরে বসেই অনলাইনে জমা দেওয়া যায়।", "It can be filed online from home.")],
          [b("ইউনিয়ন ডিজিটাল সেন্টার", "Union Digital Centre"), b("প্রতিটি ইউনিয়নে এমন কেন্দ্র আছে, যেখানে ইন্টারনেট না থাকা মানুষও উদ্যোক্তার সাহায্যে অনলাইন সেবা নিতে পারেন।", "Every union has one, so people without internet can use online services with the operator's help.")],
          [b("জাতীয় কল সেন্টার ৩৩৩", "National call centre 333"), b("সরকারি সেবা আর তথ্য জানতে ফোন করা যায়।", "You can call for information about government services.")]
        ],
        box: {h: b("কেন ভালো?", "Why it helps"), t: [b("**সময় বাঁচে:** অফিসে বারবার যেতে হয় না।", "**Saves time:** no repeated trips to the office."), b("**খরচ কমে:** যাতায়াত আর দালালের টাকা লাগে না।", "**Costs less:** no travel or middleman fees."), b("**স্বচ্ছতা আসে:** আবেদন কোথায় আটকে আছে, নিজেই দেখা যায়।", "**More transparent:** you can see for yourself where your application is.")]},
        tnote: b("সেবার নাম আর নম্বর সময়ের সাথে বদলাতে পারে। ক্লাসে দেখানোর আগে একবার যাচাই করে নিন।", "Service names and numbers can change over time. Check them once before showing the class.")},

      {id: "apply", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("অনলাইনে আবেদনের ঠিক ক্রম", "The right order for an online application"),
        p: b("যেকোনো সরকারি সেবায় অনলাইনে আবেদন করার ধাপগুলো এলোমেলো হয়ে গেছে। ঠিক ক্রমে সাজাও।", "The steps for applying online for any government service got mixed up. Put them in order."),
        steps: [
          b("ঠিকানা .gov.bd কি না দেখে সরকারি ওয়েবসাইট খোলো", "Open the government website, checking the address ends in .gov.bd"),
          b("ফর্মে নিজের তথ্য নির্ভুলভাবে লেখো", "Fill in your details carefully"),
          b("দরকারি কাগজের স্ক্যান বা ছবি যুক্ত করো", "Attach scans or photos of the papers needed"),
          b("সরকারি ফি অনলাইনে দাও", "Pay the official fee online"),
          b("আবেদন নম্বর লিখে বা স্ক্রিনশট নিয়ে রাখো", "Note the application number or take a screenshot"),
          b("পরে সেই নম্বর দিয়ে আবেদনের অবস্থা দেখো", "Later, use that number to check the application's status")],
        after: b("আবেদন নম্বর হারালে নিজের আবেদন খুঁজে পাওয়া কঠিন। তাই ওই ধাপটা কখনো বাদ দেবে না।", "If you lose the application number, it's hard to find your application again. Never skip that step.")},

      {id: "sectors", type: "lesson", tag: b("জীবনের নানা খাতে", "Across everyday life"),
        h: b("পড়া, চিকিৎসা আর চাষে আইসিটি", "ICT in study, health and farming"),
        terms: [
          [b("শিক্ষা", "Education"), b("অনলাইন ক্লাস, শিক্ষামূলক ভিডিও, ডিজিটাল পাঠ্যবই আর মাল্টিমিডিয়া ক্লাসরুম। গ্রামের শিক্ষার্থীও শহরের ভালো শিক্ষকের ক্লাস দেখতে পায়।", "Online classes, learning videos, digital textbooks and multimedia classrooms. A village student can watch a good teacher's class from the city.")],
          [b("স্বাস্থ্য", "Health"), b("টেলিমেডিসিনে দূরের ডাক্তারের পরামর্শ, হাসপাতালের অনলাইন সিরিয়াল, ফোনে স্বাস্থ্য পরামর্শ (স্বাস্থ্য বাতায়ন ১৬২৬৩)।", "Advice from a distant doctor by telemedicine, online hospital appointments, health advice by phone (Shasthyo Batayon 16263).")],
          [b("কৃষি", "Farming"), b("আবহাওয়ার আগাম খবর, ফসলের রোগ চেনার অ্যাপ, বাজারদর জানা আর কৃষি কল সেন্টারে (১৬১২৩) পরামর্শ।", "Early weather warnings, apps that spot crop diseases, market prices and advice from the farm call centre (16123).")],
          [b("ব্যবসা ও ব্যাংক", "Business and banking"), b("মোবাইল আর্থিক সেবা, অনলাইন ব্যাংকিং, ছোট দোকানের ফেসবুক পেজ আর ঘরে পণ্য পৌঁছে দেওয়ার সেবা।", "Mobile money, online banking, small shops' Facebook pages and home delivery.")]
        ],
        tnote: b("হেল্পলাইন নম্বরগুলো ক্লাসের আগে একবার যাচাই করে নিন।", "Check the helpline numbers once before the class.")},

      {id: "sectorSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোনটা কোন খাতে?", "Which area is it?"),
        p: b("প্রতিটি উদাহরণের নিচে ঠিক খাতটি চাপো।", "Tap the right area under each example."),
        buckets: [b("শিক্ষা", "Education"), b("স্বাস্থ্য", "Health"), b("কৃষি", "Farming"), b("ব্যবসা", "Business")],
        items: [
          {t: b("ঘূর্ণিঝড়ের আগে জেলেদের মোবাইলে সতর্কবার্তা", "A cyclone warning on fishermen's phones"), b: 2, why: b("মাছ ধরা আর চাষ, দুটোই কৃষি খাতের অংশ।", "Fishing, like crop farming, is part of agriculture.")},
          {t: b("ভিডিও কলে উপজেলার রোগী শহরের ডাক্তার দেখান", "A rural patient sees a city doctor on video call"), b: 1},
          {t: b("ইউটিউবে ত্রিকোণমিতির ক্লাস দেখে বাড়ির কাজ", "Doing homework after a trigonometry class on YouTube"), b: 0},
          {t: b("দর্জি দোকানের ফেসবুক পেজে অর্ডার নেওয়া", "A tailor's shop taking orders on its Facebook page"), b: 3},
          {t: b("ফসলের পাতার ছবি তুলে অ্যাপে রোগ চেনা", "Photographing a leaf so an app can identify the disease"), b: 2},
          {t: b("অনলাইনে হাসপাতালের সিরিয়াল নেওয়া", "Booking a hospital appointment online"), b: 1},
          {t: b("মাল্টিমিডিয়া প্রজেক্টরে স্কুলের ক্লাস", "A school class on a multimedia projector"), b: 0},
          {t: b("মোবাইলে দোকানের মালামালের দাম পরিশোধ", "Paying a supplier by phone"), b: 3}
        ]},

      {id: "tomato", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("বাবার টমেটোর ঠিক দাম কত?", "What's a fair price for Dad's tomatoes?"),
        p: b("বাবা এবার ভালো টমেটো ফলিয়েছেন। পাইকার এসে বলছে কেজি ১৫ টাকা, এর বেশি কেউ দেবে না। বাবা নিশ্চিত নন।", "Dad grew good tomatoes this year. A wholesaler says 15 taka a kilo, and nobody will pay more. Dad isn't sure."),
        q: b("তুমি বাবাকে কী পরামর্শ দেবে?", "What do you suggest to Dad?"),
        opts: [
          {t: b("পাইকার যা বলছে মেনে নিন, সে তো বাজার চেনে", "Accept the wholesaler's price, he knows the market"), s: 0,
            res: b("একজনের কথায় দাম ঠিক হয় না। হয়তো বাজারে দাম এর দ্বিগুণ। আগে নিজে যাচাই করা দরকার।", "One person's word doesn't set the price. The market price might be double. Check for yourself first.")},
          {t: b("টমেটো রেখে দিন, দাম বাড়লে বেচবেন", "Keep the tomatoes and sell when the price rises"), s: 0,
            res: b("টমেটো কয়েক দিনেই পচে যায়। না জেনে অপেক্ষা করলে পুরো ফসলই নষ্ট হতে পারে।", "Tomatoes rot within days. Waiting without knowing could lose the whole crop.")},
          {t: b("মোবাইলে আজকের বাজারদর দেখি, কৃষি কল সেন্টারে ফোন করি, আর আশপাশের হাটের দাম জেনে তারপর ঠিক করি", "Check today's market price on the phone, call the farm call centre, find out prices at nearby markets, then decide"), s: 2,
            res: b("একদম ঠিক। ঠিক তথ্য হাতে থাকলে দরদাম করা যায়। আইসিটি কৃষককে ঠকে যাওয়া থেকে বাঁচায়।", "Spot on. With the right information you can bargain. ICT keeps farmers from being cheated.")}
        ],
        box: {t: b("তথ্যই শক্তি। যে বেশি জানে, দরদামে সে-ই এগিয়ে থাকে।", "Information is power. Whoever knows more has the upper hand when bargaining.")}},

      {id: "ecom", type: "lesson", tag: b("ই-কমার্স", "E-commerce"),
        h: b("অনলাইনে কেনাবেচা আর মোবাইলে টাকা", "Buying and selling online, and money on your phone"),
        p: b("ইন্টারনেটে পণ্য বা সেবা কেনাবেচাকে **ই-কমার্স** বলে। মোবাইল নম্বর দিয়েই টাকা পাঠানো, বিল দেওয়া আর কেনাকাটা করা যায় **মোবাইল আর্থিক সেবায় (MFS)**। এতে গ্রামের কারিগরও সারা দেশে পণ্য বেচতে পারেন।", "Buying and selling goods or services online is **e-commerce**. With **mobile financial services (MFS)** you can send money, pay bills and shop using just a phone number. A village craftsperson can sell across the country."),
        pts: [
          b("**পরিচিত আর রিভিউ আছে এমন** বিক্রেতার কাছ থেকে কেনো।", "**Buy from known sellers with reviews.**"),
          b("সম্ভব হলে **পণ্য হাতে পেয়ে দাম দাও** (ক্যাশ অন ডেলিভারি)।", "Where possible, **pay when the item arrives** (cash on delivery)."),
          b("**অস্বাভাবিক কম দাম** দেখলে আগে সন্দেহ করো।", "**Be suspicious of a price that's unusually low.**"),
          b("**PIN আর OTP** কাউকে দেবে না, বিক্রেতাকেও না।", "**Never give your PIN or OTP** to anyone, not even the seller."),
          b("ঠকে গেলে লেনদেনের প্রমাণ রেখে **বড় কাউকে জানাও** আর ওয়ালেটের অফিসিয়াল হেল্পলাইনে জানাও।", "If you're cheated, keep proof of the payment, **tell an adult** and report it to the wallet's official helpline.")
        ]},

      {id: "phone", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("অর্ধেক দামে নতুন ফোন!", "A new phone at half price!"),
        p: b("ফেসবুকে স্ক্রল করতে গিয়ে এই পোস্টটা চোখে পড়ল। তোমার পুরোনো ফোনটা অনেক দিন ধরেই ঝামেলা করছে।", "This post appears while you're scrolling Facebook. Your old phone has been playing up for ages."),
        mock: {type: "post", who: b("মেগা গ্যাজেট অফার ২৪", "Mega Gadget Offer 24"), when: b("প্রচারিত", "Sponsored"),
          t: b("🔥 মাত্র আজকের জন্য! নতুন স্মার্টফোন বাজারদরের অর্ধেক দামে, মাত্র ৯,৯৯৯ টাকা! স্টক শেষ হওয়ার আগে ইনবক্স করুন। অর্ডার কনফার্ম করতে ২,০০০ টাকা অগ্রিম পাঠান।", "🔥 Today only! A new smartphone at half the market price, just 9,999 taka! Message us before stock runs out. Send 2,000 taka in advance to confirm your order."),
          img: b("[একটা চকচকে ফোনের ছবি]", "[a shiny phone photo]"), foot: b("পেজ খোলা হয়েছে ৩ দিন আগে · ২১টি রিভিউ, সবগুলো একই দিনে", "Page created 3 days ago · 21 reviews, all on the same day")},
        q: b("তুমি কী করবে?", "What do you do?"),
        opts: [
          {t: b("এখনই ২,০০০ টাকা পাঠিয়ে দিই, নইলে অফার শেষ", "Send the 2,000 taka now before the offer ends"), s: 0,
            res: b("টাকা পাঠালেই পেজটা হারিয়ে যেতে পারে। অগ্রিম টাকা, অবিশ্বাস্য দাম আর তাড়াহুড়ো, তিনটি চিহ্নই এখানে আছে।", "Once you pay, the page may simply vanish. Advance payment, an unbelievable price and pressure to hurry: all three signs are here.")},
          {t: b("ইনবক্সে জিজ্ঞেস করি ফোনটা আসল কি না", "Message them to ask if the phone is genuine"), s: 1,
            res: b("প্রতারক তো বলবেই আসল। প্রশ্ন করার চেয়ে প্রমাণ দেখা জরুরি: পেজের বয়স, রিভিউ আর ঠিকানা।", "A scammer will always say it's genuine. Look at evidence instead: the page's age, its reviews and its address.")},
          {t: b("অগ্রিম টাকা দেব না। পেজের বয়স আর রিভিউ দেখি, আর কিনলে পরিচিত দোকান থেকে বা হাতে পেয়ে টাকা দেব", "No advance payment. Check the page's age and reviews, and buy from a known shop or pay on delivery"), s: 2,
            res: b("ঠিক সিদ্ধান্ত। তিন দিনের পুরোনো পেজ আর একই দিনে ২১টি রিভিউ দেখেই বোঝা যায় কিছু একটা গোলমাল আছে।", "The right call. A three-day-old page with 21 reviews all on one day is a clear sign something's wrong.")}
        ],
        box: {t: b("যা অবিশ্বাস্য রকম ভালো শোনায়, তা প্রায়ই সত্যি হয় না।", "If it sounds too good to be true, it usually is.")},
        tnote: b("পোস্টের কোন কোন জিনিস সন্দেহজনক, শিক্ষার্থীদের দিয়ে বোর্ডে তালিকা করান।", "Have students list on the board everything suspicious about the post.")},

      {id: "jobs", type: "lesson", tag: b("কাজের সুযোগ", "Work opportunities"),
        h: b("আইসিটিতে কাজ: ঘরে বসে বিশ্বের সাথে", "ICT work: the world from your home"),
        p: b("আইসিটি নতুন নতুন কাজের সুযোগ তৈরি করেছে। বাংলাদেশের অনেক তরুণ দেশে বসেই বিদেশি প্রতিষ্ঠানের কাজ করছেন।", "ICT has opened up new kinds of work. Many young people in Bangladesh work for foreign clients without leaving the country."),
        terms: [
          [b("ফ্রিল্যান্সিং", "Freelancing"), b("কোনো প্রতিষ্ঠানে স্থায়ী চাকরি না করে নিজের দক্ষতায় চুক্তিভিত্তিক কাজ, যেমন গ্রাফিক ডিজাইন, ওয়েবসাইট তৈরি, লেখা বা অনুবাদ।", "Contract work using your own skill rather than a permanent job, such as graphic design, building websites, writing or translation.")],
          [b("আউটসোর্সিং", "Outsourcing"), b("কোনো প্রতিষ্ঠান নিজের কাজ বাইরের কাউকে দিয়ে করিয়ে নেয়। বিদেশি প্রতিষ্ঠানের কাজ দেশে বসে করা এর উদাহরণ।", "A company gets someone outside to do its work. Doing a foreign company's work from Bangladesh is an example.")],
          [b("সফটওয়্যার ও আইটি প্রতিষ্ঠান", "Software and IT companies"), b("দেশের প্রতিষ্ঠান সফটওয়্যার আর অ্যাপ বানিয়ে দেশে-বিদেশে বিক্রি করে।", "Local companies build software and apps and sell them at home and abroad.")],
          [b("কল সেন্টার ও কনটেন্ট তৈরি", "Call centres and content"), b("গ্রাহকসেবা, ভিডিও বানানো, অনলাইন ক্লাস নেওয়া।", "Customer service, making videos, teaching online classes.")]
        ],
        box: {h: b("সফল হতে যা লাগে", "What it takes"), t: [b("**একটা আসল দক্ষতা**, যা শিখতে মাস লাগে, দিন নয়।", "**A real skill**, which takes months to learn, not days."), b("**ইংরেজি আর যোগাযোগ**, যাতে ক্লাইন্ট বুঝতে পারো।", "**English and communication**, so you can understand clients."), b("**সততা আর সময়মতো কাজ**, কারণ সুনামই পরের কাজ আনে।", "**Honesty and deadlines**, because your reputation brings the next job.")]}},

      {id: "jobSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("আসল সুযোগ, নাকি ফাঁদ?", "Real opportunity, or a trap?"),
        p: b("ঘরে বসে আয়ের নানা বিজ্ঞাপন। কোনটা কোন দলে?", "Lots of earn-from-home adverts. Which group does each belong in?"),
        buckets: [b("আসল সুযোগ", "Real opportunity"), b("ফাঁদ", "Trap")],
        items: [
          {t: b("“রেজিস্ট্রেশন ফি ১,৫০০ টাকা দিলেই দিনে ২,০০০ টাকা আয় নিশ্চিত”", "“Pay a 1,500 taka registration fee and earn a guaranteed 2,000 taka a day”"), b: 1, why: b("কাজ পেতে আগে টাকা চাওয়া আর নিশ্চিত আয়ের লোভ, দুটোই ফাঁদের চিহ্ন।", "Paying to get work and a guaranteed income are both signs of a trap.")},
          {t: b("সরকারি বা নামী প্রতিষ্ঠানের গ্রাফিক ডিজাইন প্রশিক্ষণ, তারপর নিজে কাজ খোঁজা", "Graphic design training from a government or well-known institute, then finding work yourself"), b: 0},
          {t: b("“শুধু ভিডিওতে লাইক দাও, প্রতি লাইকে ৫০ টাকা”", "“Just like videos, 50 taka per like”"), b: 1, why: b("এত সহজ কাজে এত টাকা কেউ দেয় না। শেষে বড় অঙ্কের টাকা চাইবে।", "Nobody pays that much for something so easy. In the end they'll ask you for a big sum.")},
          {t: b("একটা ছোট দোকানের ফেসবুক পেজের ছবি বানিয়ে দিয়ে কাজ শেষে টাকা নেওয়া", "Designing pictures for a small shop's Facebook page and getting paid when the work is done"), b: 0},
          {t: b("“নতুন দুজনকে যোগ করালে তোমার আয় দ্বিগুণ”", "“Bring in two new people and double your income”"), b: 1, why: b("আয় যদি কাজ থেকে না এসে নতুন লোক জোগাড় থেকে আসে, সেটা প্রতারণার চক্র।", "If income comes from recruiting people rather than from work, it's a scam chain.")},
          {t: b("মার্কেটপ্লেসে নিজের কাজের নমুনা দেখিয়ে ছোট কাজ দিয়ে শুরু করা", "Starting with small jobs on a marketplace by showing samples of your work"), b: 0}
        ]},

      {id: "divide", type: "lesson", tag: b("ডিজিটাল বৈষম্য", "The digital divide"),
        h: b("সবাই কি সমানভাবে সুবিধা পায়?", "Does everyone benefit equally?"),
        p: b("শহরে দ্রুত ইন্টারনেট, গ্রামে হয়তো নেটই আসে না। কারো হাতে স্মার্টফোন, কারো হাতে শুধু বাটনফোন। প্রযুক্তি পাওয়া আর ব্যবহার করতে পারার এই ফারাককে **ডিজিটাল বৈষম্য** বলে।", "Fast internet in the city, perhaps no signal in the village. Some have smartphones, some only basic phones. This gap in getting and using technology is called the **digital divide**."),
        pts: [
          b("**কারা পিছিয়ে:** দুর্গম এলাকার মানুষ, বয়স্করা, যাঁদের যন্ত্র কেনার সামর্থ্য নেই, আর অনেক ক্ষেত্রে মেয়েরা ও প্রতিবন্ধী মানুষ।", "**Who's left behind:** people in remote areas, older people, those who can't afford devices, and often women and people with disabilities."),
          b("**যা ফারাক কমায়:** সস্তা ইন্টারনেট, বাংলায় কনটেন্ট, সহজ অ্যাপ আর হাতে-কলমে প্রশিক্ষণ।", "**What narrows it:** cheaper internet, Bangla content, simple apps and hands-on training."),
          b("**প্রতিবন্ধী মানুষের জন্য:** স্ক্রিন রিডার লেখা পড়ে শোনায়, বড় লেখা আর ভয়েস টাইপিং কাজ সহজ করে।", "**For people with disabilities:** screen readers read text aloud, and large text and voice typing make things easier.")
        ],
        box: {t: b("তুমিও ফারাক কমাতে পারো: দাদা-দাদি বা প্রতিবেশীকে একটা ভিডিও কল বা বিল দেওয়া শিখিয়ে দাও।", "You can narrow the gap too: teach a grandparent or neighbour to make a video call or pay a bill.")},
        tnote: b("প্রশ্ন করুন: আমাদের স্কুলে কোন শিক্ষার্থী প্রযুক্তি কম পায়, আর স্কুল কী করতে পারে?", "Ask: which students at our school get less access to technology, and what could the school do?")},

      {id: "future", type: "lesson", tag: b("সামনের দিন", "What's next"),
        h: b("যে প্রযুক্তিগুলো আসছে", "Technology on the way"),
        terms: [
          [b("কৃত্রিম বুদ্ধিমত্তা (AI)", "Artificial intelligence (AI)"), b("যন্ত্র যখন উদাহরণ থেকে শিখে প্রশ্নের উত্তর দেয়, ছবি চেনে বা ভাষা অনুবাদ করে।", "When machines learn from examples to answer questions, recognise pictures or translate.")],
          [b("ইন্টারনেট অব থিংস (IoT)", "Internet of Things (IoT)"), b("ফ্যান, পানির পাম্প বা মিটার ইন্টারনেটে যুক্ত হয়ে নিজে নিজে তথ্য পাঠায়, যেমন মাটি শুকালে সেচের পাম্প চালু।", "Fans, water pumps or meters connect to the internet and send data by themselves, like a pump that starts when the soil is dry.")],
          [b("রোবটিক্স", "Robotics"), b("কারখানায় ভারী বা বিপজ্জনক কাজ করে রোবট।", "Robots do heavy or dangerous jobs in factories.")],
          [b("ক্লাউড", "The cloud"), b("নিজের যন্ত্রে না রেখে ইন্টারনেটের সার্ভারে ফাইল রাখা আর সফটওয়্যার চালানো।", "Keeping files and running software on internet servers rather than your own device.")]
        ],
        box: {t: b("নতুন প্রযুক্তি কিছু পুরোনো কাজ কমায়, আবার নতুন কাজ তৈরি করে। যে শিখতে থাকে, সে পিছিয়ে পড়ে না।", "New technology removes some old jobs and creates new ones. Whoever keeps learning doesn't fall behind.")}},

      {id: "fourIR", type: "lesson", tag: b("চতুর্থ শিল্পবিপ্লব", "The fourth industrial revolution"),
        h: b("চার শিল্পবিপ্লবের গল্প", "The story of four industrial revolutions"),
        p: b("যখন নতুন কোনো প্রযুক্তি মানুষের কাজ, কারখানা আর জীবনযাপন একসাথে বদলে দেয়, তাকে বলে **শিল্পবিপ্লব**। এখন পর্যন্ত এমন চারটা বড় ঢেউ এসেছে। চতুর্থটা চলছে এখনই, আর এর কেন্দ্রে আছে যন্ত্রের বুদ্ধি আর সবকিছুর ইন্টারনেটে যুক্ত হওয়া।",
          "When a new technology changes work, factories and daily life all at once, we call it an **industrial revolution**. There have been four big waves so far. The fourth is happening now, and at its heart are machines that can think and everything joining the internet."),
        mock: {type: "table", cols: [b("বিপ্লব", "Revolution"), b("কখন", "When"), b("মূল প্রযুক্তি", "Key technology")], rows: [
          [b("প্রথম", "First"), b("আঠারো শতকের শেষভাগ", "Late 1700s"), b("বাষ্পীয় ইঞ্জিন, যন্ত্রে কাপড় বোনা", "Steam engines, machine weaving")],
          [b("দ্বিতীয়", "Second"), b("উনিশ শতকের শেষভাগ", "Late 1800s"), b("বিদ্যুৎ, কারখানায় একসাথে অনেক পণ্য তৈরি", "Electricity, mass production")],
          [b("তৃতীয়", "Third"), b("বিশ শতকের দ্বিতীয়ার্ধ", "Late 1900s"), b("কম্পিউটার, ইন্টারনেট, স্বয়ংক্রিয় যন্ত্র", "Computers, the internet, automation")],
          [b("চতুর্থ", "Fourth"), b("এখন", "Now"), b("এআই, আইওটি, রোবটিক্স, ভার্চুয়াল রিয়েলিটি, ন্যানোপ্রযুক্তি", "AI, IoT, robotics, virtual reality, nanotechnology")]]},
        terms: [
          [b("ভার্চুয়াল রিয়েলিটি (VR)", "Virtual reality (VR)"), b("বিশেষ চশমা বা হেডসেট পরলে কম্পিউটারে তৈরি একটা পুরো জগৎ চারপাশে দেখা যায়, যেমন ঘরে বসে সুন্দরবনে হাঁটা।", "With a special headset you see a whole computer-made world around you, like walking through the Sundarbans from home.")],
          [b("অগমেন্টেড রিয়েলিটি (AR)", "Augmented reality (AR)"), b("আসল দৃশ্যের ওপর কম্পিউটারের ছবি বসে যায়, যেমন ফোনের ক্যামেরায় টেবিলের ওপর নতুন সোফা কেমন লাগবে দেখা।", "Computer images appear on top of the real view, like seeing through your phone camera how a new sofa would look in the room.")],
          [b("ন্যানোপ্রযুক্তি", "Nanotechnology"), b("পরমাণু আর অণুর মাপের অতি ক্ষুদ্র জিনিস নিয়ে কাজ। এক ন্যানোমিটার হলো এক মিটারের একশো কোটি ভাগের এক ভাগ। এর ফলে ফোনের চিপ ছোট আর শক্তিশালী হচ্ছে।", "Working with things as small as atoms and molecules. A nanometre is a billionth of a metre. It is why phone chips keep getting smaller and more powerful.")],
          [b("বিগ ডেটা", "Big data"), b("এত বিশাল তথ্য যে সাধারণভাবে হিসাব করা যায় না; এআই এর থেকে ধরন খুঁজে বের করে, যেমন কোন এলাকায় ডেঙ্গু বাড়ছে।", "Data so huge that ordinary tools can't handle it; AI finds patterns in it, like where dengue is rising.")]
        ],
        box: {t: b("চতুর্থ শিল্পবিপ্লবে কিছু একঘেয়ে কাজ যন্ত্র নিয়ে নেবে, আবার ডেটা বিশ্লেষণ, রোবট চালানো বা অ্যাপ বানানোর মতো নতুন কাজ তৈরি হবে। তাই সবচেয়ে জরুরি দক্ষতা হলো নতুন জিনিস শিখতে থাকা।", "In the fourth industrial revolution machines will take over some repetitive jobs, while new ones appear, like analysing data, running robots or building apps. So the most important skill is to keep learning.")}},

      {id: "irOrder", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("কোন বিপ্লব কখন? আগে থেকে পরে সাজাও", "Which revolution came when? Put them in order"),
        steps: [
          b("বাষ্পীয় ইঞ্জিনে রেল আর তাঁত চলল", "Steam engines ran railways and looms"),
          b("বিদ্যুতে কারখানায় একসাথে অনেক পণ্য তৈরি হলো", "Electricity let factories make goods in bulk"),
          b("কম্পিউটার আর ইন্টারনেট এলো, যন্ত্র স্বয়ংক্রিয় হলো", "Computers and the internet arrived, and machines became automatic"),
          b("এআই, আইওটি আর রোবট মিলে যন্ত্র নিজে সিদ্ধান্ত নিতে শিখছে", "AI, IoT and robots together let machines make decisions")],
        after: b("প্রতিটা বিপ্লব আগেরটার ওপর দাঁড়িয়ে। বিদ্যুৎ না থাকলে কম্পিউটার হতো না, আর ইন্টারনেট না থাকলে আইওটি হতো না।", "Each revolution stands on the one before. Without electricity there'd be no computers, and without the internet no IoT.")},

      {id: "vrMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("নতুন প্রযুক্তি: জোড়া মেলাও", "New technology: match the pairs"),
        how: b("প্রতিটা প্রযুক্তির সাথে তার ঠিক ব্যবহার মেলাও।", "Match each technology to the right use."),
        pairs: [
          [b("ভার্চুয়াল রিয়েলিটি", "Virtual reality"), b("হেডসেট পরে মেডিকেল ছাত্রের অস্ত্রোপচার অনুশীলন", "A medical student practising surgery in a headset")],
          [b("অগমেন্টেড রিয়েলিটি", "Augmented reality"), b("ফোনের ক্যামেরায় বইয়ের হৃৎপিণ্ডের ছবি ত্রিমাত্রিক হয়ে ওঠা", "A heart in a textbook turning 3D through a phone camera")],
          [b("ন্যানোপ্রযুক্তি", "Nanotechnology"), b("দাগ না লাগা কাপড় আর আরও ছোট চিপ", "Stain-proof cloth and ever smaller chips")],
          [b("থ্রিডি প্রিন্টিং", "3D printing"), b("নকশা থেকে স্তরে স্তরে কৃত্রিম হাত তৈরি", "Building an artificial hand layer by layer from a design")],
          [b("বিগ ডেটা", "Big data"), b("লাখো রোগীর তথ্য থেকে রোগ ছড়ানোর ধরন বোঝা", "Spotting how a disease spreads from millions of patient records")],
          [b("রোবটিক্স", "Robotics"), b("পোশাক কারখানায় একই কাটাই হাজারবার নিখুঁতভাবে করা", "Making the same cut a thousand times in a garment factory")]
        ],
        tnote: b("খেলার পর প্রশ্ন: তোমার এলাকায় কোন কাজে এই প্রযুক্তিগুলোর একটা সবচেয়ে কাজে লাগবে? প্রতিটা দল একটা উদাহরণ বলবে।", "After the game ask: in your area, where would one of these technologies help most? Each group gives one example.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("চতুর্থ শিল্পবিপ্লবের মূল প্রযুক্তি কোনটি?", "Which is a key technology of the fourth industrial revolution?"),
            o: [b("বাষ্পীয় ইঞ্জিন", "Steam engine"), b("কৃত্রিম বুদ্ধিমত্তা", "Artificial intelligence"), b("টেলিগ্রাফ", "Telegraph"), b("ছাপাখানা", "Printing press")], a: 1,
            why: b("এআই, আইওটি আর রোবটিক্স চতুর্থ শিল্পবিপ্লবের কেন্দ্রে।", "AI, IoT and robotics are at the heart of the fourth revolution.")},
          {q: b("ফোনের ক্যামেরায় আসল ঘরের ওপর কম্পিউটারের ছবি দেখা কোন প্রযুক্তি?", "Seeing computer images on a real room through a phone camera is which technology?"),
            o: [b("ভার্চুয়াল রিয়েলিটি", "Virtual reality"), b("ন্যানোপ্রযুক্তি", "Nanotechnology"), b("অগমেন্টেড রিয়েলিটি", "Augmented reality"), b("ক্লাউড", "Cloud")], a: 2,
            why: b("অগমেন্টেড মানে বাড়ানো; আসল দৃশ্যের সাথে বাড়তি ছবি যোগ হয়।", "Augmented means added to: extra images join the real view.")},
          {q: b("সরকারি সেবা ইন্টারনেটের মাধ্যমে মানুষের কাছে পৌঁছে দেওয়াকে কী বলে?", "What is delivering government services to people through the internet called?"),
            o: [b("ই-কমার্স", "E-commerce"), b("ই-গভর্ন্যান্স", "E-governance"), b("টেলিমেডিসিন", "Telemedicine"), b("আউটসোর্সিং", "Outsourcing")], a: 1,
            why: b("গভর্ন্যান্স মানে শাসন বা সরকার পরিচালনা।", "Governance means running government.")},
          {q: b("দূরের ডাক্তারের কাছ থেকে ভিডিও কলে চিকিৎসা পরামর্শ নেওয়াকে কী বলে?", "What is getting medical advice from a distant doctor by video call called?"),
            o: [b("টেলিমেডিসিন", "Telemedicine"), b("ই-লার্নিং", "E-learning"), b("ই-কমার্স", "E-commerce"), b("ফ্রিল্যান্সিং", "Freelancing")], a: 0,
            why: b("টেলি মানে দূর।", "Tele means far.")},
          {q: b("বাংলাদেশের সরকারি ওয়েবসাইটের ঠিকানা সাধারণত কী দিয়ে শেষ হয়?", "Bangladeshi government website addresses usually end in:"),
            o: [".com.bd", ".gov.bd", ".edu.bd", ".org"], a: 1, why: b("gov মানে government, অর্থাৎ সরকার।", "gov stands for government.")},
          {q: b("অনলাইনে কেনাকাটায় কোনটি প্রতারণার চিহ্ন?", "Which is a sign of a scam when shopping online?"),
            o: [b("পণ্য হাতে পেয়ে দাম দেওয়ার সুযোগ", "The option to pay on delivery"), b("বহু বছরের পুরোনো পেজ", "A page that's years old"), b("বাজারদরের অর্ধেক দাম আর অগ্রিম টাকা", "Half the market price and advance payment"), b("দোকানের নির্দিষ্ট ঠিকানা", "A fixed shop address")], a: 2,
            why: b("অস্বাভাবিক কম দাম আর অগ্রিম টাকা চাওয়া, দুটোই সতর্ক হওয়ার চিহ্ন।", "An unusually low price and a demand for advance payment are both warning signs.")},
          {q: b("ইউনিয়ন ডিজিটাল সেন্টারের সুবিধা—", "Benefits of a Union Digital Centre:"),
            st: [b("গ্রামের মানুষ কাছেই অনলাইন সেবা পান", "village people get online services nearby"), b("ইন্টারনেট না জানলেও উদ্যোক্তার সাহায্যে আবেদন করা যায়", "people can apply with the operator's help even without internet skills"), b("সব সরকারি সেবা বিনামূল্যে দেয়", "it gives every government service free of charge")],
            o: I2, a: 0, why: b("সেবাভেদে নির্ধারিত ফি লাগে, তাই iii ঠিক নয়।", "Many services carry a set fee, so iii is wrong.")},
          {q: b("ফ্রিল্যান্সিংয়ে সফল হতে দরকার—", "To succeed at freelancing you need:"),
            st: [b("একটা ভালো দক্ষতা", "a solid skill"), b("সময়মতো কাজ জমা দেওয়া", "delivering work on time"), b("কাজ পেতে রেজিস্ট্রেশন ফি দেওয়া", "paying a registration fee to get work")],
            o: I2, a: 0, why: b("কাজ পেতে আগে টাকা চাওয়া প্রতারণার চিহ্ন।", "Being asked to pay before you get work is a sign of a scam.")},
          {q: b("ডিজিটাল বৈষম্য কমাতে সাহায্য করে—", "Helps narrow the digital divide:"),
            st: [b("বাংলায় কনটেন্ট", "content in Bangla"), b("সস্তা ইন্টারনেট", "cheaper internet"), b("হাতে-কলমে প্রশিক্ষণ", "hands-on training")],
            o: I2, a: 3, why: b("তিনটিই বেশি মানুষকে প্রযুক্তির সুবিধা পেতে সাহায্য করে।", "All three help more people benefit from technology.")},
          {q: b("মাটি শুকালে সেচের পাম্প নিজে নিজে চালু হওয়া কোন প্রযুক্তির উদাহরণ?", "A pump that switches on by itself when the soil is dry is an example of:"),
            o: [b("ক্লাউড", "The cloud"), b("ই-কমার্স", "E-commerce"), b("ইন্টারনেট অব থিংস", "Internet of Things"), b("টেলিমেডিসিন", "Telemedicine")], a: 2,
            why: b("যন্ত্র ইন্টারনেটে যুক্ত হয়ে নিজে তথ্য পাঠালে তা IoT।", "When a device connects to the internet and sends data by itself, that's IoT.")}
        ],
        tnote: b("প্রজেক্টরে একটা করে প্রশ্ন দেখান। ক্লাস আঙুল তুলে উত্তর দেবে: ক হলে এক আঙুল, খ হলে দুই, গ হলে তিন, ঘ হলে চার।", "Show one question at a time and let the class answer by holding up fingers: one for ক, two for খ, three for গ, four for ঘ.")},

      {id: "cq", type: "cq", h: b("শিউলিদের গ্রাম", "Shiuli's village"),
        stem: [b("শিউলি দশম শ্রেণিতে পড়ে। তার মা ইউনিয়ন ডিজিটাল সেন্টারে গিয়ে জন্মনিবন্ধনের ভুল সংশোধনের আবেদন অনলাইনে করেছেন, উপজেলা অফিসে যেতে হয়নি। শিউলির বাবা টমেটো চাষ করেন, কিন্তু প্রতি বছর পাইকার যে দাম বলে সেই দামেই বিক্রি করেন। শিউলির দাদি স্মার্টফোন চালাতে পারেন না, তাই বিদেশে থাকা চাচার সাথে ভিডিও কলে কথা বলতে প্রতিবার শিউলির সাহায্য লাগে।",
          "Shiuli is in Class 10. Her mother applied online at the Union Digital Centre to correct a mistake in a birth registration, without going to the upazila office. Shiuli's father grows tomatoes, but every year he sells at whatever price the wholesaler names. Her grandmother can't use a smartphone, so she needs Shiuli's help every time she wants to video call Shiuli's uncle abroad.")],
        parts: [
          {lv: "k", m: 1, q: b("ই-গভর্ন্যান্স কী?", "What is e-governance?"),
            ans: b("ইন্টারনেট আর মোবাইলের মাধ্যমে সরকারি সেবা মানুষের কাছে পৌঁছে দেওয়াকে ই-গভর্ন্যান্স বলে।", "E-governance is delivering government services to people through the internet and mobile phones.")},
          {lv: "u", m: 2, q: b("শিউলির মায়ের মতো মানুষের সময় আর খরচ ইউনিয়ন ডিজিটাল সেন্টার কীভাবে বাঁচায়? ব্যাখ্যা করো।", "How does the Union Digital Centre save time and money for people like Shiuli's mother? Explain."),
            ans: b("ইউনিয়ন ডিজিটাল সেন্টার গ্রামের কাছেই থাকে, আর সেখানকার উদ্যোক্তা অনলাইনে আবেদন করে দেন। তাই উপজেলা বা জেলা অফিসে বারবার যাওয়ার যাতায়াত খরচ আর সময় লাগে না, দালালকে বাড়তি টাকাও দিতে হয় না।", "The centre is close to the village, and its operator makes the online application. So there's no time or travel cost for repeated trips to the upazila or district office, and no extra money for a middleman."),
            pts: [b("কাছেই সেবা, উদ্যোক্তার সাহায্য", "Service nearby with the operator's help"), b("যাতায়াত ও দালালের খরচ বাঁচে", "No travel or middleman costs")]},
          {lv: "a", m: 3, q: b("শিউলির বাবা টমেটোর ন্যায্য দাম পেতে আইসিটি কীভাবে কাজে লাগাতে পারেন? লেখো।", "How can Shiuli's father use ICT to get a fair price for his tomatoes? Write it out."),
            ans: [b("প্রথমত, মোবাইলে বা অ্যাপে আজকের বাজারদর দেখে নিতে পারেন। দ্বিতীয়ত, কৃষি কল সেন্টারে ফোন করে দাম আর সংরক্ষণের পরামর্শ নিতে পারেন। তৃতীয়ত, আশপাশের হাটের পরিচিত ব্যবসায়ীদের ফোন করে দাম তুলনা করতে পারেন।", "First, he can check today's market price on a phone or app. Second, he can call the farm call centre for advice on price and storage. Third, he can phone traders at nearby markets to compare prices."),
              b("এভাবে ঠিক তথ্য হাতে থাকলে পাইকারের সাথে দরদাম করতে পারবেন, বা ফেসবুক পেজের মাধ্যমে সরাসরি ক্রেতার কাছে বেচতেও পারবেন।", "With the right information he can bargain with the wholesaler, or even sell straight to buyers through a Facebook page.")],
            pts: [b("বাজারদর জানা", "Finding the market price"), b("কৃষি কল সেন্টার বা তুলনা", "Farm call centre or comparing prices"), b("দরদাম বা সরাসরি বিক্রি", "Bargaining or selling direct")]},
          {lv: "h", m: 4, q: b("“আইসিটি গ্রাম আর শহরের ফারাক কমাচ্ছে, তবে সবাই সমানভাবে সুবিধা পাচ্ছে না”—উদ্দীপকের আলোকে উক্তিটি বিশ্লেষণ করো।", "“ICT is narrowing the gap between village and city, but not everyone benefits equally.” Analyse this statement using the passage."),
            ans: [b("উক্তিটির দুটো অংশই উদ্দীপকে দেখা যায়। শিউলির মা গ্রামে বসেই অনলাইনে সরকারি সেবা পেয়েছেন, যা আগে শুধু শহরের অফিসে মিলত। এখানে আইসিটি গ্রাম-শহরের ফারাক কমিয়েছে।", "Both halves of the statement show in the passage. Shiuli's mother got a government service online without leaving the village, which once meant a trip to a town office. Here ICT has narrowed the gap."),
              b("অন্যদিকে শিউলির বাবা তথ্যের অভাবে ন্যায্য দাম পাচ্ছেন না, আর দাদি স্মার্টফোন চালাতে না পারায় অন্যের ওপর নির্ভর করেন। এটাই ডিজিটাল বৈষম্য: যন্ত্র আর ইন্টারনেট থাকলেও দক্ষতা আর তথ্যের অভাবে সবাই সুবিধা পান না। তাই প্রশিক্ষণ, সহজ বাংলা অ্যাপ আর কৃষকদের কাছে তথ্য পৌঁছানো দরকার। উক্তিটি যথার্থ।", "On the other hand, Shiuli's father doesn't get a fair price for lack of information, and her grandmother depends on others because she can't use a smartphone. That is the digital divide: even with devices and internet, not everyone benefits without the skills and information. Training, simple Bangla apps and getting information to farmers are needed. The statement holds.")],
            pts: [b("ফারাক কমার উদাহরণ (মায়ের আবেদন)", "Example of the gap narrowing (the mother's application)"), b("বৈষম্যের উদাহরণ (বাবা ও দাদি)", "Examples of the divide (father and grandmother)"), b("ডিজিটাল বৈষম্যের ব্যাখ্যা", "Explaining the digital divide"), b("সমাধান ও স্পষ্ট সিদ্ধান্ত", "Solutions and a clear conclusion")]}
        ],
        tnote: b("সৃজনশীল প্রশ্নের নম্বর বিভাজন: জ্ঞান ১, অনুধাবন ২, প্রয়োগ ৩, উচ্চতর দক্ষতা ৪। শিক্ষার্থীরা নিজের উত্তর লিখে নমুনা উত্তরের সাথে মিলিয়ে নিজে নম্বর দেবে।", "Marks: knowledge 1, understanding 2, application 3, higher skills 4. Students write their own answer, compare it with the model answer and mark themselves.")},

      {id: "end", type: "end"}
    ]
  };
})();
