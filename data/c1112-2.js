/* Class 11-12 (HSC), Chapter 2: Communication systems and networking.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["1112-2"] = {
    cls: "1112", n: 2, mins: 140,
    title: b("কমিউনিকেশন সিস্টেমস ও নেটওয়ার্কিং", "Communication systems and networking"),
    blurb: b("ডেটা কীভাবে এক জায়গা থেকে আরেক জায়গায় যায়: ব্যান্ডউইথ, ট্রান্সমিশন মোড, তার আর তারবিহীন মাধ্যম, মোবাইলের প্রজন্ম, নেটওয়ার্কের ধরন, টপোলজি আর ক্লাউড। সাথে তার কেটে দেখার ল্যাব।", "How data gets from one place to another: bandwidth, transmission modes, wired and wireless media, mobile generations, network types, topologies and the cloud. Plus a lab where you cut cables and watch what breaks."),
    outcomes: [
      b("কমিউনিকেশন সিস্টেমের উপাদান ও ব্যান্ডউইথ ব্যাখ্যা করতে পারবে", "Explain the parts of a communication system and bandwidth"),
      b("ডেটা ট্রান্সমিশন পদ্ধতি ও মোড চিনতে পারবে", "Identify data transmission methods and modes"),
      b("তার ও তারবিহীন মাধ্যমের তুলনা করতে পারবে", "Compare wired and wireless media"),
      b("মোবাইল যোগাযোগের প্রজন্মগুলোর বৈশিষ্ট্য বলতে পারবে", "Describe the generations of mobile communication"),
      b("নেটওয়ার্কের ধরন, টপোলজি ও যন্ত্রপাতি ব্যাখ্যা করতে পারবে", "Explain network types, topologies and devices"),
      b("ক্লাউড কম্পিউটিংয়ের সেবা ও সুবিধা-অসুবিধা বলতে পারবে", "Describe cloud computing services, benefits and drawbacks")
    ],
    summary: [
      b("যোগাযোগের পথ: উৎস → প্রেরক → মাধ্যম → গ্রাহক → গন্তব্য।", "The path of communication: source → transmitter → medium → receiver → destination."),
      b("ব্যান্ডউইথ মাপা হয় bps-এ। ব্রডব্যান্ড মানে অন্তত ১ Mbps।", "Bandwidth is measured in bps. Broadband means at least 1 Mbps."),
      b("সিমপ্লেক্স একমুখী, হাফ-ডুপ্লেক্স পালা করে দুইমুখী, ফুল-ডুপ্লেক্স একসাথে দুইমুখী।", "Simplex is one way, half-duplex is two ways in turns, full-duplex is two ways at once."),
      b("ফাইবার অপটিক আলো দিয়ে ডেটা পাঠায়: সবচেয়ে দ্রুত, বিদ্যুৎ-চৌম্বকীয় বাধায় প্রভাবিত হয় না।", "Fibre optic sends data as light: the fastest, and unaffected by electromagnetic interference."),
      b("PAN < LAN < MAN < WAN: আকার আর দূরত্ব অনুযায়ী নেটওয়ার্ক।", "PAN < LAN < MAN < WAN: networks by size and distance."),
      b("স্টারে হাব নষ্ট হলে সব অচল; মেশ সবচেয়ে নির্ভরযোগ্য কিন্তু খরচ বেশি।", "In a star, a failed hub stops everything; mesh is the most reliable but costs most."),
      b("ক্লাউডের তিন সেবা: IaaS (যন্ত্র), PaaS (প্ল্যাটফর্ম), SaaS (তৈরি সফটওয়্যার)।", "The cloud's three services: IaaS (machines), PaaS (platform), SaaS (ready-made software).")
    ],
    teacher: {
      flow: [
        {m: 10, t: b("প্রথম প্রশ্ন: বিদেশে ভিডিও কলের পথ।", "First question: the path of a video call abroad.")},
        {m: 20, t: b("যোগাযোগের উপাদান, ব্যান্ডউইথ, ট্রান্সমিশন পদ্ধতি আর মোড; মোড বাছাই খেলা।", "Parts of communication, bandwidth, transmission methods and modes; the modes sorting game.")},
        {m: 25, t: b("তার ও তারবিহীন মাধ্যম। সম্ভব হলে ক্লাসে একটা টুইস্টেড পেয়ার ক্যাবল খুলে দেখান।", "Wired and wireless media. If you can, open up a twisted pair cable in class.")},
        {m: 10, t: b("মোবাইলের প্রজন্ম। শিক্ষার্থীদের ফোনে কোন প্রজন্ম দেখাচ্ছে, জিজ্ঞেস করুন।", "Mobile generations. Ask which generation students' phones show.")},
        {m: 30, t: b("নেটওয়ার্কের ধরন, যন্ত্রপাতি, তারপর টপোলজি ল্যাব প্রজেক্টরে আর জোড়ায়।", "Network types and devices, then the topology lab on the projector and in pairs.")},
        {m: 10, t: b("ক্লাউড কম্পিউটিং।", "Cloud computing.")},
        {m: 35, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("কলেজের কম্পিউটার ল্যাবের নেটওয়ার্ক কোন টপোলজিতে? সুইচটা নষ্ট হলে কী হবে?", "Which topology does the college computer lab use? What happens if its switch fails?"),
        b("বাংলাদেশ সমুদ্রের নিচের সাবমেরিন ক্যাবলে কেন যুক্ত? একটা ক্যাবল কাটা পড়লে কী হয়?", "Why is Bangladesh connected to undersea cables? What happens when one is cut?"),
        b("তোমার ছবি গুগল ড্রাইভে রাখলে সেটা আসলে কোথায় থাকে?", "When you keep your photos on Google Drive, where are they really?")
      ],
      homework: b("তোমার বাসা বা কলেজের ইন্টারনেট সংযোগ কীভাবে আসে, একটা ছবি এঁকে দেখাও: কোন মাধ্যম, কোন যন্ত্র, কোন নেটওয়ার্ক। তারপর সৃজনশীল প্রশ্নটি।", "Draw how the internet reaches your home or college: which media, which devices, which networks. Then do the creative question.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ভিডিও কলটা কোন পথে যায়?", "Which way does the video call go?"),
        p: b("নাদিয়ার পরিবার ঢাকা থেকে সৌদি আরবে মামার সাথে ভিডিও কলে কথা বলছে। ছবি আর কণ্ঠ এক সেকেন্ডের কম সময়ে পৌঁছে যাচ্ছে।", "Nadia's family in Dhaka is on a video call with her uncle in Saudi Arabia. Picture and voice arrive in under a second."),
        q: b("কল-এর ডেটা আসলে কোন পথে যাচ্ছে?", "Which path does the call's data actually take?"),
        opts: [
          {t: b("ফোন থেকে সরাসরি স্যাটেলাইটে, সেখান থেকে মামার ফোনে", "From the phone straight to a satellite, then to the uncle's phone"), s: 0,
            res: b("সাধারণ মোবাইল ফোন সরাসরি স্যাটেলাইটের সাথে কথা বলে না। আর আন্তর্জাতিক ইন্টারনেটের বেশির ভাগ চলে সমুদ্রের নিচের ক্যাবলে।", "An ordinary phone doesn't talk to satellites directly. And most international internet traffic runs through undersea cables.")},
          {t: b("পুরো পথটাই রেডিও তরঙ্গে, টাওয়ার থেকে টাওয়ারে", "All the way by radio waves, tower to tower"), s: 1,
            res: b("ফোন থেকে কাছের টাওয়ার বা রাউটার পর্যন্ত তারবিহীন, ঠিক। কিন্তু দেশ পেরিয়ে সাগর পার হতে তার লাগে।", "Phone to the nearest tower or router is wireless, true. But crossing countries and seas needs cables.")},
          {t: b("ফোন থেকে তারবিহীনভাবে টাওয়ারে, তারপর ফাইবার অপটিক আর সাবমেরিন ক্যাবল হয়ে অন্য দেশের নেটওয়ার্কে", "Wirelessly to a tower, then through fibre optic and undersea cables into the other country's network"), s: 2,
            res: b("ঠিক। একটা কলেই তারবিহীন আর তারযুক্ত দুই রকম মাধ্যম, অনেক নেটওয়ার্ক আর যন্ত্র কাজ করে। বাংলাদেশ SEA-ME-WE 4 ও 5-এর মতো সাবমেরিন ক্যাবলে বিশ্বের সাথে যুক্ত। আজ এই পথের প্রতিটি অংশ চিনবে।", "Right. One call uses both wireless and wired media and many networks and devices. Bangladesh links to the world through undersea cables like SEA-ME-WE 4 and 5. Today you'll get to know each part of this path.")}
        ]},

      {id: "system", type: "lesson", tag: b("যোগাযোগ ব্যবস্থা", "Communication system"),
        h: b("উৎস থেকে গন্তব্য", "From source to destination"),
        terms: [
          [b("উৎস", "Source"), b("যেখানে তথ্য তৈরি হয়: কথা বলা মানুষ, ক্যামেরা, কম্পিউটার", "Where the information starts: a person speaking, a camera, a computer")],
          [b("প্রেরক", "Transmitter"), b("তথ্যকে মাধ্যমে পাঠানোর উপযোগী সংকেতে রূপ দেয় (এনকোড, মডুলেশন)", "Turns information into a signal that suits the medium (encoding, modulation)")],
          [b("মাধ্যম", "Medium"), b("সংকেত যে পথে চলে: তার, ফাইবার, বাতাসের রেডিও তরঙ্গ", "The path the signal travels: cable, fibre, radio waves through the air")],
          [b("গ্রাহক", "Receiver"), b("সংকেত ধরে আবার তথ্যে রূপ দেয় (ডিকোড, ডিমডুলেশন)", "Picks up the signal and turns it back into information (decoding, demodulation)")],
          [b("গন্তব্য", "Destination"), b("যার জন্য তথ্য পাঠানো হয়েছে", "Whoever the information was meant for")]
        ],
        mock: {type: "table", cols: [b("ব্যান্ডউইথ", "Bandwidth"), b("গতি", "Speed"), b("উদাহরণ", "Example")], rows: [
          [b("ন্যারো ব্যান্ড", "Narrowband"), "45 – 300 bps", b("টেলিগ্রাফ", "Telegraph")],
          [b("ভয়েস ব্যান্ড", "Voiceband"), b("৯৬০০ bps পর্যন্ত", "Up to 9600 bps"), b("ল্যান্ডফোন", "Landline telephone")],
          [b("ব্রডব্যান্ড", "Broadband"), b("অন্তত ১ Mbps", "At least 1 Mbps"), b("ফাইবার ইন্টারনেট, 4G", "Fibre internet, 4G")]
        ]},
        box: {t: b("ব্যান্ডউইথ মানে প্রতি সেকেন্ডে কত বিট পাঠানো যায় (bps)। 1 Mbps = 10 লাখ বিট প্রতি সেকেন্ডে।", "Bandwidth is how many bits can be sent per second (bps). 1 Mbps = one million bits per second.")}},

      {id: "modes", type: "lesson", tag: b("ট্রান্সমিশন", "Transmission"),
        h: b("কীভাবে আর কোন দিকে পাঠানো", "How and in which direction"),
        mock: {type: "table", cols: [b("পদ্ধতি", "Method"), b("কীভাবে", "How it works"), b("উদাহরণ", "Example")], rows: [
          [b("অ্যাসিনক্রোনাস", "Asynchronous"), b("এক অক্ষর করে, শুরু ও শেষ বিট দিয়ে; মাঝে বিরতি থাকতে পারে", "One character at a time with start and stop bits; gaps allowed"), b("কিবোর্ড থেকে কম্পিউটার", "Keyboard to computer")],
          [b("সিনক্রোনাস", "Synchronous"), b("অনেক অক্ষরের ব্লক একসাথে, একই ঘড়ির তালে", "Blocks of many characters at once, timed by a shared clock"), b("কম্পিউটার থেকে কম্পিউটার", "Computer to computer")],
          [b("আইসোক্রোনাস", "Isochronous"), b("নির্দিষ্ট সময় পরপর নিরবচ্ছিন্নভাবে, দেরি চলবে না", "Steadily at fixed intervals; delays aren't allowed"), b("লাইভ ভিডিও, ভিডিও কল", "Live video, video calls")]
        ]},
        terms: [
          [b("সিমপ্লেক্স", "Simplex"), b("শুধু একদিকে", "One way only")],
          [b("হাফ-ডুপ্লেক্স", "Half-duplex"), b("দুইদিকে, তবে পালা করে", "Both ways, but taking turns")],
          [b("ফুল-ডুপ্লেক্স", "Full-duplex"), b("দুইদিকে একসাথে", "Both ways at the same time")],
          [b("ইউনিকাস্ট", "Unicast"), b("একজন থেকে একজনে", "From one to one")],
          [b("ব্রডকাস্ট", "Broadcast"), b("একজন থেকে সবার কাছে", "From one to everyone")],
          [b("মাল্টিকাস্ট", "Multicast"), b("একজন থেকে নির্দিষ্ট একটা দলের কাছে", "From one to a chosen group")]
        ]},

      {id: "modeSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন মোড?", "Which mode?"),
        buckets: [b("সিমপ্লেক্স", "Simplex"), b("হাফ-ডুপ্লেক্স", "Half-duplex"), b("ফুল-ডুপ্লেক্স", "Full-duplex")],
        items: [
          {t: b("এফএম রেডিও সম্প্রচার", "An FM radio broadcast"), b: 0},
          {t: b("কম্পিউটার থেকে প্রিন্টারে প্রিন্টের ডেটা (পুরোনো প্রিন্টার)", "Print data from a computer to an old printer"), b: 0},
          {t: b("ওয়াকি-টকি: বোতাম চেপে কথা, ছেড়ে শোনা", "Walkie-talkie: press to talk, release to listen"), b: 1},
          {t: b("পুলিশের রেডিও সেট", "A police radio set"), b: 1},
          {t: b("মোবাইল ফোনে কথা বলা", "Talking on a mobile phone"), b: 2},
          {t: b("ভিডিও কল", "A video call"), b: 2}
        ]},

      {id: "wired", type: "lesson", tag: b("তারযুক্ত মাধ্যম", "Wired media"),
        h: b("তিন রকম তার", "Three kinds of cable"),
        mock: {type: "table", cols: ["", b("টুইস্টেড পেয়ার", "Twisted pair"), b("কো-এক্সিয়াল", "Coaxial"), b("ফাইবার অপটিক", "Fibre optic")], rows: [
          [b("কী দিয়ে", "Carries"), b("বিদ্যুৎ সংকেত, জোড়ায় পাকানো তামার তার", "Electrical signal; pairs of twisted copper wire"), b("বিদ্যুৎ সংকেত, মাঝে তামা, চারপাশে জালের আবরণ", "Electrical signal; copper core with a mesh shield"), b("আলো, কাচ বা প্লাস্টিকের সরু কোর", "Light; a thin glass or plastic core")],
          [b("গতি", "Speed"), b("কম থেকে মাঝারি", "Low to medium"), b("মাঝারি", "Medium"), b("সবচেয়ে বেশি", "Highest")],
          [b("বাধা", "Interference"), b("বেশি", "High"), b("কম", "Lower"), b("প্রায় নেই", "Almost none")],
          [b("খরচ", "Cost"), b("সবচেয়ে কম", "Lowest"), b("মাঝারি", "Medium"), b("বেশি", "Highest")],
          [b("ব্যবহার", "Used for"), b("LAN, টেলিফোন", "LAN, telephone"), b("ডিশ লাইনের টিভি", "Cable TV"), b("ইন্টারনেটের মূল পথ, সাবমেরিন ক্যাবল", "Internet backbones, undersea cables")]
        ]},
        p2: b("ফাইবারের তিন স্তর: কোর (আলো চলে), ক্ল্যাডিং (আলোকে প্রতিফলিত করে কোরের ভেতরে রাখে) আর জ্যাকেট (বাইরের সুরক্ষা)। আলো বারবার পূর্ণ অভ্যন্তরীণ প্রতিফলনে এগোয়।", "Fibre has three layers: the core (where light travels), the cladding (reflects light back into the core) and the jacket (outer protection). Light moves along by total internal reflection."),
        box: {t: b("তারগুলো জোড়ায় পাকানো থাকে কেন? পাকালে বাইরের বিদ্যুৎ-চৌম্বকীয় বাধা দুই তারে সমানভাবে পড়ে আর অনেকটা কাটাকাটি হয়ে যায়।", "Why are the wires twisted in pairs? Twisting makes outside interference hit both wires equally, so much of it cancels out.")}},

      {id: "fiberChoice", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("দুই ভবন জোড়া লাগাও", "Connect two buildings"),
        p: b("একটা হাসপাতালের দুটি ভবন ২ কিলোমিটার দূরে। মাঝ দিয়ে উচ্চ ভোল্টের বিদ্যুতের লাইন গেছে। এক্স-রে আর এমআরআই-এর বড় ফাইল দ্রুত পাঠাতে হয়।", "A hospital's two buildings are 2 km apart, with high-voltage power lines between them. Large X-ray and MRI files must move quickly."),
        q: b("কোন মাধ্যম সবচেয়ে উপযুক্ত?", "Which medium fits best?"),
        opts: [
          {t: b("টুইস্টেড পেয়ার ক্যাবল", "Twisted pair cable"), s: 0, res: b("সস্তা, কিন্তু ১০০ মিটারের বেশি দূরত্বে সংকেত দুর্বল হয়, আর বিদ্যুতের লাইনের বাধায় ডেটা নষ্ট হবে।", "Cheap, but the signal weakens beyond about 100 metres, and the power lines would corrupt the data.")},
          {t: b("ব্লুটুথ", "Bluetooth"), s: 0, res: b("ব্লুটুথের সীমা মাত্র কয়েক মিটার থেকে বড়জোর কয়েকশ মিটার।", "Bluetooth only reaches a few metres, a few hundred at best.")},
          {t: b("ফাইবার অপটিক ক্যাবল", "Fibre optic cable"), s: 2, res: b("ঠিক। আলো দিয়ে ডেটা যায়, তাই বিদ্যুতের লাইনের বাধা লাগে না; দূরত্বেও সংকেত ভালো থাকে, আর গতি সবচেয়ে বেশি। খরচ বেশি হলেও এখানে সেটাই সঠিক বিনিয়োগ।", "Right. Data travels as light, so power lines don't interfere; the signal stays strong over distance and it's the fastest. It costs more, but it's the right investment here.")}
        ]},

      {id: "wireless", type: "lesson", tag: b("তারবিহীন মাধ্যম", "Wireless media"),
        h: b("বাতাসে ভেসে আসা ডেটা", "Data through the air"),
        mock: {type: "table", cols: [b("প্রযুক্তি", "Technology"), b("দূরত্ব", "Range"), b("উদাহরণ", "Example")], rows: [
          [b("ইনফ্রারেড", "Infrared"), b("কয়েক মিটার, সামনাসামনি", "A few metres, line of sight"), b("টিভির রিমোট", "TV remote")],
          [b("ব্লুটুথ", "Bluetooth"), b("সাধারণত ১০ মিটারের মতো", "Usually about 10 metres"), b("তারবিহীন হেডফোন, ফাইল আদান-প্রদান", "Wireless earphones, file sharing")],
          [b("ওয়াই-ফাই", "Wi-Fi"), b("ঘরের ভেতরে কয়েক দশক মিটার", "A few tens of metres indoors"), b("বাসা আর কলেজের ইন্টারনেট", "Home and college internet")],
          [b("ওয়াইম্যাক্স", "WiMAX"), b("কয়েক কিলোমিটার থেকে প্রায় ৫০ কিলোমিটার", "Several km up to about 50 km"), b("পুরো শহরে তারবিহীন ইন্টারনেট", "Wireless internet for a whole city")],
          [b("মাইক্রোওয়েভ", "Microwave"), b("দৃষ্টিসীমা পর্যন্ত, টাওয়ার থেকে টাওয়ারে", "Line of sight, tower to tower"), b("মোবাইল অপারেটরের টাওয়ারের সংযোগ", "Links between mobile operators' towers")],
          [b("স্যাটেলাইট", "Satellite"), b("হাজার হাজার কিলোমিটার", "Thousands of kilometres"), b("টিভি সম্প্রচার, জিপিএস, দুর্গম এলাকার যোগাযোগ", "TV broadcasting, GPS, remote areas")]
        ]},
        box: {t: b("বাংলাদেশের প্রথম যোগাযোগ উপগ্রহ মহাকাশে পাঠানো হয় ২০১৮ সালে। এটি টিভি সম্প্রচার আর দুর্গম এলাকায় ইন্টারনেট পৌঁছাতে ব্যবহৃত হয়।", "Bangladesh launched its first communications satellite in 2018. It is used for TV broadcasting and to bring internet to remote areas.")}},

      {id: "netMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("ডেটা পাঠানোর ধরন আর মাধ্যম: জোড়া মেলাও", "Transmission modes and media: match the pairs"),
        how: b("প্রতিটা শব্দের সাথে ঠিক উদাহরণ বা বর্ণনা মেলাও।", "Match each term to the right example or description."),
        pairs: [
          [b("সিমপ্লেক্স", "Simplex"), b("রেডিও সম্প্রচার: শুধু এক দিকে", "Radio broadcast: one way only")],
          [b("হাফ-ডুপ্লেক্স", "Half-duplex"), b("ওয়াকিটকি: পালা করে দুই দিকে", "Walkie-talkie: both ways, taking turns")],
          [b("ফুল-ডুপ্লেক্স", "Full-duplex"), b("মোবাইল ফোনে কথা: একসাথে দুই দিকে", "A phone call: both ways at once")],
          [b("অপটিক্যাল ফাইবার", "Optical fibre"), b("আলোর সংকেতে সবচেয়ে দ্রুত তার", "The fastest cable, using light")],
          [b("কো-এক্সিয়াল ক্যাবল", "Coaxial cable"), b("ডিশ লাইনের টিভি সংযোগ", "Cable TV connection")],
          [b("ব্লুটুথ", "Bluetooth"), b("কাছাকাছি দুই যন্ত্রে তারবিহীন সংযোগ", "Short-range wireless between two devices")]
        ]},

      {id: "gens", type: "lesson", tag: b("মোবাইল", "Mobile"),
        h: b("মোবাইল যোগাযোগের প্রজন্ম", "Generations of mobile communication"),
        mock: {type: "table", cols: [b("প্রজন্ম", "Generation"), b("কী নতুন এল", "What it added"), b("প্রযুক্তি", "Technology")], rows: [
          ["1G", b("শুধু কথা, অ্যানালগ সংকেতে", "Voice only, as an analogue signal"), "AMPS"],
          ["2G", b("ডিজিটাল কথা, এসএমএস, ধীর ইন্টারনেট", "Digital voice, SMS, slow internet"), "GSM, CDMA"],
          ["3G", b("ভিডিও কল, মোবাইলে চলনসই ইন্টারনেট", "Video calls, usable mobile internet"), "UMTS, WCDMA"],
          ["4G", b("দ্রুত ইন্টারনেট, এইচডি ভিডিও", "Fast internet, HD video"), "LTE"],
          ["5G", b("অনেক বেশি গতি, প্রায় শূন্য দেরি, লাখো যন্ত্রের সংযোগ (IoT)", "Much higher speed, very low delay, millions of connected devices (IoT)"), "5G NR"]
        ]},
        p2: b("প্রতিটি প্রজন্মে গতি বেড়েছে, আর দেরি (ল্যাটেন্সি) কমেছে। 5G-র কম দেরির কারণে দূর থেকে যন্ত্র চালানো বা চালকবিহীন গাড়ির মতো কাজ সম্ভব হচ্ছে।", "Each generation brought more speed and less delay (latency). 5G's low delay makes things like remote control of machines and driverless cars possible.")},

      {id: "networks", type: "lesson", tag: b("নেটওয়ার্ক", "Networks"),
        h: b("নেটওয়ার্কের ধরন আর যন্ত্র", "Network types and devices"),
        mock: {type: "table", cols: [b("ধরন", "Type"), b("বিস্তার", "Spread"), b("উদাহরণ", "Example")], rows: [
          ["PAN", b("একজন মানুষের চারপাশে, কয়েক মিটার", "Around one person, a few metres"), b("ফোন আর স্মার্টওয়াচ", "A phone and a smartwatch")],
          ["LAN", b("একটা ভবন বা ক্যাম্পাস", "One building or campus"), b("কলেজের কম্পিউটার ল্যাব", "The college computer lab")],
          ["MAN", b("একটা শহর", "A city"), b("শহরজুড়ে কেবল টিভি বা ব্যাংকের শাখাগুলো", "City-wide cable TV, a bank's branches in a city")],
          ["WAN", b("দেশ বা পুরো পৃথিবী", "A country or the whole world"), b("ইন্টারনেট", "The internet")]
        ]},
        terms: [
          [b("NIC", "NIC"), b("কম্পিউটারকে নেটওয়ার্কে যুক্ত করার কার্ড; প্রতিটির আলাদা MAC ঠিকানা", "The card that joins a computer to a network; each has its own MAC address")],
          [b("হাব", "Hub"), b("যা পায়, সব পোর্টে পাঠিয়ে দেয়", "Sends whatever it receives out of every port")],
          [b("সুইচ", "Switch"), b("শুধু যার জন্য ডেটা, তার পোর্টেই পাঠায়", "Sends data only to the port it's meant for")],
          [b("রাউটার", "Router"), b("ভিন্ন নেটওয়ার্কের মধ্যে সবচেয়ে ভালো পথ বেছে ডেটা পাঠায়, যেমন বাসার LAN থেকে ইন্টারনেটে", "Picks the best path between different networks, such as from a home LAN to the internet")],
          [b("মডেম", "Modem"), b("ডিজিটাল আর অ্যানালগ সংকেতের মধ্যে রূপান্তর (মডুলেশন-ডিমডুলেশন)", "Converts between digital and analogue signals (modulation and demodulation)")],
          [b("রিপিটার", "Repeater"), b("দুর্বল সংকেতকে আবার শক্তিশালী করে দূরে পাঠায়", "Boosts a weak signal so it can travel further")],
          [b("গেটওয়ে", "Gateway"), b("ভিন্ন নিয়মে (প্রটোকলে) চলা নেটওয়ার্কের মধ্যে অনুবাদক", "Translates between networks that use different rules (protocols)")]
        ]},

      {id: "topoLab", type: "lab", lab: "topology", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("তার কেটে দেখো", "Cut a cable and see"),
        tnote: b("প্রতিটি টপোলজিতে তার কাটার আগে ক্লাসকে অনুমান করতে বলুন: কতগুলো কম্পিউটার বিচ্ছিন্ন হবে? মেশে কয়টা তার কাটলে প্রথম কম্পিউটারটা আলাদা হয়?", "Before each cut, ask the class to predict how many computers will be cut off. In the mesh, how many cuts does it take before the first computer is isolated?")},

      {id: "deviceChoice", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("ল্যাবের নেটওয়ার্ক ধীর", "The lab network is slow"),
        p: b("কলেজের ৪০টি কম্পিউটারের ল্যাবে পুরোনো একটা যন্ত্র দিয়ে সব যুক্ত। কেউ একটা বড় ফাইল পাঠালেই সবার নেটওয়ার্ক ধীর হয়ে যায়, কারণ যন্ত্রটা প্রতিটি ডেটা সব কম্পিউটারে পাঠায়।", "The college lab joins 40 computers through an old device. Whenever someone sends a big file, everyone's network slows down, because the device sends every piece of data to every computer."),
        q: b("পুরোনো যন্ত্রটা কী, আর কী দিয়ে বদলাবে?", "What is the old device, and what should replace it?"),
        opts: [
          {t: b("এটা রাউটার; বদলে মডেম বসাতে হবে", "It's a router; replace it with a modem"), s: 0, res: b("রাউটার সব কম্পিউটারে ডেটা ছড়ায় না, আর মডেম LAN-এর কম্পিউটার জোড়ার যন্ত্রই নয়।", "A router doesn't spray data to every computer, and a modem isn't for joining LAN computers at all.")},
          {t: b("এটা সুইচ; বদলে হাব বসাতে হবে", "It's a switch; replace it with a hub"), s: 0, res: b("উল্টো হয়ে গেল। সব পোর্টে পাঠায় হাব, আর বেছে পাঠায় সুইচ।", "That's backwards. A hub sends to every port; a switch chooses.")},
          {t: b("এটা হাব; বদলে সুইচ বসালে ডেটা শুধু প্রাপকের কাছেই যাবে", "It's a hub; a switch would send data only to the right computer"), s: 2, res: b("ঠিক। সুইচ প্রতিটি কম্পিউটারের MAC ঠিকানা মনে রাখে, তাই একজনের বড় ফাইল বাকিদের পথ আটকায় না।", "Right. A switch remembers each computer's MAC address, so one person's big file doesn't block everyone else.")}
        ]},

      {id: "cloud", type: "lesson", tag: b("ক্লাউড", "Cloud"),
        h: b("ক্লাউড কম্পিউটিং", "Cloud computing"),
        p: b("নিজের কম্পিউটারে না রেখে ইন্টারনেটের মাধ্যমে অন্য প্রতিষ্ঠানের বড় বড় সার্ভারে ডেটা রাখা, সফটওয়্যার চালানো বা হিসাব করানোকে ক্লাউড কম্পিউটিং বলে। যতটুকু ব্যবহার, ততটুকু খরচ।", "Cloud computing means storing data, running software or doing calculations on another company's large servers over the internet instead of on your own computer. You pay for what you use."),
        terms: [
          ["IaaS", b("ভাড়ায় যন্ত্র: সার্ভার, স্টোরেজ, নেটওয়ার্ক। উদাহরণ: Amazon EC2", "Machines for rent: servers, storage, networking. Example: Amazon EC2")],
          ["PaaS", b("সফটওয়্যার বানানো আর চালানোর প্ল্যাটফর্ম। উদাহরণ: Google App Engine", "A platform to build and run software. Example: Google App Engine")],
          ["SaaS", b("তৈরি সফটওয়্যার, ব্রাউজারেই চলে। উদাহরণ: Gmail, Google Docs", "Ready-made software that runs in the browser. Examples: Gmail, Google Docs")]
        ],
        box: {t: [b("সুবিধা: যন্ত্র কেনার খরচ নেই, যেকোনো জায়গা থেকে ব্যবহার, দরকারমতো বাড়ানো-কমানো যায়।", "Benefits: no hardware to buy, use from anywhere, scale up or down as needed."), b("অসুবিধা: ইন্টারনেট ছাড়া চলে না, আর নিজের ডেটা অন্যের সার্ভারে থাকে, তাই গোপনীয়তার ঝুঁকি থাকে।", "Drawbacks: it needs the internet, and your data sits on someone else's servers, which is a privacy risk.")]}},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("ব্রডব্যান্ডের ন্যূনতম গতি কত?", "What is broadband's minimum speed?"),
            o: ["300 bps", "9600 bps", "1 Mbps", "1 Gbps"], a: 2, why: b("অন্তত ১ মেগাবিট প্রতি সেকেন্ডে।", "At least one megabit per second.")},
          {q: b("ওয়াকি-টকি কোন মোডে কাজ করে?", "Which mode does a walkie-talkie use?"),
            o: [b("সিমপ্লেক্স", "Simplex"), b("হাফ-ডুপ্লেক্স", "Half-duplex"), b("ফুল-ডুপ্লেক্স", "Full-duplex"), b("মাল্টিকাস্ট", "Multicast")], a: 1, why: b("দুইদিকে, তবে পালা করে।", "Both ways, in turns.")},
          {q: b("লাইভ ভিডিও সম্প্রচারে কোন ট্রান্সমিশন পদ্ধতি?", "Which transmission method suits live video?"),
            o: [b("অ্যাসিনক্রোনাস", "Asynchronous"), b("সিনক্রোনাস", "Synchronous"), b("আইসোক্রোনাস", "Isochronous"), b("সিমপ্লেক্স", "Simplex")], a: 2, why: b("নির্দিষ্ট সময় পরপর, দেরি ছাড়া।", "Steady, at fixed intervals.")},
          {q: b("বিদ্যুৎ-চৌম্বকীয় বাধা সবচেয়ে কম কোনটিতে?", "Which has the least electromagnetic interference?"),
            o: [b("টুইস্টেড পেয়ার", "Twisted pair"), b("কো-এক্সিয়াল", "Coaxial"), b("ফাইবার অপটিক", "Fibre optic"), b("টেলিফোন লাইন", "Telephone line")], a: 2, why: b("আলো বিদ্যুৎ-চৌম্বকীয় বাধায় প্রভাবিত হয় না।", "Light isn't affected by electromagnetic interference.")},
          {q: b("ফাইবারে আলোকে কোরের ভেতরে রাখে কোনটি?", "What keeps light inside a fibre's core?"),
            o: [b("জ্যাকেট", "Jacket"), b("ক্ল্যাডিং", "Cladding"), b("তামার আবরণ", "Copper shield"), b("NIC", "NIC")], a: 1, why: b("ক্ল্যাডিং আলো প্রতিফলিত করে।", "The cladding reflects the light.")},
          {q: b("একটা শহরজুড়ে বিস্তৃত নেটওয়ার্ক কোনটি?", "Which network spans a city?"),
            o: ["PAN", "LAN", "MAN", "WAN"], a: 2, why: b("M মানে Metropolitan।", "M stands for Metropolitan.")},
          {q: b("কোন টপোলজিতে একটি কেন্দ্রীয় যন্ত্র নষ্ট হলে পুরো নেটওয়ার্ক অচল হয়?", "In which topology does one central device failing stop the whole network?"),
            o: [b("মেশ", "Mesh"), b("স্টার", "Star"), b("রিং", "Ring"), b("বাস", "Bus")], a: 1, why: b("সব যোগাযোগ হাব বা সুইচ হয়ে যায়।", "All traffic goes through the hub or switch.")},
          {q: b("ভিন্ন প্রটোকলের দুটি নেটওয়ার্ক জোড়া লাগায় কোনটি?", "What joins two networks that use different protocols?"),
            o: [b("রিপিটার", "Repeater"), b("হাব", "Hub"), b("গেটওয়ে", "Gateway"), b("NIC", "NIC")], a: 2, why: b("গেটওয়ে প্রটোকল অনুবাদ করে।", "A gateway translates protocols.")},
          {q: b("Google Docs কোন ধরনের ক্লাউড সেবা?", "What kind of cloud service is Google Docs?"),
            o: ["IaaS", "PaaS", "SaaS", "NaaS"], a: 2, why: b("তৈরি সফটওয়্যার, ব্রাউজারে চলে।", "Ready-made software in the browser.")},
          {q: b("মেশ টপোলজিতে—", "In a mesh topology:"),
            st: [b("প্রতিটি কম্পিউটার সবার সাথে সরাসরি যুক্ত", "every computer links directly to every other"), b("একটা তার কাটলে পুরো নেটওয়ার্ক অচল হয়", "cutting one cable stops the whole network"), b("তারের খরচ সবচেয়ে বেশি", "cable cost is highest")],
            o: I2, a: 1, why: b("একটা তার কাটলে ডেটা অন্য পথে যায়।", "When one cable is cut, data takes another path.")}
        ],
        tnote: b("টপোলজির প্রশ্নগুলো ল্যাবে আবার চালিয়ে মিলিয়ে নেওয়া যায়।", "The topology questions can be checked again in the lab.")},

      {id: "cq", type: "cq", h: b("নতুন কলেজের নেটওয়ার্ক", "A new college's network"),
        stem: [b("একটা নতুন কলেজের প্রশাসনিক ভবনে ৩০টি কম্পিউটার একটি কেন্দ্রীয় সুইচে যুক্ত করা হবে। ৩ কিলোমিটার দূরের হোস্টেল ভবনকেও একই নেটওয়ার্কে আনতে হবে, আর অধ্যক্ষ চান হোস্টেলের পথে যেন কোনো কারণে নেটওয়ার্ক বন্ধ না হয়।", "A new college will connect 30 computers in its admin building to one central switch. The hostel building 3 km away must join the same network, and the principal wants the hostel link never to go down for any reason.")],
        parts: [
          {lv: "k", m: 1, q: b("ব্যান্ডউইথ কী?", "What is bandwidth?"),
            ans: b("প্রতি সেকেন্ডে কোনো মাধ্যম দিয়ে যতগুলো বিট পাঠানো যায়, তাকে ব্যান্ডউইথ বলে। একক bps।", "Bandwidth is the number of bits a medium can carry per second. Its unit is bps.")},
          {lv: "u", m: 2, q: b("\"মোবাইলে কথা বলা ফুল-ডুপ্লেক্স পদ্ধতি\" ব্যাখ্যা করো।", "Explain \"a mobile phone call is full-duplex\"."),
            ans: b("ফুল-ডুপ্লেক্সে দুই দিকে একসাথে ডেটা যায়। মোবাইলে কথা বলার সময় দুজনই একই সময়ে বলতে ও শুনতে পারে, কাউকে পালার জন্য অপেক্ষা করতে হয় না। তাই এটি ফুল-ডুপ্লেক্স।", "In full-duplex, data flows both ways at the same time. On a phone call both people can talk and listen at once without waiting their turn, so it's full-duplex."),
            pts: [b("ফুল-ডুপ্লেক্সের সংজ্ঞা", "Definition of full-duplex"), b("মোবাইল কলের সাথে মিলিয়ে ব্যাখ্যা", "Explained with the phone call")]},
          {lv: "a", m: 3, q: b("প্রশাসনিক ভবনের নেটওয়ার্কটি কোন টপোলজির? চিত্রসহ এর একটি সুবিধা ও একটি অসুবিধা লেখো।", "Which topology is the admin building's network? With a diagram, give one benefit and one drawback."),
            ans: [b("সব কম্পিউটার একটি কেন্দ্রীয় সুইচে আলাদা তারে যুক্ত, তাই এটি স্টার টপোলজি। (চিত্র: মাঝখানে সুইচ, চারপাশে কম্পিউটার, প্রতিটি থেকে একটা করে তার সুইচে।)", "Every computer has its own cable to one central switch, so it's a star topology. (Diagram: the switch in the middle, computers around it, one cable from each to the switch.)"),
              b("সুবিধা: একটা কম্পিউটার বা তার নষ্ট হলে শুধু সেটাই বিচ্ছিন্ন হয়, বাকিরা কাজ চালিয়ে যায়; নতুন কম্পিউটার যোগ করাও সহজ। অসুবিধা: কেন্দ্রীয় সুইচ নষ্ট হলে পুরো নেটওয়ার্ক অচল।", "Benefit: if one computer or cable fails, only that one is cut off and the rest carry on; adding computers is easy too. Drawback: if the central switch fails, the whole network stops.")],
            pts: [b("স্টার টপোলজি শনাক্ত", "Identifies star topology"), b("সঠিক চিত্র", "Correct diagram"), b("একটি সুবিধা ও একটি অসুবিধা", "One benefit and one drawback")]},
          {lv: "h", m: 4, q: b("হোস্টেলকে যুক্ত করতে কোন মাধ্যম আর কোন ধরনের নেটওয়ার্ক উপযুক্ত, অধ্যক্ষের চাওয়া বিবেচনা করে বিশ্লেষণ করো।", "Analyse which medium and which kind of network suit the hostel link, considering what the principal wants."),
            ans: [b("৩ কিলোমিটার দূরত্বে টুইস্টেড পেয়ারের সংকেত টেকে না, আর ব্লুটুথ বা ওয়াই-ফাইয়ের নাগাল এত দূর নয়। ফাইবার অপটিক ক্যাবল এই দূরত্বে উচ্চ গতি দেয় আর বিদ্যুৎ-চৌম্বকীয় বাধায় প্রভাবিত হয় না, তাই এটিই মূল মাধ্যম হওয়া উচিত।", "Twisted pair can't carry a signal 3 km, and Bluetooth or Wi-Fi don't reach that far. Fibre optic gives high speed over that distance and isn't affected by electromagnetic interference, so it should be the main medium."),
              b("একটা তার কাটা পড়লেও যেন সংযোগ না থামে, তাই একক পথের ওপর নির্ভর না করে বিকল্প পথ রাখতে হবে: যেমন ভিন্ন রাস্তা দিয়ে দ্বিতীয় একটা ফাইবার লাইন, বা ব্যাকআপ হিসেবে মাইক্রোওয়েভ বা ওয়াইম্যাক্স সংযোগ। একাধিক পথ রাখা মেশ বা হাইব্রিড টপোলজির ধারণা। দুই ভবন মিলে একই প্রতিষ্ঠানের নেটওয়ার্ক বলে এটি বড় পরিসরের LAN (ক্যাম্পাস নেটওয়ার্ক) হিসেবে গণ্য হবে।", "So that one cut cable doesn't stop the link, there must be an alternative path rather than one route: a second fibre along a different road, or a microwave or WiMAX backup link. Keeping more than one path is the mesh or hybrid idea. Since both buildings belong to one institution, it counts as a large LAN (a campus network).")],
            pts: [b("ফাইবার বাছাই ও যুক্তি", "Chooses fibre and justifies it"), b("অন্য মাধ্যম কেন নয়", "Why not the others"), b("বিকল্প পথ বা ব্যাকআপ", "Alternative path or backup"), b("নেটওয়ার্কের ধরন শনাক্ত", "Identifies the network type")]}
        ],
        tnote: b("উচ্চতর দক্ষতার অংশে একাধিক যুক্তিসংগত উত্তর হতে পারে। যুক্তির মান দেখে নম্বর দিন।", "The higher-skills part can have more than one sound answer. Mark the quality of the reasoning.")},

      {id: "end", type: "end"}
    ]
  };
})();
