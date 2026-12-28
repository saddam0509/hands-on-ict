/* Class 8, Chapter 2: Computer networks.
   2027 additions (satellite internet, GEO/MEO/LEO, Starlink) built from news reports of the book's plan; check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["8-2"] = {
    cls: "8", n: 2, mins: 98,
    title: b("কম্পিউটার নেটওয়ার্ক", "Computer networks"),
    blurb: b("কয়েকটা কম্পিউটার জুড়লে কী লাভ, ছোট থেকে বড় নেটওয়ার্কের ধরন, রাউটার-সুইচের কাজ, তার আর তারবিহীন সংযোগ, নেটওয়ার্ক সাজানোর নকশা, আর স্যাটেলাইট থেকে ইন্টারনেট।", "What you gain by linking computers, network types from small to large, what routers and switches do, wired and wireless links, network layouts, and internet from satellites."),
    outcomes: [
      b("কম্পিউটার নেটওয়ার্ক কী ও এর সুবিধা বলতে পারবে", "Say what a network is and why it helps"),
      b("প্যান, ল্যান, ম্যান ও ওয়্যানের পার্থক্য করতে পারবে", "Tell PAN, LAN, MAN and WAN apart"),
      b("নেটওয়ার্কের যন্ত্রগুলোর কাজ বলতে পারবে", "Describe what network devices do"),
      b("তার ও তারবিহীন মাধ্যমের উদাহরণ দিতে পারবে", "Give examples of wired and wireless media"),
      b("বাস, রিং, স্টার ও মেশ টপোলজির তুলনা করতে পারবে", "Compare bus, ring, star and mesh topologies"),
      b("স্যাটেলাইট ইন্টারনেট কীভাবে কাজ করে আর জিইও, এমইও ও এলইও কক্ষপথের পার্থক্য বলতে পারবে", "Explain how satellite internet works and the difference between GEO, MEO and LEO orbits")
    ],
    summary: [
      b("দুই বা ততোধিক কম্পিউটার যুক্ত হয়ে তথ্য ও যন্ত্র ভাগাভাগি করলে তাকে কম্পিউটার নেটওয়ার্ক বলে।", "Two or more computers linked to share data and devices form a computer network."),
      b("আকার অনুযায়ী: প্যান (একজনের চারপাশে), ল্যান (একটা ভবন), ম্যান (একটা শহর), ওয়্যান (দেশ বা পুরো পৃথিবী)। ইন্টারনেট সবচেয়ে বড় ওয়্যান।", "By size: PAN (around one person), LAN (a building), MAN (a city), WAN (a country or the world). The internet is the largest WAN."),
      b("সুইচ এক নেটওয়ার্কের কম্পিউটারগুলো জোড়ে; রাউটার আলাদা নেটওয়ার্ককে, যেমন বাসার নেটওয়ার্ককে ইন্টারনেটের সাথে, জোড়ে।", "A switch links computers in one network; a router links separate networks, such as your home network and the internet."),
      b("তারের মাধ্যম: টুইস্টেড পেয়ার, কো-অ্যাক্সিয়াল, অপটিক্যাল ফাইবার। তারবিহীন: ওয়াই-ফাই, ব্লুটুথ, মোবাইল নেটওয়ার্ক।", "Wired media: twisted pair, coaxial, optical fibre. Wireless: Wi-Fi, Bluetooth, mobile networks."),
      b("টপোলজি হলো নেটওয়ার্কের কম্পিউটারগুলো কীভাবে সাজানো। স্টার সবচেয়ে প্রচলিত; মেশ সবচেয়ে নির্ভরযোগ্য কিন্তু খরচ বেশি।", "Topology is how the computers in a network are arranged. Star is the most common; mesh is the most reliable but costs most."),
      b("স্যাটেলাইট ইন্টারনেট তারবিহীন দূর এলাকায় কাজে লাগে। জিইও অনেক উঁচুতে স্থির থাকে, এলইও সবচেয়ে নিচে বলে দেরি কম; স্টারলিংক এলইও স্যাটেলাইট ব্যবহার করে।", "Satellite internet helps remote places without cables. GEO sits still very high up; LEO is lowest, so it lags least. Starlink uses LEO satellites.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: ল্যাবে একটা প্রিন্টার।", "First question: one printer in the lab.")},
        {m: 12, t: b("নেটওয়ার্কের সুবিধা আর আকার অনুযায়ী ধরন; বাছাই খেলা।", "Benefits and network types by size; the sorting game.")},
        {m: 10, t: b("যন্ত্রপাতি আর মাধ্যম। স্কুলের রাউটার বা সুইচ থাকলে দেখান।", "Devices and media. Show the school's router or switch if there is one.")},
        {m: 15, t: b("টপোলজি ল্যাব: প্রজেক্টরে তার কেটে দেখুন কে বিচ্ছিন্ন হয়।", "Topology lab: cut cables on the projector and see who gets cut off.")},
        {m: 8, t: b("সিদ্ধান্তের প্রশ্ন: হাসপাতালের নেটওয়ার্ক।", "Decision question: a hospital network.")},
        {m: 15, t: b("স্যাটেলাইট ইন্টারনেট আর তিন কক্ষপথ। বোর্ডে পৃথিবী আর তিনটা বৃত্ত এঁকে উচ্চতা দেখান। তারপর জোড়া মেলানো আর দ্বীপের স্কুলের প্রশ্ন।", "Satellite internet and the three orbits. Draw the Earth and three circles on the board to show the heights. Then the matching game and the island school question.")},
        {m: 30, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("তোমার ফোন আর ব্লুটুথ হেডফোন মিলে কোন ধরনের নেটওয়ার্ক?", "Your phone and Bluetooth headphones together form which kind of network?"),
        b("সমুদ্রের নিচ দিয়ে কেন ফাইবার অপটিক তার বসানো হয়?", "Why are fibre optic cables laid under the sea?"),
        b("স্কুলের ল্যাবে স্টার টপোলজি ভালো, নাকি বাস? কেন?", "Is star or bus better for a school lab? Why?")
      ],
      homework: b("তোমার বাসা বা স্কুলে কোন কোন যন্ত্র ইন্টারনেটের সাথে যুক্ত, তার একটা নকশা আঁকো। কোথায় রাউটার আছে আর কোনটা তার দিয়ে, কোনটা তারবিহীন যুক্ত, তা চিহ্নিত করো।", "Draw a diagram of the devices connected to the internet at your home or school. Mark where the router is, and which devices are wired and which wireless.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ল্যাবে একটা মাত্র প্রিন্টার", "Only one printer in the lab"),
        p: b("স্কুলের ল্যাবে ২০টা কম্পিউটার, কিন্তু প্রিন্টার একটা। প্রতিবার ছাপতে হলে ফাইল পেনড্রাইভে নিয়ে প্রিন্টারের পাশের কম্পিউটারে যেতে হয়। লম্বা লাইন হয়।", "The school lab has 20 computers but only one printer. To print, you copy your file to a pen drive and walk to the computer next to the printer. The queue is long."),
        q: b("সবচেয়ে ভালো সমাধান কী?", "What's the best fix?"),
        opts: [
          {t: b("আরও ১৯টা প্রিন্টার কেনা", "Buy 19 more printers"), s: 1,
            res: b("কাজ হবে, কিন্তু অনেক খরচ, আর বেশির ভাগ প্রিন্টার বসেই থাকবে।", "It would work, but it's very costly and most printers would sit idle.")},
          {t: b("সব কম্পিউটার আর প্রিন্টারকে একটা নেটওয়ার্কে জোড়া", "Connect every computer and the printer in one network"), s: 2,
            res: b("ঠিক। নেটওয়ার্কে থাকলে যেকোনো কম্পিউটার থেকে সরাসরি একই প্রিন্টারে ছাপা যায়, ফাইলও ভাগ করা যায়। আজ শিখবে নেটওয়ার্ক কী, কত রকম, আর কীভাবে সাজানো হয়।", "Right. On a network, any computer can print straight to the same printer and share files too. Today you'll learn what networks are, the kinds, and how they're laid out.")},
          {t: b("ছাপার কাজ বন্ধ করে দেওয়া", "Stop printing altogether"), s: 0,
            res: b("সমস্যা এড়ানো হলো, সমাধান হলো না।", "That avoids the problem instead of solving it.")}
        ]},

      {id: "what", type: "lesson", tag: b("নেটওয়ার্ক", "Networks"),
        h: b("জুড়লে কী লাভ", "What linking computers gives you"),
        p: b("দুই বা তার বেশি কম্পিউটার বা যন্ত্র তার দিয়ে বা তারবিহীনভাবে যুক্ত হয়ে তথ্য আদান-প্রদান করলে তাকে কম্পিউটার নেটওয়ার্ক বলে।", "When two or more computers or devices are linked, by cable or wirelessly, to exchange data, they form a computer network."),
        terms: [
          [b("যন্ত্র ভাগাভাগি", "Sharing devices"), b("একটা প্রিন্টার বা স্ক্যানার সবাই ব্যবহার করে", "Everyone uses one printer or scanner")],
          [b("তথ্য ভাগাভাগি", "Sharing files"), b("পেনড্রাইভ ছাড়াই ফাইল পাঠানো", "Send files without a pen drive")],
          [b("ইন্টারনেট ভাগাভাগি", "Sharing the internet"), b("একটা সংযোগ অনেকে মিলে", "One connection for many")],
          [b("যোগাযোগ", "Communication"), b("বার্তা, ইমেইল, ভিডিও কল", "Messages, email, video calls")]
        ],
        mock: {type: "table", cols: [b("ধরন", "Type"), b("কতটা জায়গা", "How big"), b("উদাহরণ", "Example")], rows: [
          [b("প্যান", "PAN"), b("একজন মানুষের চারপাশে, কয়েক মিটার", "Around one person, a few metres"), b("ফোন আর ব্লুটুথ হেডফোন", "Phone and Bluetooth headphones")],
          [b("ল্যান", "LAN"), b("একটা ঘর বা ভবন", "A room or building"), b("স্কুলের কম্পিউটার ল্যাব", "The school computer lab")],
          [b("ম্যান", "MAN"), b("একটা শহর", "A city"), b("শহরজুড়ে কেব্‌ল টিভি বা ব্রডব্যান্ড", "City-wide cable TV or broadband")],
          [b("ওয়্যান", "WAN"), b("দেশ, মহাদেশ, পুরো পৃথিবী", "A country, a continent, the world"), b("ইন্টারনেট, ব্যাংকের সারা দেশের শাখা", "The internet, a bank's branches nationwide")]
        ]}},

      {id: "sizeSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন ধরনের নেটওয়ার্ক?", "Which kind of network?"),
        buckets: [b("প্যান", "PAN"), b("ল্যান", "LAN"), b("ম্যান", "MAN"), b("ওয়্যান", "WAN")],
        items: [
          {t: b("স্মার্টওয়াচ আর ফোন", "A smartwatch and a phone"), b: 0},
          {t: b("একটা অফিসের ১৫টা কম্পিউটার", "Fifteen computers in one office"), b: 1},
          {t: b("একটা শহরের সব সরকারি অফিস জুড়ে নেটওয়ার্ক", "A network linking all government offices in a city"), b: 2},
          {t: b("ইন্টারনেট", "The internet"), b: 3},
          {t: b("স্কুলের কম্পিউটার ল্যাব", "The school computer lab"), b: 1},
          {t: b("ব্লুটুথে ফোন থেকে স্পিকারে গান", "Music from a phone to a speaker over Bluetooth"), b: 0},
          {t: b("বিভিন্ন দেশের বিমানবন্দরের টিকিট ব্যবস্থা", "Airline booking across airports in many countries"), b: 3}
        ]},

      {id: "devices", type: "lesson", tag: b("যন্ত্র ও মাধ্যম", "Devices and media"),
        h: b("নেটওয়ার্ক কী দিয়ে চলে", "What a network runs on"),
        terms: [
          [b("নেটওয়ার্ক কার্ড (এনআইসি)", "Network card (NIC)"), b("প্রতিটা কম্পিউটারকে নেটওয়ার্কে যোগ হওয়ার সামর্থ্য দেয়।", "Lets each computer join the network.")],
          [b("হাব", "Hub"), b("সব কম্পিউটার জোড়ে, তবে যা আসে সবাইকে পাঠায়।", "Joins computers, but sends everything to everyone.")],
          [b("সুইচ", "Switch"), b("হাবের মতো, তবে বুদ্ধিমান: তথ্য শুধু যার জন্য, তাকেই পাঠায়।", "Like a hub but smarter: sends data only to the computer it's for.")],
          [b("রাউটার", "Router"), b("আলাদা নেটওয়ার্ক জোড়ে, যেমন বাসার নেটওয়ার্ককে ইন্টারনেটের সাথে। ওয়াই-ফাইও দেয়।", "Links separate networks, like your home network and the internet. Often provides Wi-Fi too.")],
          [b("মডেম", "Modem"), b("ফোন লাইন বা কেব্‌লের সংকেতকে কম্পিউটারের বোঝার মতো করে।", "Turns the signal from a phone line or cable into one the computer understands.")]
        ],
        p2: b("তারের মাধ্যম: টুইস্টেড পেয়ার (ল্যানের সাধারণ তার), কো-অ্যাক্সিয়াল (টিভির তার), অপটিক্যাল ফাইবার (আলো দিয়ে সবচেয়ে দ্রুত তথ্য যায়, সমুদ্রের নিচেও বসানো)। তারবিহীন: ওয়াই-ফাই, ব্লুটুথ, মোবাইল নেটওয়ার্ক আর কৃত্রিম উপগ্রহ।", "Wired media: twisted pair (the usual LAN cable), coaxial (TV cable), optical fibre (carries data as light, fastest of all, even under the sea). Wireless: Wi-Fi, Bluetooth, mobile networks and satellites.")},

      {id: "topoIntro", type: "lesson", tag: b("টপোলজি", "Topology"),
        h: b("নেটওয়ার্কের নকশা", "The shape of a network"),
        terms: [
          [b("বাস", "Bus"), b("সব কম্পিউটার একটা মূল তারে যুক্ত। সস্তা, কিন্তু মূল তার কাটলে সব অচল।", "Every computer is on one main cable. Cheap, but cut the main cable and everything stops.")],
          [b("রিং", "Ring"), b("কম্পিউটারগুলো বৃত্তের মতো যুক্ত, তথ্য ঘুরে ঘুরে যায়। একটা জায়গায় কাটলেই চক্র ভাঙে।", "Computers are linked in a circle and data travels round. One break stops the loop.")],
          [b("স্টার", "Star"), b("সবাই মাঝের একটা সুইচ বা হাবে যুক্ত। একটা তার কাটলে শুধু সেই কম্পিউটার বিচ্ছিন্ন; তবে সুইচ নষ্ট হলে সব বন্ধ।", "Everyone is linked to a central switch or hub. One cut cable isolates just that computer, but if the switch fails, everything stops.")],
          [b("মেশ", "Mesh"), b("প্রতিটা কম্পিউটার বাকি সবার সাথে সরাসরি যুক্ত। খুব নির্ভরযোগ্য, কিন্তু তার আর খরচ অনেক।", "Every computer links directly to every other. Very reliable, but lots of cable and cost.")]
        ]},

      {id: "topoLab", type: "lab", lab: "topology", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("তার কেটে দেখো", "Cut a cable and see"),
        tnote: b("প্রতিটা টপোলজিতে তার কাটার আগে শিক্ষার্থীদের অনুমান করতে বলুন কে কে বিচ্ছিন্ন হবে, তারপর মিলিয়ে দেখুন।", "Before cutting a cable in each layout, ask students to predict who'll be cut off, then check.")},

      {id: "hospital", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("হাসপাতালের নেটওয়ার্ক", "A hospital network"),
        p: b("একটা হাসপাতালের জরুরি বিভাগের কম্পিউটারগুলোর নেটওয়ার্ক কখনো বন্ধ হওয়া চলবে না, কারণ রোগীর তথ্য সব সময় দরকার। খরচ একটু বেশি হলেও সমস্যা নেই।", "The emergency department's computers must never lose their network, because patient records are needed at all times. A higher cost is fine."),
        q: b("কোন টপোলজি সবচেয়ে উপযুক্ত?", "Which topology fits best?"),
        opts: [
          {t: b("বাস", "Bus"), s: 0,
            res: b("মূল তারে একটা ত্রুটি হলেই পুরো নেটওয়ার্ক বন্ধ। জরুরি বিভাগে এটা ঝুঁকিপূর্ণ।", "One fault on the main cable stops the whole network. Too risky for emergencies.")},
          {t: b("স্টার", "Star"), s: 1,
            res: b("ভালো ও প্রচলিত, তবে মাঝের সুইচ নষ্ট হলে সব বন্ধ হয়ে যায়।", "Good and common, but if the central switch fails, everything stops.")},
          {t: b("মেশ", "Mesh"), s: 2,
            res: b("ঠিক। মেশে প্রতিটা কম্পিউটারের অনেক পথ থাকে, তাই একটা তার নষ্ট হলেও অন্য পথে তথ্য যায়। খরচ বেশি, কিন্তু এখানে নির্ভরযোগ্যতাই আসল।", "Right. In a mesh, each computer has many paths, so data finds another route if one cable fails. It costs more, but reliability matters most here.")}
        ]},

      {id: "satNet", type: "lesson", tag: b("স্যাটেলাইট ইন্টারনেট", "Satellite internet"),
        h: b("আকাশ থেকে ইন্টারনেট", "Internet from the sky"),
        p: b("যেখানে ফাইবার তার বা মোবাইল টাওয়ার পৌঁছায়নি, যেমন দূর পাহাড়, চর, গভীর সমুদ্রের জাহাজ, কিংবা ঝড়-বন্যায় তার ছিঁড়ে গেলে, সেখানে ইন্টারনেট আসতে পারে কৃত্রিম উপগ্রহ বা স্যাটেলাইট থেকে। বাড়ির ছাদের ডিশ অ্যান্টেনা স্যাটেলাইটের সাথে কথা বলে, আর স্যাটেলাইট কথা বলে মাটির **গ্রাউন্ড স্টেশনের** সাথে, যেটা মূল ইন্টারনেটে যুক্ত।",
          "Where fibre cables and mobile towers don't reach, such as far-off hills, river islands, ships at sea, or when storms and floods cut the cables, the internet can come from a satellite. A dish antenna on the roof talks to the satellite, and the satellite talks to a **ground station** that is connected to the main internet."),
        terms: [
          [b("জিইও (GEO)", "GEO"), b("প্রায় ৩৬,০০০ কিমি উঁচুতে। পৃথিবীর সাথে সমান তালে ঘোরে বলে আকাশে এক জায়গায় স্থির মনে হয়। টিভি সম্প্রচারে বেশি ব্যবহার হয়; দূরত্ব বেশি বলে ইন্টারনেটে দেরি (ল্যাগ) বেশি।", "About 36,000 km up. It turns at the same pace as the Earth, so it seems to stay still in the sky. Widely used for TV; it's so far away that the internet lags.")],
          [b("এমইও (MEO)", "MEO"), b("মাঝারি উচ্চতা, প্রায় ২,০০০ থেকে ৩৬,০০০ কিমির মধ্যে। জিপিএস-এর স্যাটেলাইটগুলো প্রায় ২০,০০০ কিমি উঁচুতে থাকে।", "Middle height, between about 2,000 and 36,000 km. GPS satellites sit about 20,000 km up.")],
          [b("এলইও (LEO)", "LEO"), b("সবচেয়ে নিচে, ২,০০০ কিমির কম উচ্চতায়। কাছে বলে দেরি কম, কিন্তু দ্রুত সরে যায়, তাই অনেকগুলো স্যাটেলাইট একসাথে লাগে।", "The lowest, under 2,000 km. Being close means little lag, but each one moves fast, so many satellites are needed together.")],
          [b("স্টারলিংক", "Starlink"), b("হাজার হাজার এলইও স্যাটেলাইট দিয়ে ইন্টারনেট দেওয়ার একটা সেবা। বাংলাদেশেও এমন সেবা চালু হয়েছে।", "A service that provides internet with thousands of LEO satellites. Services like this have started in Bangladesh too.")]
        ],
        box: {t: b("সাধারণভাবে স্যাটেলাইট ইন্টারনেট ফাইবারের চেয়ে দামি। তাই শহরে ফাইবারই বেশি চলে, আর স্যাটেলাইট কাজে লাগে যেখানে তার নেই।", "Satellite internet is usually more expensive than fibre. So cities mostly use fibre, and satellites help where there are no cables.")}},

      {id: "orbitMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("আকাশের ইন্টারনেট: জোড়া মেলাও", "Internet from the sky: match the pairs"),
        how: b("বাঁ দিকের শব্দের সাথে ডান দিকের ঠিক বর্ণনা মেলাও।", "Match each word to the right description."),
        pairs: [
          [b("জিইও", "GEO"), b("প্রায় ৩৬,০০০ কিমি, আকাশে স্থির মনে হয়", "About 36,000 km, seems still in the sky")],
          [b("এমইও", "MEO"), b("মাঝারি উচ্চতা, জিপিএস স্যাটেলাইট", "Middle height, GPS satellites")],
          [b("এলইও", "LEO"), b("সবচেয়ে নিচে, দেরি সবচেয়ে কম", "Lowest, with the least lag")],
          [b("গ্রাউন্ড স্টেশন", "Ground station"), b("স্যাটেলাইটকে মূল ইন্টারনেটে জোড়ে", "Joins the satellite to the main internet")],
          [b("ডিশ অ্যান্টেনা", "Dish antenna"), b("বাড়ির ছাদ থেকে স্যাটেলাইটের সাথে কথা বলে", "Talks to the satellite from the roof")],
          [b("অপটিক্যাল ফাইবার", "Optical fibre"), b("আলো দিয়ে তারের ভেতর দিয়ে তথ্য পাঠায়", "Sends data as light through a cable")]
        ],
        tnote: b("খেলার পর একটা মানচিত্রে দেখান কোন কোন জায়গায় ফাইবার পৌঁছানো কঠিন: পার্বত্য এলাকা, চর, উপকূলের দ্বীপ।", "After the game, show on a map where fibre is hard to reach: the hill districts, river islands, coastal islands.")},

      {id: "islandChoice", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("দ্বীপের স্কুলে অনলাইন ক্লাস", "Online classes at an island school"),
        p: b("বঙ্গোপসাগরের একটা ছোট দ্বীপের স্কুলে মোবাইল নেটওয়ার্ক খুব দুর্বল, আর ফাইবার তার নেই। প্রধান শিক্ষক চান শিক্ষার্থীরা ঢাকার শিক্ষকের সাথে সরাসরি ভিডিও ক্লাস করুক।", "A small island school in the Bay of Bengal has a very weak mobile signal and no fibre cable. The head teacher wants students to join live video classes with a teacher in Dhaka."),
        q: b("কোন সংযোগ সবচেয়ে ভালো হবে?", "Which connection would work best?"),
        opts: [
          {t: b("জিইও স্যাটেলাইট ইন্টারনেট", "GEO satellite internet"), s: 1,
            res: b("কাজ চলবে, কিন্তু অনেক দূরের স্যাটেলাইট বলে ভিডিও কলে কথা দেরিতে পৌঁছাবে।", "It works, but the satellite is so far away that speech in a video call arrives late.")},
          {t: b("এলইও স্যাটেলাইট ইন্টারনেট", "LEO satellite internet"), s: 2,
            res: b("ঠিক। কাছের স্যাটেলাইট বলে দেরি কম, তাই সরাসরি ভিডিও ক্লাস ভালো চলবে। খরচের হিসাব অবশ্য আগে করে নিতে হবে।", "Right. The satellites are close, so there's little lag and live video works well. The cost has to be worked out first, though.")},
          {t: b("ব্লুটুথ", "Bluetooth"), s: 0,
            res: b("ব্লুটুথ কয়েক মিটার দূরত্বে চলে, ঢাকা পর্যন্ত যাবে না।", "Bluetooth reaches a few metres, not all the way to Dhaka.")}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কোন কক্ষপথের স্যাটেলাইটে ইন্টারনেটের দেরি সবচেয়ে কম?", "Which orbit gives the least internet lag?"),
            o: [b("জিইও", "GEO"), b("এমইও", "MEO"), b("এলইও", "LEO"), b("সবগুলোতে সমান", "All the same")], a: 2,
            why: b("এলইও সবচেয়ে কাছে, তাই সংকেত তাড়াতাড়ি পৌঁছায়।", "LEO is closest, so signals arrive fastest.")},
          {q: b("স্যাটেলাইটকে মূল ইন্টারনেটের সাথে যুক্ত করে কোনটি?", "What connects a satellite to the main internet?"),
            o: [b("ব্লুটুথ", "Bluetooth"), b("গ্রাউন্ড স্টেশন", "A ground station"), b("পেনড্রাইভ", "A pen drive"), b("প্রিন্টার", "A printer")], a: 1,
            why: b("গ্রাউন্ড স্টেশন মাটিতে থেকে স্যাটেলাইট আর ইন্টারনেটের মাঝে সেতুর কাজ করে।", "The ground station on Earth bridges the satellite and the internet.")},
          {q: b("একটা ভবনের ভেতরের নেটওয়ার্ককে কী বলে?", "What is a network inside one building called?"),
            o: [b("ল্যান", "LAN"), b("ম্যান", "MAN"), b("ওয়্যান", "WAN"), b("প্যান", "PAN")], a: 0,
            why: b("লোকাল এরিয়া নেটওয়ার্ক।", "Local area network.")},
          {q: b("সবচেয়ে বড় ওয়্যান কোনটি?", "Which is the largest WAN?"),
            o: [b("স্কুল ল্যাব", "A school lab"), b("ব্লুটুথ", "Bluetooth"), b("ইন্টারনেট", "The internet"), b("হাব", "A hub")], a: 2,
            why: b("পুরো পৃথিবীজুড়ে।", "It spans the world.")},
          {q: b("বাসার নেটওয়ার্ককে ইন্টারনেটের সাথে যুক্ত করে কোন যন্ত্র?", "Which device connects a home network to the internet?"),
            o: [b("হাব", "Hub"), b("রাউটার", "Router"), b("প্রিন্টার", "Printer"), b("স্পিকার", "Speaker")], a: 1,
            why: b("রাউটার আলাদা নেটওয়ার্ক জোড়ে।", "A router links separate networks.")},
          {q: b("কোন মাধ্যমে আলোর মাধ্যমে সবচেয়ে দ্রুত তথ্য যায়?", "Which medium carries data as light, fastest of all?"),
            o: [b("টুইস্টেড পেয়ার", "Twisted pair"), b("কো-অ্যাক্সিয়াল", "Coaxial"), b("ব্লুটুথ", "Bluetooth"), b("অপটিক্যাল ফাইবার", "Optical fibre")], a: 3,
            why: b("সমুদ্রের নিচেও বসানো হয়।", "It's even laid under the sea.")},
          {q: b("কোন টপোলজিতে মূল তার কাটলে পুরো নেটওয়ার্ক অচল হয়?", "In which topology does cutting the main cable stop the whole network?"),
            o: [b("স্টার", "Star"), b("মেশ", "Mesh"), b("বাস", "Bus"), b("কোনোটিই না", "None")], a: 2,
            why: b("সবাই একটা মূল তারে যুক্ত।", "Everyone shares one main cable.")},
          {q: b("সুইচ সম্পর্কে—", "About a switch:"),
            st: [b("এক নেটওয়ার্কের কম্পিউটারগুলো জোড়ে", "it links computers in one network"), b("তথ্য শুধু যার জন্য তাকে পাঠায়", "it sends data only where it's meant to go"), b("বাসার নেটওয়ার্ককে ইন্টারনেটে জোড়ে", "it connects a home network to the internet")],
            o: I2, a: 0, why: b("ইন্টারনেটে জোড়ে রাউটার, তাই iii ঠিক নয়।", "That's the router's job, so iii is wrong.")},
          {q: b("ফোন আর ব্লুটুথ হেডফোন মিলে কোন নেটওয়ার্ক?", "A phone and Bluetooth headphones form which network?"),
            o: [b("ম্যান", "MAN"), b("প্যান", "PAN"), b("ওয়্যান", "WAN"), b("ল্যান", "LAN")], a: 1,
            why: b("একজন মানুষের চারপাশে।", "Around one person.")},
          {q: b("সবচেয়ে নির্ভরযোগ্য কিন্তু ব্যয়বহুল টপোলজি কোনটি?", "Which topology is most reliable but most costly?"),
            o: [b("বাস", "Bus"), b("রিং", "Ring"), b("স্টার", "Star"), b("মেশ", "Mesh")], a: 3,
            why: b("সবাই সবার সাথে সরাসরি যুক্ত।", "Everyone links directly to everyone.")}
        ]},

      {id: "cq", type: "cq", h: b("নতুন কম্পিউটার ল্যাব", "The new computer lab"),
        stem: [b("একটা স্কুলে ৩০টা কম্পিউটার নিয়ে নতুন ল্যাব বসানো হচ্ছে। প্রধান শিক্ষক চান সব কম্পিউটার থেকে একটা প্রিন্টারে ছাপা যাক আর সবাই ইন্টারনেট পাক। টেকনিশিয়ান প্রস্তাব দিলেন সব কম্পিউটার একটা মূল তারে জুড়ে দেওয়ার, কারণ খরচ কম। আইসিটি শিক্ষক বললেন, প্রতিটা কম্পিউটার মাঝের একটা সুইচে জোড়া ভালো, আর সুইচ থেকে রাউটারের মাধ্যমে ইন্টারনেট দেওয়া যায়।", "A school is setting up a new lab with 30 computers. The head teacher wants every computer to print to one printer and get internet access. The technician proposed joining every computer to one main cable because it's cheap. The ICT teacher said it's better to connect each computer to a central switch, and provide internet from the switch through a router.")],
        parts: [
          {lv: "k", m: 1, q: b("কম্পিউটার নেটওয়ার্ক কী?", "What is a computer network?"),
            ans: b("দুই বা ততোধিক কম্পিউটার বা যন্ত্র তার দিয়ে বা তারবিহীনভাবে যুক্ত হয়ে তথ্য ও যন্ত্র ভাগাভাগি করলে তাকে কম্পিউটার নেটওয়ার্ক বলে।", "A computer network is two or more computers or devices linked, by cable or wirelessly, to share data and devices.")},
          {lv: "u", m: 2, q: b("ল্যাবের নেটওয়ার্কটি কোন ধরনের? ব্যাখ্যা করো।", "What kind of network is the lab's? Explain."),
            ans: b("ল্যাবের নেটওয়ার্কটি ল্যান, অর্থাৎ লোকাল এরিয়া নেটওয়ার্ক। কারণ এর সব কম্পিউটার একটা ঘর বা ভবনের মতো ছোট জায়গার ভেতরে যুক্ত থাকবে।", "It's a LAN, a local area network, because all its computers are connected within a small area such as one room or building."),
            pts: [b("ল্যান শনাক্ত", "Identifies LAN"), b("ছোট এলাকার যুক্তি", "Small-area reason")]},
          {lv: "a", m: 3, q: b("টেকনিশিয়ানের প্রস্তাবিত নকশার একটা ঝুঁকি ব্যাখ্যা করো।", "Explain one risk of the technician's proposed layout."),
            ans: b("টেকনিশিয়ানের প্রস্তাবিত নকশাটি বাস টপোলজি, যেখানে সব কম্পিউটার একটা মূল তারে যুক্ত। এর বড় ঝুঁকি হলো, মূল তারের কোথাও কেটে গেলে বা নষ্ট হলে সংকেত আর চলতে পারে না, তাই ৩০টা কম্পিউটারের পুরো নেটওয়ার্কই অচল হয়ে যায়। কোথায় সমস্যা হলো, তা খুঁজে বের করাও কঠিন।", "The technician's layout is a bus topology, with every computer on one main cable. Its big risk is that if the main cable is cut or fails anywhere, the signal can't travel, so the whole network of 30 computers stops. Finding where the fault is can also be hard."),
            pts: [b("বাস টপোলজি শনাক্ত", "Identifies bus topology"), b("মূল তার কাটার প্রভাব", "Effect of a main cable fault"), b("ত্রুটি খোঁজা কঠিন", "Hard to find faults")]},
          {lv: "h", m: 4, q: b("দুটি প্রস্তাবের মধ্যে কোনটি স্কুলের জন্য বেশি উপযোগী? যুক্তি দাও।", "Which of the two proposals suits the school better? Give your reasons."),
            ans: [b("আইসিটি শিক্ষকের প্রস্তাব, অর্থাৎ স্টার টপোলজি, স্কুলের জন্য বেশি উপযোগী। এতে প্রতিটা কম্পিউটার আলাদা তারে মাঝের সুইচে যুক্ত থাকে, তাই একটা তার কাটলে শুধু সেই কম্পিউটার বিচ্ছিন্ন হয়, বাকি ২৯টা ঠিকই চলে। কোন তারে সমস্যা, তা সহজে বোঝা যায়, নতুন কম্পিউটার যোগ করাও সহজ। প্রিন্টারও সুইচে যুক্ত করলে সবাই ছাপতে পারবে, আর রাউটারের মাধ্যমে সবাই ইন্টারনেট পাবে।", "The ICT teacher's proposal, a star topology, suits the school better. Each computer has its own cable to the central switch, so one cut cable isolates only that computer and the other 29 keep working. Faulty cables are easy to find and new computers are easy to add. With the printer on the switch everyone can print, and the router gives everyone internet."),
              b("বাসে খরচ একটু কম হলেও স্কুলে প্রতিদিন অনেক শিক্ষার্থী কম্পিউটার ব্যবহার করে, তাই তার নড়ে বা কেটে যাওয়ার সম্ভাবনা বেশি; একটা ত্রুটিতে পুরো ক্লাস বন্ধ হয়ে যাওয়ার ক্ষতি খরচের সাশ্রয়ের চেয়ে বড়। তবে স্টারে মাঝের সুইচ নষ্ট হলে সব বন্ধ হয়, তাই ভালো মানের সুইচ কেনা আর একটা বাড়তি সুইচ রাখা ভালো।", "Bus is slightly cheaper, but in a school many students use the computers daily, so cables are more likely to be knocked or cut; one fault stopping the whole class costs more than the saving. Still, in a star a failed switch stops everything, so it's wise to buy a good switch and keep a spare.")],
            pts: [b("স্টার টপোলজি বাছাই", "Chooses star"), b("একটা তারে ত্রুটির সীমিত প্রভাব", "One fault has limited effect"), b("প্রিন্টার ও রাউটারের ব্যবহার", "Uses printer and router"), b("সুইচের ঝুঁকি ও সমাধান", "Switch risk and remedy")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
