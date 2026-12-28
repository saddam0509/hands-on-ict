/* Class 11-12 (HSC), Chapter 1: ICT in the world and Bangladesh.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["1112-1"] = {
    cls: "1112", n: 1, mins: 120,
    title: b("তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত", "ICT: the world and Bangladesh"),
    blurb: b("বিশ্বগ্রাম, ভার্চুয়াল রিয়েলিটি, কৃত্রিম বুদ্ধিমত্তা, বায়োমেট্রিক্স, বায়োইনফরমেটিক্স, জেনেটিক ইঞ্জিনিয়ারিং, ন্যানোটেকনোলজি আর প্রযুক্তি ব্যবহারের নৈতিকতা।", "The global village, virtual reality, artificial intelligence, biometrics, bioinformatics, genetic engineering, nanotechnology and the ethics of using technology."),
    outcomes: [
      b("বিশ্বগ্রামের ধারণা ও এর উপাদান ব্যাখ্যা করতে পারবে", "Explain the global village and what makes it work"),
      b("শিক্ষা, চিকিৎসা, ব্যবসা ও কর্মসংস্থানে আইসিটির ব্যবহার বর্ণনা করতে পারবে", "Describe ICT in education, health, business and work"),
      b("ভার্চুয়াল রিয়েলিটি ও কৃত্রিম বুদ্ধিমত্তার ব্যবহার বলতে পারবে", "Describe uses of virtual reality and artificial intelligence"),
      b("বায়োমেট্রিক পদ্ধতিগুলো চিনতে পারবে", "Identify biometric methods"),
      b("বায়োইনফরমেটিক্স, জেনেটিক ইঞ্জিনিয়ারিং ও ন্যানোটেকনোলজি ব্যাখ্যা করতে পারবে", "Explain bioinformatics, genetic engineering and nanotechnology"),
      b("আইসিটি ব্যবহারে নৈতিকতা ও সাইবার অপরাধ সম্পর্কে সচেতন হবে", "Be aware of ethics and cybercrime in using ICT")
    ],
    summary: [
      b("বিশ্বগ্রাম: যোগাযোগ প্রযুক্তির কারণে পুরো পৃথিবীর মানুষ যেন এক গ্রামের প্রতিবেশী।", "Global village: thanks to communication technology, people across the world are like neighbours in one village."),
      b("ভার্চুয়াল রিয়েলিটি কম্পিউটারে তৈরি এমন পরিবেশ, যাকে বাস্তবের মতো দেখা, শোনা ও অনুভব করা যায়।", "Virtual reality is a computer-made environment you can see, hear and feel as if it were real."),
      b("কৃত্রিম বুদ্ধিমত্তা যন্ত্রকে শেখা, সিদ্ধান্ত নেওয়া আর সমস্যা সমাধানের ক্ষমতা দেয়; তবে এর ভুলও হয়।", "Artificial intelligence gives machines the ability to learn, decide and solve problems; but it makes mistakes too."),
      b("বায়োমেট্রিক্স মানুষকে চেনে শরীরের গঠন (আঙুলের ছাপ, মুখ, আইরিস) বা আচরণ (স্বাক্ষর, কণ্ঠ, টাইপিং) দিয়ে।", "Biometrics identifies people by body features (fingerprint, face, iris) or behaviour (signature, voice, typing)."),
      b("ন্যানোটেকনোলজি কাজ করে ১ থেকে ১০০ ন্যানোমিটার মাপের বস্তু নিয়ে; ১ ন্যানোমিটার = ১০⁻⁹ মিটার।", "Nanotechnology works with things 1 to 100 nanometres in size; 1 nanometre = 10⁻⁹ metres."),
      b("হ্যাকিং, পাইরেসি, প্লেজিয়ারিজম আর ফিশিং অনৈতিক, আর অনেক ক্ষেত্রেই আইনত অপরাধ।", "Hacking, piracy, plagiarism and phishing are unethical, and often crimes in law.")
    ],
    teacher: {
      flow: [
        {m: 10, t: b("প্রথম প্রশ্ন: রংপুরের নকশিকাঁথা কানাডায়।", "First question: a Rangpur nakshi kantha in Canada.")},
        {m: 15, t: b("বিশ্বগ্রাম আর আইসিটির ব্যবহার। শিক্ষার্থীদের পরিবারে কে কে অনলাইনে কাজ বা কেনাকাটা করেন, জিজ্ঞেস করুন।", "The global village and uses of ICT. Ask who in students' families works or shops online.")},
        {m: 20, t: b("ভার্চুয়াল রিয়েলিটি আর কৃত্রিম বুদ্ধিমত্তা; বাছাই খেলা।", "Virtual reality and AI; the sorting game.")},
        {m: 15, t: b("বায়োমেট্রিক্স। জাতীয় পরিচয়পত্র আর সিম নিবন্ধনে আঙুলের ছাপের উদাহরণ দিন।", "Biometrics. Use national ID and SIM registration fingerprints as examples.")},
        {m: 15, t: b("বায়োইনফরমেটিক্স, জেনেটিক ইঞ্জিনিয়ারিং, ন্যানোটেকনোলজি।", "Bioinformatics, genetic engineering, nanotechnology.")},
        {m: 15, t: b("নৈতিকতা আর সাইবার অপরাধ; নৈতিক-অনৈতিক বাছাই।", "Ethics and cybercrime; the ethical or not sorting game.")},
        {m: 30, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("কৃত্রিম বুদ্ধিমত্তা দিয়ে লেখা অ্যাসাইনমেন্ট জমা দেওয়া কি প্লেজিয়ারিজম? কখন হয়, কখন হয় না?", "Is handing in an assignment written by AI plagiarism? When is it, and when isn't it?"),
        b("আঙুলের ছাপ দিয়ে ফোন খোলা কি পাসওয়ার্ডের চেয়ে নিরাপদ? কোন ঝুঁকি আছে?", "Is unlocking a phone with a fingerprint safer than a password? What are the risks?"),
        b("আইসিটির কারণে কোন পেশা কমছে, কোন নতুন পেশা আসছে?", "Which jobs is ICT shrinking, and which new ones is it creating?")
      ],
      homework: b("তোমার এলাকায় আইসিটি দিয়ে বদলে যাওয়া একটা সেবা বা কাজ খুঁজে বের করো (যেমন মোবাইল ব্যাংকিং, অনলাইন ক্লাস, টেলিমেডিসিন)। আগে কেমন ছিল, এখন কেমন, আর কোন নতুন ঝুঁকি এসেছে, এক পাতায় লেখো।", "Find one service or kind of work in your area that ICT has changed (mobile banking, online classes, telemedicine). Write one page on how it was, how it is now, and what new risks came with it.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("রংপুর থেকে কানাডা", "From Rangpur to Canada"),
        p: b("রংপুরের এক গ্রামে রাহিমা খাতুন নকশিকাঁথা সেলাই করেন। গত মাসে কানাডার এক ক্রেতা অনলাইনে তাঁর কাঁথার ছবি দেখে অর্ডার দিয়েছেন, টাকা এসেছে ব্যাংকে, আর কাঁথা গেছে কুরিয়ারে।", "In a Rangpur village, Rahima Khatun sews nakshi kantha quilts. Last month a buyer in Canada saw a photo of her quilt online and ordered it; the money came to her bank and the quilt went by courier."),
        q: b("এটা সম্ভব হলো মূলত কী কারণে?", "What mainly made this possible?"),
        opts: [
          {t: b("রাহিমা খাতুন কানাডায় গিয়ে দোকান খুলেছেন", "Rahima opened a shop in Canada"), s: 0,
            res: b("তিনি গ্রাম ছেড়েই যাননি। দোকান এখন তাঁর ফোনেই।", "She never left the village. The shop is on her phone now.")},
          {t: b("কুরিয়ার সার্ভিস আগের চেয়ে দ্রুত হয়েছে", "Courier services got faster"), s: 1,
            res: b("কাঁথা পৌঁছাতে কুরিয়ার লাগে, ঠিক। কিন্তু ক্রেতা রাহিমার খোঁজ পেলেন কীভাবে, টাকা দিলেন কীভাবে?", "The courier delivers it, true. But how did the buyer find Rahima, and how did they pay?")},
          {t: b("ইন্টারনেট আর যোগাযোগ প্রযুক্তি, যা দূরের মানুষকে প্রতিবেশীর মতো কাছে এনেছে", "The internet and communication technology, which bring distant people as close as neighbours"), s: 2,
            res: b("ঠিক। এই ধারণাকে বলে বিশ্বগ্রাম (গ্লোবাল ভিলেজ)। গ্রামে বসেই রাহিমা খাতুন বিশ্ববাজারের অংশ। আজ দেখবে আইসিটি আর কোথায় কোথায় আমাদের জীবন বদলে দিচ্ছে।", "Right. This idea is called the global village. Without leaving her village, Rahima is part of a world market. Today you'll see where else ICT is changing our lives.")}
        ]},

      {id: "village", type: "lesson", tag: b("বিশ্বগ্রাম", "Global village"),
        h: b("পৃথিবী যখন একটা গ্রাম", "When the world is one village"),
        p: b("কানাডার চিন্তাবিদ মার্শাল ম্যাকলুহান ১৯৬০-এর দশকে \"গ্লোবাল ভিলেজ\" কথাটা ব্যবহার করেন। এখন তা বাস্তব: পৃথিবীর যেকোনো প্রান্তের মানুষ মুহূর্তে কথা বলতে, কাজ করতে আর কেনাবেচা করতে পারে।", "Canadian thinker Marshall McLuhan used the phrase \"global village\" in the 1960s. Today it's real: people anywhere in the world can talk, work and trade in an instant."),
        terms: [
          [b("শিক্ষা", "Education"), b("অনলাইন ক্লাস, ভিডিও লেকচার, ডিজিটাল কনটেন্ট; গ্রামে বসেই বিশ্বের নামী বিশ্ববিদ্যালয়ের কোর্স", "Online classes, video lectures, digital content; top university courses from a village")],
          [b("চিকিৎসা", "Health"), b("টেলিমেডিসিন: দূরের বিশেষজ্ঞ চিকিৎসকের পরামর্শ ভিডিও কলে", "Telemedicine: a distant specialist's advice over video call")],
          [b("ব্যবসা", "Business"), b("ই-কমার্স, অনলাইনে লেনদেন, মোবাইল ব্যাংকিং", "E-commerce, online payments, mobile banking")],
          [b("কর্মসংস্থান", "Work"), b("ফ্রিল্যান্সিং ও আউটসোর্সিং: দেশে বসে বিদেশের কাজ", "Freelancing and outsourcing: doing work for foreign clients from home")],
          [b("সংস্কৃতি ও বিনোদন", "Culture and entertainment"), b("এক দেশের গান, সিনেমা, খেলা মুহূর্তে সারা বিশ্বে", "One country's music, films and sport reach the whole world at once")],
          [b("সংবাদ", "News"), b("ঘটনা ঘটার সঙ্গে সঙ্গেই খবর; তবে গুজবও ছড়ায় একই গতিতে", "News as things happen; but rumours spread just as fast")]
        ],
        box: {t: b("বিশ্বগ্রাম তৈরির উপাদান: যোগাযোগ ব্যবস্থা (ইন্টারনেট), হার্ডওয়্যার, সফটওয়্যার, ডেটা আর এসব ব্যবহারে দক্ষ মানুষ।", "What makes the global village: connectivity (the internet), hardware, software, data, and people with the skills to use them.")}},

      {id: "vr", type: "lesson", tag: b("ভার্চুয়াল রিয়েলিটি", "Virtual reality"),
        h: b("সত্যি নয়, তবু সত্যির মতো", "Not real, but feels real"),
        p: b("ভার্চুয়াল রিয়েলিটি (VR) হলো কম্পিউটারে তৈরি ত্রিমাত্রিক পরিবেশ। মাথায় হেডসেট পরলে চারপাশে সেই জগৎ দেখা যায়, মাথা ঘোরালে দৃশ্যও ঘোরে, আর বিশেষ গ্লাভস পরলে জিনিস ধরার অনুভূতিও পাওয়া যায়।", "Virtual reality (VR) is a 3D environment made by a computer. With a headset you see that world all around you, the view turns as you turn your head, and special gloves even let you feel things you hold."),
        terms: [
          [b("প্রশিক্ষণ", "Training"), b("পাইলটের ফ্লাইট সিমুলেটর, চিকিৎসকের অস্ত্রোপচার অনুশীলন", "Pilots' flight simulators, surgeons practising operations")],
          [b("শিক্ষা", "Education"), b("ক্লাসে বসেই মানবদেহের ভেতর বা সৌরজগৎ ঘুরে দেখা", "Touring inside the human body or the solar system from the classroom")],
          [b("স্থাপত্য", "Architecture"), b("বাড়ি বানানোর আগেই ভেতরে হেঁটে দেখা", "Walking through a building before it's built")],
          [b("বিনোদন", "Entertainment"), b("গেম, ভার্চুয়াল ভ্রমণ", "Games, virtual tours")]
        ],
        box: {t: b("অগমেন্টেড রিয়েলিটি (AR) আলাদা: সেখানে আসল দৃশ্যের ওপর কম্পিউটারের তৈরি ছবি বসানো হয়, যেমন ফোনের ক্যামেরায় ঘরের মধ্যে আসবাব বসিয়ে দেখা।", "Augmented reality (AR) is different: it lays computer images over the real view, like placing furniture in your room through a phone camera.")}},

      {id: "ai", type: "lesson", tag: b("কৃত্রিম বুদ্ধিমত্তা", "Artificial intelligence"),
        h: b("যন্ত্র যখন শেখে", "When machines learn"),
        p: b("কৃত্রিম বুদ্ধিমত্তা (AI) হলো যন্ত্রকে মানুষের মতো চিন্তা, শেখা আর সিদ্ধান্ত নেওয়ার ক্ষমতা দেওয়ার প্রযুক্তি। প্রচুর উদাহরণ দেখে যন্ত্র নিজেই নিয়ম খুঁজে নেয়, একে মেশিন লার্নিং বলে।", "Artificial intelligence (AI) is technology that lets machines think, learn and decide in a human-like way. When a machine finds the rules itself from lots of examples, that's called machine learning."),
        terms: [
          [b("এক্সপার্ট সিস্টেম", "Expert system"), b("কোনো বিষয়ের বিশেষজ্ঞের জ্ঞান নিয়ে তৈরি সফটওয়্যার, যেমন রোগ নির্ণয়ে সহায়তা", "Software built from an expert's knowledge, such as help with diagnosing illness")],
          [b("রোবটিক্স", "Robotics"), b("যে যন্ত্র নিজে নড়াচড়া করে কাজ করে: কারখানার রোবট, বিপজ্জনক জায়গায় অনুসন্ধান", "Machines that move and do work themselves: factory robots, searching dangerous places")],
          [b("ভাষা প্রক্রিয়াকরণ", "Language processing"), b("অনুবাদ, চ্যাটবট, কণ্ঠস্বর চিনে কাজ করা সহকারী", "Translation, chatbots, voice assistants")],
          [b("ছবি চেনা", "Image recognition"), b("মুখ চেনা, এক্স-রে থেকে রোগ খোঁজা, চালকবিহীন গাড়ি", "Face recognition, spotting disease on X-rays, driverless cars")]
        ],
        box: {t: b("AI খুব আত্মবিশ্বাসের সাথেও ভুল তথ্য দিতে পারে। তাই AI-এর উত্তর নির্ভরযোগ্য উৎসের সাথে মিলিয়ে নেওয়া, আর নিজের কাজে AI-এর সাহায্য নিলে তা স্বীকার করা দরকার।", "AI can give wrong information with great confidence. So check AI answers against reliable sources, and say so when AI helped with your work.")}},

      {id: "techSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন প্রযুক্তি?", "Which technology?"),
        buckets: [b("ভার্চুয়াল রিয়েলিটি", "Virtual reality"), b("কৃত্রিম বুদ্ধিমত্তা", "Artificial intelligence"), b("রোবটিক্স", "Robotics")],
        items: [
          {t: b("হেডসেট পরে বিমান চালানোর অনুশীলন", "Practising flying a plane in a headset"), b: 0},
          {t: b("জাদুঘরে না গিয়েই ঘরে বসে ত্রিমাত্রিক ভ্রমণ", "A 3D tour of a museum from home"), b: 0},
          {t: b("ইমেইল থেকে স্প্যাম আলাদা করা", "Separating spam from your email"), b: 1},
          {t: b("এক্স-রে দেখে নিউমোনিয়ার সম্ভাবনা বলা", "Judging the chance of pneumonia from an X-ray"), b: 1},
          {t: b("গাড়ির কারখানায় নিজে নিজে ঝালাই করা যন্ত্রবাহু", "A robotic arm that welds cars by itself in a factory"), b: 2},
          {t: b("ধসে পড়া ভবনে মানুষ খোঁজা যন্ত্র", "A machine that searches for people in a collapsed building"), b: 2}
        ]},

      {id: "bio", type: "lesson", tag: b("বায়োমেট্রিক্স", "Biometrics"),
        h: b("তুমিই তোমার পাসওয়ার্ড", "You are your password"),
        p: b("বায়োমেট্রিক্স হলো মানুষের শরীরের গঠন বা আচরণের অনন্য বৈশিষ্ট্য মেপে তাকে শনাক্ত করার প্রযুক্তি। বাংলাদেশে জাতীয় পরিচয়পত্র আর সিম নিবন্ধনে আঙুলের ছাপ নেওয়া হয়।", "Biometrics identifies people by measuring unique features of their body or behaviour. In Bangladesh, fingerprints are taken for national ID cards and SIM registration."),
        mock: {type: "table", cols: [b("শারীরিক গঠন", "Body features"), b("আচরণগত", "Behaviour")], rows: [
          [b("আঙুলের ছাপ", "Fingerprint"), b("হাতের স্বাক্ষর", "Signature")],
          [b("মুখমণ্ডল", "Face"), b("কণ্ঠস্বর", "Voice")],
          [b("চোখের আইরিস ও রেটিনা", "Iris and retina"), b("টাইপ করার ধরন", "Typing rhythm")],
          [b("হাতের গঠন, ডিএনএ", "Hand geometry, DNA"), b("হাঁটার ভঙ্গি", "Way of walking")]
        ]},
        box: {t: b("পাসওয়ার্ড ফাঁস হলে বদলানো যায়, কিন্তু আঙুলের ছাপ বদলানো যায় না। তাই বায়োমেট্রিক ডেটা খুব যত্নে আর এনক্রিপ্ট করে রাখতে হয়।", "A leaked password can be changed, but a fingerprint can't. So biometric data must be kept with great care and encrypted.")}},

      {id: "bioSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("শারীরিক না আচরণগত?", "Body or behaviour?"),
        buckets: [b("শারীরিক গঠন", "Body feature"), b("আচরণগত", "Behaviour")],
        items: [
          {t: b("ফোন খোলার জন্য মুখ দেখানো", "Showing your face to unlock a phone"), b: 0},
          {t: b("বিমানবন্দরে চোখের আইরিস স্ক্যান", "An iris scan at the airport"), b: 0},
          {t: b("অপরাধী শনাক্তে ডিএনএ পরীক্ষা", "A DNA test to identify a suspect"), b: 0},
          {t: b("ব্যাংকের চেকে স্বাক্ষর মিলিয়ে দেখা", "Matching the signature on a bank cheque"), b: 1},
          {t: b("ফোনে কণ্ঠ শুনে গ্রাহক চেনা", "Recognising a customer by voice on the phone"), b: 1},
          {t: b("কিবোর্ডে চাপার ছন্দ দেখে ব্যবহারকারী চেনা", "Recognising a user by their keyboard rhythm"), b: 1}
        ]},

      {id: "future", type: "lesson", tag: b("নতুন প্রযুক্তি", "New technologies"),
        h: b("জীবন আর অণু নিয়ে প্রযুক্তি", "Technology for life and atoms"),
        terms: [
          [b("বায়োইনফরমেটিক্স", "Bioinformatics"), b("কম্পিউটার দিয়ে জীববিজ্ঞানের বিপুল ডেটা, যেমন ডিএনএ-র ক্রম বিশ্লেষণ। বাংলাদেশের বিজ্ঞানীরা এভাবে পাটের জিনোম উন্মোচন করেছেন", "Analysing huge amounts of biological data, like DNA sequences, with computers. This is how Bangladeshi scientists decoded the jute genome")],
          [b("জেনেটিক ইঞ্জিনিয়ারিং", "Genetic engineering"), b("জীবের ডিএনএ-তে পরিবর্তন এনে নতুন বৈশিষ্ট্য আনা: ব্যাকটেরিয়া দিয়ে ইনসুলিন তৈরি, রোগ প্রতিরোধী ফসল", "Changing an organism's DNA to give it new traits: insulin made by bacteria, disease-resistant crops")],
          [b("ন্যানোটেকনোলজি", "Nanotechnology"), b("১ থেকে ১০০ ন্যানোমিটার মাপে বস্তু তৈরি ও নিয়ন্ত্রণ: ছোট অথচ শক্তিশালী প্রসেসর, দাগ না লাগা কাপড়, নির্দিষ্ট কোষে ওষুধ পৌঁছানো", "Building and controlling things 1 to 100 nanometres in size: small but powerful processors, stain-proof cloth, medicine delivered to particular cells")],
          [b("ক্রায়োসার্জারি", "Cryosurgery"), b("তরল নাইট্রোজেনের মতো অতি ঠান্ডা পদার্থ দিয়ে অস্বাভাবিক কোষ জমিয়ে নষ্ট করার চিকিৎসা; কম্পিউটার নিয়ন্ত্রণ করে কতটা ঠান্ডা আর কোথায়", "Treatment that freezes and destroys abnormal cells with something extremely cold like liquid nitrogen; computers control how cold and exactly where")]
        ],
        box: {t: b("ন্যানোটেকনোলজির ধারণার সূচনা ধরা হয় পদার্থবিদ রিচার্ড ফাইনম্যানের ১৯৫৯ সালের একটি বক্তৃতাকে।", "The idea of nanotechnology is traced to a 1959 lecture by physicist Richard Feynman.")}},

      {id: "nano", type: "choice", tag: b("অনুমান করো", "Estimate"),
        h: b("ন্যানো কত ছোট?", "How small is nano?"),
        p: b("একটা চুল প্রায় ৮০,০০০ ন্যানোমিটার চওড়া।", "A human hair is about 80,000 nanometres wide."),
        q: b("১ ন্যানোমিটার সমান কত?", "1 nanometre equals:"),
        opts: [
          {t: b("১০⁻³ মিটার (এক মিলিমিটার)", "10⁻³ metres (one millimetre)"), s: 0, res: b("মিলিমিটার তো স্কেলে দেখা যায়। ন্যানো এর চেয়ে দশ লাখ গুণ ছোট।", "You can see a millimetre on a ruler. Nano is a million times smaller.")},
          {t: b("১০⁻⁶ মিটার (এক মাইক্রোমিটার)", "10⁻⁶ metres (one micrometre)"), s: 1, res: b("কাছাকাছি, কিন্তু মাইক্রোমিটার এখনো ন্যানোমিটারের এক হাজার গুণ বড়।", "Close, but a micrometre is still a thousand times bigger than a nanometre.")},
          {t: b("১০⁻⁹ মিটার, অর্থাৎ এক মিটারের একশো কোটি ভাগের এক ভাগ", "10⁻⁹ metres, one billionth of a metre"), s: 2, res: b("ঠিক। এই মাপে কয়েকটা পরমাণু পাশাপাশি রাখলেই এক ন্যানোমিটার। এত ছোট মাপে বস্তুর ধর্মও বদলে যায়, সেটাই ন্যানোটেকনোলজির শক্তি।", "Right. A few atoms side by side make a nanometre. At this size materials behave differently, and that's the power of nanotechnology.")}
        ]},

      {id: "techMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("প্রযুক্তি আর তার ব্যবহার: জোড়া মেলাও", "Technologies and their uses: match the pairs"),
        how: b("প্রতিটা প্রযুক্তির সাথে তার ঠিক উদাহরণ মেলাও।", "Match each technology to the right example."),
        pairs: [
          [b("ভার্চুয়াল রিয়েলিটি", "Virtual reality"), b("হেডসেটে বিমান চালানোর প্রশিক্ষণ", "Flight training in a headset")],
          [b("কৃত্রিম বুদ্ধিমত্তা", "Artificial intelligence"), b("এক্স-রে দেখে রোগ শনাক্তে সাহায্য", "Helping spot disease in X-rays")],
          [b("বায়োমেট্রিক্স", "Biometrics"), b("আঙুলের ছাপে সিম নিবন্ধন", "Registering a SIM with a fingerprint")],
          [b("রোবটিক্স", "Robotics"), b("কারখানায় গাড়ির রং করা", "Painting cars in a factory")],
          [b("জেনেটিক ইঞ্জিনিয়ারিং", "Genetic engineering"), b("রোগ সহনশীল ধানের জাত", "A disease-resistant rice variety")],
          [b("ন্যানোটেকনোলজি", "Nanotechnology"), b("অতি ক্ষুদ্র ট্রানজিস্টরের চিপ", "Chips with tiny transistors")]
        ]},

      {id: "ethics", type: "lesson", tag: b("নৈতিকতা", "Ethics"),
        h: b("প্রযুক্তির ভালো-মন্দ", "The right and wrong of technology"),
        p: b("যা প্রযুক্তিগতভাবে করা যায়, তার সবই করা উচিত নয়। অন্যের অধিকার, গোপনীয়তা আর পরিশ্রমকে সম্মান করাই আইসিটির নৈতিকতা।", "Not everything technology lets you do is right to do. ICT ethics means respecting other people's rights, privacy and work."),
        terms: [
          [b("হ্যাকিং", "Hacking"), b("অনুমতি ছাড়া অন্যের কম্পিউটার বা অ্যাকাউন্টে ঢোকা", "Getting into someone's computer or account without permission")],
          [b("সফটওয়্যার পাইরেসি", "Software piracy"), b("লাইসেন্স ছাড়া সফটওয়্যার কপি, বিক্রি বা ব্যবহার", "Copying, selling or using software without a licence")],
          [b("প্লেজিয়ারিজম", "Plagiarism"), b("অন্যের লেখা বা ধারণা নিজের নামে চালানো", "Passing off someone else's writing or ideas as your own")],
          [b("ফিশিং", "Phishing"), b("ভুয়া বার্তা বা সাইট দিয়ে পাসওয়ার্ড বা পিন হাতিয়ে নেওয়া", "Stealing passwords or PINs with fake messages or sites")],
          [b("সাইবার বুলিং", "Cyberbullying"), b("অনলাইনে কাউকে হয়রানি, হুমকি বা অপমান করা", "Harassing, threatening or humiliating someone online")],
          [b("স্প্যাম", "Spam"), b("অনুমতি ছাড়া অসংখ্য মানুষকে একই বার্তা পাঠানো", "Sending the same message to huge numbers of people without permission")]
        ],
        box: {t: b("বাংলাদেশে সাইবার অপরাধের জন্য আইন আছে, আর এসব কাজে শাস্তি হতে পারে। অনলাইনে হয়রানির শিকার হলে প্রমাণ সংরক্ষণ করে পরিবার, শিক্ষক বা পুলিশকে জানাও।", "Bangladesh has laws against cybercrime, and these acts can be punished. If you're harassed online, keep the evidence and tell your family, a teacher or the police.")}},

      {id: "ethicsSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("ঠিক না ভুল?", "Right or wrong?"),
        buckets: [b("নৈতিক", "Ethical"), b("অনৈতিক", "Unethical")],
        items: [
          {t: b("অ্যাসাইনমেন্টে উইকিপিডিয়ার তথ্য নিয়ে নিজের ভাষায় লিখে উৎস উল্লেখ করা", "Using Wikipedia facts in an assignment, rewriting them in your own words and citing the source"), b: 0},
          {t: b("ফ্রি ও ওপেন সোর্স সফটওয়্যার বন্ধুকে কপি করে দেওয়া", "Giving a friend a copy of free, open-source software"), b: 0},
          {t: b("বন্ধুর ফোন খোলা পেয়ে তার মেসেজ পড়ে ফেলা", "Reading a friend's messages because their phone was unlocked"), b: 1},
          {t: b("টাকা দিয়ে কেনা সফটওয়্যারের কপি বিক্রি করা", "Selling copies of software you paid for"), b: 1},
          {t: b("কারও ছবি বিকৃত করে ফেসবুকে পোস্ট করা", "Posting an edited, mocking photo of someone on Facebook"), b: 1},
          {t: b("ফিশিং লিংক চিনতে পেরে পরিবারকে সতর্ক করা", "Spotting a phishing link and warning your family"), b: 0}
        ]},

      {id: "impact", type: "lesson", tag: b("সমাজে প্রভাব", "Impact on society"),
        h: b("লাভ আর ঝুঁকি দুটোই", "Gains and risks together"),
        mock: {type: "table", cols: [b("ইতিবাচক", "Positive"), b("নেতিবাচক", "Negative")], rows: [
          [b("ঘরে বসে সেবা: বিল, ভর্তি, ব্যাংকিং", "Services from home: bills, admissions, banking"), b("অনলাইন প্রতারণা আর তথ্য চুরি", "Online fraud and data theft")],
          [b("নতুন পেশা: ফ্রিল্যান্সার, ডেভেলপার, ডেটা বিশ্লেষক", "New jobs: freelancers, developers, data analysts"), b("কিছু পুরোনো পেশায় কাজ কমে যাওয়া", "Fewer jobs in some older trades")],
          [b("দূর থেকে শিক্ষা ও চিকিৎসা", "Education and healthcare at a distance"), b("আসক্তি, কম ঘুম, চোখের সমস্যা", "Addiction, less sleep, eye strain")],
          [b("দ্রুত সংবাদ ও তথ্য", "Fast news and information"), b("গুজব আর ভুয়া খবর দ্রুত ছড়ানো", "Rumours and fake news spread fast")]
        ]},
        p2: b("প্রযুক্তি নিজে ভালো বা খারাপ নয়, ব্যবহারের ধরনই ফল ঠিক করে। কোনো খবর শেয়ার করার আগে উৎস যাচাই করা দায়িত্বশীল নাগরিকের কাজ।", "Technology itself isn't good or bad; how it's used decides the outcome. Checking the source before sharing news is part of being a responsible citizen.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("\"গ্লোবাল ভিলেজ\" ধারণাটি কার?", "Whose idea is the \"global village\"?"),
            o: [b("বিল গেটস", "Bill Gates"), b("মার্শাল ম্যাকলুহান", "Marshall McLuhan"), b("রিচার্ড ফাইনম্যান", "Richard Feynman"), b("টিম বার্নার্স-লি", "Tim Berners-Lee")], a: 1, why: b("কানাডার চিন্তাবিদ, ১৯৬০-এর দশকে।", "A Canadian thinker, in the 1960s.")},
          {q: b("দূর থেকে ভিডিও কলে চিকিৎসা পরামর্শকে কী বলে?", "What is medical advice over a video call called?"),
            o: [b("টেলিমেডিসিন", "Telemedicine"), b("ক্রায়োসার্জারি", "Cryosurgery"), b("বায়োমেট্রিক্স", "Biometrics"), b("ই-কমার্স", "E-commerce")], a: 0, why: b("টেলি মানে দূর।", "Tele means far.")},
          {q: b("ফ্লাইট সিমুলেটরে কোন প্রযুক্তি ব্যবহার হয়?", "Which technology does a flight simulator use?"),
            o: [b("ন্যানোটেকনোলজি", "Nanotechnology"), b("ভার্চুয়াল রিয়েলিটি", "Virtual reality"), b("বায়োইনফরমেটিক্স", "Bioinformatics"), b("জেনেটিক ইঞ্জিনিয়ারিং", "Genetic engineering")], a: 1, why: b("বাস্তবের মতো কৃত্রিম পরিবেশ।", "A realistic artificial environment.")},
          {q: b("কোনটি আচরণগত বায়োমেট্রিক?", "Which is a behavioural biometric?"),
            o: [b("আঙুলের ছাপ", "Fingerprint"), b("আইরিস", "Iris"), b("স্বাক্ষর", "Signature"), b("ডিএনএ", "DNA")], a: 2, why: b("স্বাক্ষর কাজের ধরন থেকে আসে।", "A signature comes from how you act.")},
          {q: b("ন্যানোটেকনোলজির পরিসর কোনটি?", "What size range is nanotechnology?"),
            o: [b("১–১০০ মিলিমিটার", "1–100 millimetres"), b("১–১০০ মাইক্রোমিটার", "1–100 micrometres"), b("১–১০০ ন্যানোমিটার", "1–100 nanometres"), b("১–১০০ মিটার", "1–100 metres")], a: 2, why: b("নামেই আছে।", "It's in the name.")},
          {q: b("ব্যাকটেরিয়া দিয়ে ইনসুলিন তৈরি কোন প্রযুক্তির উদাহরণ?", "Making insulin with bacteria is an example of:"),
            o: [b("রোবটিক্স", "Robotics"), b("জেনেটিক ইঞ্জিনিয়ারিং", "Genetic engineering"), b("ক্রায়োসার্জারি", "Cryosurgery"), b("ভার্চুয়াল রিয়েলিটি", "Virtual reality")], a: 1, why: b("ব্যাকটেরিয়ার ডিএনএ-তে পরিবর্তন আনা হয়।", "The bacteria's DNA is changed.")},
          {q: b("ভুয়া ব্যাংক বার্তা পাঠিয়ে পিন জেনে নেওয়াকে কী বলে?", "Getting a PIN with a fake bank message is:"),
            o: [b("স্প্যাম", "Spam"), b("পাইরেসি", "Piracy"), b("ফিশিং", "Phishing"), b("প্লেজিয়ারিজম", "Plagiarism")], a: 2, why: b("মাছ ধরার মতো টোপ ফেলা।", "Like casting bait for fish.")},
          {q: b("ক্রায়োসার্জারিতে সাধারণত কী ব্যবহার হয়?", "What does cryosurgery usually use?"),
            o: [b("লেজার আলো", "Laser light"), b("তরল নাইট্রোজেন", "Liquid nitrogen"), b("এক্স-রে", "X-rays"), b("উচ্চ তাপ", "High heat")], a: 1, why: b("ক্রায়ো মানে অতি ঠান্ডা।", "Cryo means extremely cold.")},
          {q: b("কৃত্রিম বুদ্ধিমত্তার ব্যবহার—", "Uses of artificial intelligence:"),
            st: [b("এক্সপার্ট সিস্টেম", "expert systems"), b("চালকবিহীন গাড়ি", "driverless cars"), b("ভাষা অনুবাদ", "language translation")],
            o: I2, a: 3, why: b("তিনটিই AI-এর ব্যবহার।", "All three use AI.")},
          {q: b("সফটওয়্যার পাইরেসি—", "Software piracy:"),
            st: [b("নৈতিকভাবে সমর্থনযোগ্য নয়", "is not ethically acceptable"), b("নির্মাতার আয় কমায়", "cuts the maker's income"), b("ওপেন সোর্স সফটওয়্যার কপি করাও পাইরেসি", "includes copying open-source software")],
            o: I2, a: 0, why: b("ওপেন সোর্স সফটওয়্যার কপি করার অনুমতি থাকে।", "Open-source software allows copying.")}
        ],
        tnote: b("নৈতিকতার প্রশ্নগুলোতে উত্তরের পর একটু আলোচনা করুন: বাস্তবে কে ক্ষতিগ্রস্ত হয়?", "After the ethics questions, discuss briefly: who actually gets hurt?")},

      {id: "cq", type: "cq", h: b("তানজিলার ফোন", "Tanjila's phone"),
        stem: [b("তানজিলা আঙুলের ছাপ দিয়ে ফোন খোলে। একদিন তার নম্বরে একটা বার্তা এল: \"আপনার মোবাইল ব্যাংক অ্যাকাউন্ট বন্ধ হবে, এখনই এই লিংকে পিন দিন।\" সে পিন দেয়নি, বরং পরিবারকে সতর্ক করেছে। এদিকে তার বড় ভাই অনলাইনে বিদেশি ক্রেতার জন্য গ্রাফিক ডিজাইনের কাজ করে আয় করেন।", "Tanjila unlocks her phone with a fingerprint. One day a message arrived: \"Your mobile banking account will be closed. Enter your PIN at this link now.\" She didn't enter it, and warned her family instead. Meanwhile her elder brother earns money online doing graphic design for foreign clients.")],
        parts: [
          {lv: "k", m: 1, q: b("বায়োমেট্রিক্স কী?", "What is biometrics?"),
            ans: b("মানুষের শরীরের গঠন বা আচরণের অনন্য বৈশিষ্ট্য মেপে তাকে শনাক্ত করার প্রযুক্তিকে বায়োমেট্রিক্স বলে।", "Biometrics is technology that identifies a person by measuring unique features of their body or behaviour.")},
          {lv: "u", m: 2, q: b("\"বিশ্বগ্রামে ঘরে বসেই কাজ করা যায়\" ব্যাখ্যা করো।", "Explain \"in the global village you can work from home\"."),
            ans: b("ইন্টারনেট ও যোগাযোগ প্রযুক্তির কারণে পৃথিবীর যেকোনো প্রান্তের প্রতিষ্ঠান অন্য দেশের দক্ষ মানুষকে দিয়ে কাজ করাতে পারে। কাজ বুঝে নেওয়া, জমা দেওয়া আর পারিশ্রমিক পাওয়া সবই অনলাইনে হয়, তাই দেশে বসেই বিদেশের কাজ করা যায়। একে ফ্রিল্যান্সিং বা আউটসোর্সিং বলে।", "Because of the internet and communication technology, organisations anywhere can hire skilled people in other countries. Getting the brief, delivering the work and being paid all happen online, so people can work for foreign clients from home. This is freelancing or outsourcing."),
            pts: [b("ইন্টারনেটের ভূমিকা", "The internet's role"), b("ফ্রিল্যান্সিং বা আউটসোর্সিং উল্লেখ", "Mentions freelancing or outsourcing")]},
          {lv: "a", m: 3, q: b("তানজিলার ফোন খোলার পদ্ধতিটি কীভাবে কাজ করে, ব্যাখ্যা করো।", "Explain how Tanjila's way of unlocking her phone works."),
            ans: b("এটি শারীরিক বায়োমেট্রিক পদ্ধতি। প্রথমবার সেন্সর তানজিলার আঙুলের রেখার নকশা (রিজ, শাখা, শেষ বিন্দু) পড়ে একটা গাণিতিক টেমপ্লেট হিসেবে ফোনে নিরাপদে রাখে। পরে আঙুল রাখলে সেন্সর আবার নকশা পড়ে, সফটওয়্যার রাখা টেমপ্লেটের সাথে মিলিয়ে দেখে; যথেষ্ট মিল থাকলে ফোন খোলে, না মিললে খোলে না। প্রতিটি মানুষের আঙুলের ছাপ আলাদা বলেই এটি কাজ করে।", "It's a physical biometric method. The first time, the sensor reads the pattern of Tanjila's fingerprint ridges (ridges, branches, end points) and stores it securely on the phone as a mathematical template. Later, when she touches the sensor, it reads the pattern again and the software compares it with the stored template; if they match closely enough the phone unlocks, otherwise it doesn't. It works because every person's fingerprint is different."),
            pts: [b("শারীরিক বায়োমেট্রিক শনাক্ত", "Identifies a physical biometric"), b("নিবন্ধন: টেমপ্লেট সংরক্ষণ", "Enrolment: storing a template"), b("যাচাই: মিলিয়ে দেখা", "Verification: comparing")]},
          {lv: "h", m: 4, q: b("তানজিলার কাছে আসা বার্তাটি বিশ্লেষণ করো। তার আচরণ কতটা যৌক্তিক ছিল, মত দাও।", "Analyse the message Tanjila received. How sensible was what she did?"),
            ans: [b("বার্তাটি ফিশিংয়ের লক্ষণে ভরা: ভয় দেখানো (অ্যাকাউন্ট বন্ধ হবে), তাড়া দেওয়া (এখনই), আর লিংকে পিন চাওয়া। কোনো ব্যাংক বা মোবাইল ব্যাংকিং সেবা কখনো বার্তায় বা লিংকে পিন চায় না। পিন দিলে প্রতারক অ্যাকাউন্টের টাকা তুলে নিতে পারত।", "The message is full of phishing signs: a threat (the account will close), urgency (now), and a link asking for the PIN. No bank or mobile banking service ever asks for a PIN by message or link. With the PIN, a fraudster could have emptied the account."),
              b("তানজিলার আচরণ পুরোপুরি যৌক্তিক। সে পিন দেয়নি, তাই ক্ষতি হয়নি; পরিবারকে সতর্ক করায় অন্যরাও ঝুঁকি থেকে বেঁচেছে। আরও ভালো হতো যদি সে লিংকে না চেপে সেবাদাতার অফিশিয়াল নম্বরে জানাত আর বার্তাটি স্প্যাম হিসেবে রিপোর্ট করত।", "What Tanjila did was entirely sensible. She didn't enter the PIN, so nothing was lost, and warning her family protected them too. Even better would be to report the message to the provider's official number, without tapping the link, and mark it as spam.")],
            pts: [b("ফিশিং শনাক্ত", "Identifies phishing"), b("লক্ষণগুলো বিশ্লেষণ", "Analyses the warning signs"), b("পিন দিলে কী হতো", "What would have happened"), b("আচরণের যৌক্তিক মূল্যায়ন", "Reasoned judgement of her action")]}
        ],
        tnote: b("উচ্চতর দক্ষতার অংশ আলোচনার সময় শিক্ষার্থীদের নিজের পাওয়া সন্দেহজনক বার্তার অভিজ্ঞতা জিজ্ঞেস করুন (পিন বা পাসওয়ার্ড ছাড়া)।", "When discussing the higher-skills part, ask students about suspicious messages they've had (without sharing any PIN or password).")},

      {id: "end", type: "end"}
    ]
  };
})();
