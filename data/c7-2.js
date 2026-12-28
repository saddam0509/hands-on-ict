/* Class 7, Chapter 2: The parts of ICT (2027 title; was "Computer hardware").
   2027 additions (3D printer, VR) built from news reports of the book's plan; check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["7-2"] = {
    cls: "7", n: 2, mins: 90,
    title: b("তথ্য ও যোগাযোগ প্রযুক্তির উপাদানসমূহ", "The parts of ICT"),
    blurb: b("বড়-ছোট নানা রকম কম্পিউটার, ভেতরের সিপিইউ, র‍্যাম আর রম, তথ্য রাখার জায়গা, যন্ত্র জোড়া লাগানোর পোর্ট, আর নতুন যন্ত্র থ্রিডি প্রিন্টার ও ভিআর চশমা।", "Computers big and small, the CPU, RAM and ROM inside, places to store data, the ports that connect devices, and two newer devices: 3D printers and VR headsets."),
    outcomes: [
      b("আকার ও ক্ষমতা অনুযায়ী কম্পিউটারের প্রকারভেদ বলতে পারবে", "Name the types of computer by size and power"),
      b("অ্যানালগ, ডিজিটাল ও হাইব্রিড কম্পিউটারের পার্থক্য করতে পারবে", "Tell analogue, digital and hybrid computers apart"),
      b("সিপিইউর কাজ ব্যাখ্যা করতে পারবে", "Explain what the CPU does"),
      b("র‍্যাম ও রমের পার্থক্য করতে পারবে", "Tell RAM and ROM apart"),
      b("কোন পোর্টে কোন যন্ত্র লাগে তা শনাক্ত করতে পারবে", "Match devices to the right ports"),
      b("থ্রিডি প্রিন্টার আর ভিআর চশমা কী কাজ করে, বলতে পারবে", "Say what 3D printers and VR headsets do")
    ],
    summary: [
      b("আকার আর ক্ষমতা অনুযায়ী কম্পিউটার চার রকম: সুপার, মেইনফ্রেম, মিনি আর মাইক্রো। আমাদের ল্যাপটপ আর ডেস্কটপ মাইক্রো কম্পিউটার।", "By size and power there are four kinds: super, mainframe, mini and micro. Our laptops and desktops are microcomputers."),
      b("কাজের ধরন অনুযায়ী অ্যানালগ (মাপজোখ), ডিজিটাল (গোনা) আর হাইব্রিড (দুটোই)।", "By how they work: analogue (measuring), digital (counting) and hybrid (both)."),
      b("সিপিইউ কম্পিউটারের মস্তিষ্ক। এর ভেতরে গাণিতিক-যুক্তি অংশ, নিয়ন্ত্রণ অংশ আর রেজিস্টার থাকে।", "The CPU is the computer's brain. Inside are the arithmetic logic unit, the control unit and registers."),
      b("র‍্যাম চলতি কাজ রাখে, বিদ্যুৎ গেলে মুছে যায়। রম চালু হওয়ার নির্দেশ রাখে, মোছে না।", "RAM holds current work and is wiped when power goes. ROM holds start-up instructions and is not wiped."),
      b("হার্ডডিস্ক, এসএসডি আর পেনড্রাইভে স্থায়ীভাবে তথ্য থাকে।", "Hard disks, SSDs and pen drives store data permanently."),
      b("ইউএসবি, এইচডিএমআই, অডিও আর ল্যান পোর্ট দিয়ে নানা যন্ত্র জোড়া হয়।", "USB, HDMI, audio and LAN ports connect different devices."),
      b("থ্রিডি প্রিন্টার নকশা থেকে স্তরে স্তরে আসল জিনিস বানায়; ভিআর চশমা চোখের সামনে কৃত্রিম জগৎ দেখায়।", "A 3D printer builds real objects from a design, layer by layer; a VR headset shows a made-up world in front of your eyes.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: আবহাওয়া অফিসের কম্পিউটার।", "First question: the weather office's computer.")},
        {m: 12, t: b("আকার অনুযায়ী চার রকম; বাছাই খেলা।", "Four kinds by size; the sorting game.")},
        {m: 8, t: b("অ্যানালগ, ডিজিটাল, হাইব্রিড: থার্মোমিটার আর ঘড়ির উদাহরণ দিন।", "Analogue, digital, hybrid: use a thermometer and a clock as examples.")},
        {m: 15, t: b("সিপিইউ, র‍্যাম, রম; টেবিলে রেখে তুলনা আর সিদ্ধান্তের প্রশ্ন।", "CPU, RAM, ROM; the table comparison and the decision question.")},
        {m: 12, t: b("সম্ভব হলে একটা পুরোনো সিপিইউ বাক্স খুলে দেখান; পোর্ট মেলানো।", "If you can, open an old computer case; matching ports.")},
        {m: 12, t: b("থ্রিডি প্রিন্টার আর ভিআর চশমা। ইউটিউবে থ্রিডি প্রিন্টারের কাজের একটা ছোট ভিডিও দেখাতে পারেন। তারপর যন্ত্রের রেস, দল করে।", "3D printers and VR headsets. You could show a short video of a 3D printer at work. Then the device race, in teams.")},
        {m: 23, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("মোবাইল ফোনকে কি কম্পিউটার বলা যায়? কেন?", "Can a mobile phone be called a computer? Why?"),
        b("র‍্যাম বেশি হলে কম্পিউটার দ্রুত চলে কেন?", "Why does more RAM make a computer faster?"),
        b("তোমার স্কুলের কম্পিউটার ল্যাবে কোন কোন পোর্ট দেখা যায়?", "Which ports can you see on your school lab's computers?")
      ],
      homework: b("বাসা বা স্কুলের একটা কম্পিউটার, ল্যাপটপ বা ফোনের পেছনে বা পাশে কী কী পোর্ট আছে দেখে আঁকো, আর প্রতিটার পাশে লেখো এতে কী লাগানো যায়।", "Look at the ports on a computer, laptop or phone at home or school. Draw them and label what each one is for.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ঘূর্ণিঝড়ের পূর্বাভাস", "Forecasting a cyclone"),
        p: b("আবহাওয়া অফিস সমুদ্রের তাপমাত্রা, বাতাস আর মেঘের কোটি কোটি তথ্য হিসাব করে কয়েক ঘণ্টার মধ্যে বলে দেয় ঘূর্ণিঝড় কোন দিকে যাবে।", "The weather office crunches billions of readings on sea temperature, wind and clouds, and within hours says which way a cyclone will go."),
        q: b("এই কাজে কেমন কম্পিউটার লাগে বলে তোমার মনে হয়?", "What kind of computer do you think this needs?"),
        opts: [
          {t: b("একটা সাধারণ ল্যাপটপই যথেষ্ট", "An ordinary laptop is enough"), s: 0,
            res: b("ল্যাপটপে এত হিসাব করতে সপ্তাহ লেগে যেত, ততক্ষণে ঝড় চলে আসত।", "A laptop would take weeks for that much maths, and the storm would arrive first.")},
          {t: b("অনেক ল্যাপটপ পাশাপাশি রেখে", "Lots of laptops side by side"), s: 1,
            res: b("ভাবনাটা কাছাকাছি। তবে এর জন্য আলাদা করে বানানো খুব শক্তিশালী কম্পিউটার আছে।", "That's close. But there are very powerful computers built just for this.")},
          {t: b("বিশেষ ধরনের অতিশক্তিশালী কম্পিউটার", "A special, extremely powerful computer"), s: 2,
            res: b("ঠিক। একে সুপারকম্পিউটার বলে। কম্পিউটার আকার আর ক্ষমতায় নানা রকম হয়। আজ সেই প্রকারভেদ আর কম্পিউটারের ভেতরের যন্ত্রপাতি দেখবে।", "Right. It's called a supercomputer. Computers come in many sizes and strengths. Today you'll see those types and the parts inside a computer.")}
        ]},

      {id: "sizes", type: "lesson", tag: b("আকার ও ক্ষমতা", "Size and power"),
        h: b("চার রকম কম্পিউটার", "Four kinds of computer"),
        mock: {type: "table", cols: [b("ধরন", "Type"), b("কেমন", "What it's like"), b("কোথায় লাগে", "Where it's used")], rows: [
          [b("সুপারকম্পিউটার", "Supercomputer"), b("সবচেয়ে দ্রুত, ঘরভর্তি যন্ত্র, অনেক দামি", "Fastest, fills a room, very expensive"), b("আবহাওয়া, মহাকাশ গবেষণা", "Weather, space research")],
          [b("মেইনফ্রেম", "Mainframe"), b("একসাথে হাজার মানুষের কাজ সামলায়", "Handles thousands of users at once"), b("বড় ব্যাংক, বিমান সংস্থা", "Big banks, airlines")],
          [b("মিনিকম্পিউটার", "Minicomputer"), b("মাঝারি আকার, কয়েকশো মানুষের কাজ", "Medium size, a few hundred users"), b("কারখানা, মাঝারি প্রতিষ্ঠান", "Factories, mid-sized firms")],
          [b("মাইক্রোকম্পিউটার", "Microcomputer"), b("একজনের জন্য, সবচেয়ে প্রচলিত", "For one person, the most common"), b("ঘর, স্কুল, অফিস", "Homes, schools, offices")]
        ]},
        p2: b("ডেস্কটপ, ল্যাপটপ, ট্যাবলেট আর স্মার্টফোন, সবই মাইক্রোকম্পিউটার। এর ভেতরে থাকে মাইক্রোপ্রসেসর নামের ছোট্ট চিপ।", "Desktops, laptops, tablets and smartphones are all microcomputers. Inside each is a tiny chip called a microprocessor.")},

      {id: "sizeSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন কাজে কোন কম্পিউটার?", "Which computer for which job?"),
        buckets: [b("সুপার", "Super"), b("মেইনফ্রেম", "Mainframe"), b("মাইক্রো", "Micro")],
        items: [
          {t: b("দেশের আবহাওয়ার পূর্বাভাস", "The country's weather forecast"), b: 0},
          {t: b("ব্যাংকের সারা দেশের সব শাখার হিসাব", "A bank's accounts for every branch nationwide"), b: 1},
          {t: b("বাসায় বসে গৃহকাজ লেখা", "Writing homework at home"), b: 2},
          {t: b("ভূমিকম্পের মডেল বানানো", "Modelling earthquakes"), b: 0},
          {t: b("একসাথে হাজার যাত্রীর বিমান টিকিট বুকিং", "Booking flights for thousands of passengers at once"), b: 1},
          {t: b("দোকানের হিসাব রাখা", "Keeping a shop's accounts"), b: 2},
          {t: b("ক্লাসে প্রজেক্টরে পড়ানো", "Teaching with a projector in class"), b: 2}
        ]},

      {id: "kinds", type: "lesson", tag: b("কাজের ধরন", "How they work"),
        h: b("মাপে, গোনে, নাকি দুটোই?", "Measuring, counting, or both?"),
        terms: [
          [b("অ্যানালগ", "Analogue"), b("কোনো কিছুর পরিমাণ মাপে, যেমন তাপ, চাপ বা গতি। পুরোনো পারদ থার্মোমিটার বা গাড়ির কাঁটাওয়ালা স্পিডোমিটার এই ধারণায় চলে।", "Measures a quantity such as heat, pressure or speed. An old mercury thermometer or a car's needle speedometer works this way.")],
          [b("ডিজিটাল", "Digital"), b("সবকিছু ০ আর ১ দিয়ে গুনে হিসাব করে। আমাদের ল্যাপটপ, ফোন আর ক্যালকুলেটর ডিজিটাল।", "Counts everything in 0s and 1s. Our laptops, phones and calculators are digital.")],
          [b("হাইব্রিড", "Hybrid"), b("মাপা আর গোনা দুটোই করে। হাসপাতালের যে যন্ত্র রোগীর হৃৎস্পন্দন মেপে পর্দায় সংখ্যা দেখায়, সেটা এর উদাহরণ।", "Both measures and counts. A hospital machine that measures a patient's heartbeat and shows numbers on screen is an example.")]
        ],
        box: {t: b("সহজ করে মনে রাখো: মাপলে অ্যানালগ, গুনলে ডিজিটাল, দুটো একসাথে হলে হাইব্রিড।", "An easy way to remember: measuring is analogue, counting is digital, both together is hybrid.")}},

      {id: "inside", type: "lesson", tag: b("ভেতরে কী আছে", "What's inside"),
        h: b("কম্পিউটারের মস্তিষ্ক আর স্মৃতি", "The computer's brain and memory"),
        terms: [
          [b("সিপিইউ", "CPU"), b("সেন্ট্রাল প্রসেসিং ইউনিট। সব হিসাব আর সিদ্ধান্ত এখানে হয়। এর গাণিতিক-যুক্তি অংশ (এএলইউ) যোগ-বিয়োগ আর তুলনা করে, নিয়ন্ত্রণ অংশ (সিইউ) পুরো কম্পিউটারকে চালায়, আর রেজিস্টার চলতি কাজের ছোট্ট হিসাব ধরে রাখে।", "Central processing unit. Every calculation and decision happens here. Its arithmetic logic unit (ALU) adds, subtracts and compares, its control unit (CU) runs the whole computer, and registers hold small values for the job in hand.")],
          [b("র‍্যাম", "RAM"), b("চলতি কাজের স্মৃতি। যে ফাইল খোলা আছে, যে গান বাজছে, সব এখানে থাকে। বিদ্যুৎ গেলে মুছে যায়।", "Working memory. The open file and the song that's playing sit here. It's wiped when the power goes.")],
          [b("রম", "ROM"), b("কম্পিউটার চালু হওয়ার নির্দেশ স্থায়ীভাবে লেখা থাকে। সাধারণ ব্যবহারকারী বদলাতে পারে না, আর বিদ্যুৎ গেলেও মোছে না।", "Start-up instructions are written here permanently. Ordinary users can't change them, and they stay when the power goes.")],
          [b("মাদারবোর্ড", "Motherboard"), b("বড় সার্কিট বোর্ড, যার ওপর সিপিইউ, র‍্যাম আর অন্য সব অংশ বসানো থাকে।", "The large circuit board that holds the CPU, RAM and every other part.")]
        ],
        tnote: b("র‍্যামকে পড়ার টেবিলের সাথে তুলনা করুন: টেবিল বড় হলে একসাথে অনেক বই খোলা রাখা যায়। আর হার্ডডিস্ক হলো বইয়ের তাক।", "Compare RAM to a study desk: a bigger desk keeps more books open at once. The hard disk is the bookshelf.")},

      {id: "power", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("লেখা কোথায় গেল?", "Where did the writing go?"),
        p: b("মিতু কম্পিউটারে এক ঘণ্টা ধরে রচনা লিখছিল, একবারও সেভ করেনি। হঠাৎ বিদ্যুৎ চলে গেল। কম্পিউটার আবার চালু করে দেখে লেখাটা নেই।", "Mitu had been typing an essay for an hour without saving once. Suddenly the power went. When she restarted the computer, the essay was gone."),
        q: b("লেখাটা হারাল কেন?", "Why was it lost?"),
        opts: [
          {t: b("লেখাটা রমে ছিল, রম মুছে গেছে", "It was in ROM, and ROM was wiped"), s: 0,
            res: b("রম বিদ্যুৎ গেলেও মোছে না, আর আমাদের লেখা রমে যায়ও না।", "ROM isn't wiped by a power cut, and our writing never goes there anyway.")},
          {t: b("কম্পিউটারে ভাইরাস ঢুকেছে", "A virus got into the computer"), s: 0,
            res: b("এখানে ভাইরাসের কোনো লক্ষণ নেই। বিদ্যুৎ যাওয়াটাই আসল কারণ।", "Nothing here points to a virus. The power cut is the real cause.")},
          {t: b("লেখাটা শুধু র‍্যামে ছিল, বিদ্যুৎ যেতেই মুছে গেছে", "It was only in RAM, and that was wiped when the power went"), s: 2,
            res: b("ঠিক। সেভ না করা লেখা থাকে র‍্যামে। সেভ করলে তবেই সেটা হার্ডডিস্ক বা এসএসডিতে স্থায়ীভাবে লেখা হয়। তাই কাজের মাঝে বারবার Ctrl+S চাপো।", "Right. Unsaved work lives in RAM. Only saving writes it permanently to the hard disk or SSD. So press Ctrl+S often while you work.")}
        ]},

      {id: "store", type: "lesson", tag: b("তথ্য রাখার জায়গা", "Storage"),
        h: b("কোথায় কতদিন থাকে", "What keeps data, and for how long"),
        mock: {type: "table", cols: [b("যন্ত্র", "Device"), b("কেমন", "What it's like")], rows: [
          [b("হার্ডডিস্ক", "Hard disk"), b("ঘুরন্ত চাকতিতে লেখে; অনেক জায়গা, দাম কম, একটু ধীর", "Writes on a spinning disc; lots of space, cheap, a bit slow")],
          [b("এসএসডি", "SSD"), b("চিপে লেখে; অনেক দ্রুত, নড়াচড়া করা অংশ নেই", "Writes on chips; much faster, no moving parts")],
          [b("পেনড্রাইভ", "Pen drive"), b("ছোট, পকেটে নেওয়া যায়, ইউএসবি দিয়ে লাগে", "Small, fits in a pocket, plugs into USB")],
          [b("মেমোরি কার্ড", "Memory card"), b("ফোন আর ক্যামেরায় ছবি রাখে", "Stores photos in phones and cameras")],
          [b("ক্লাউড", "Cloud"), b("ইন্টারনেটে অন্য কোম্পানির কম্পিউটারে রাখা; যেকোনো জায়গা থেকে খোলা যায়", "Kept on another company's computers over the internet; opens from anywhere")]
        ]},
        box: {t: b("জায়গার মাপ: ১০২৪ বাইটে ১ কিলোবাইট, ১০২৪ কিলোবাইটে ১ মেগাবাইট, ১০২৪ মেগাবাইটে ১ গিগাবাইট।", "Sizes: 1024 bytes make a kilobyte, 1024 kilobytes a megabyte, 1024 megabytes a gigabyte.")}},

      {id: "ports", type: "sort", tag: b("মেলাও", "Match"),
        h: b("কোন যন্ত্র কোন পোর্টে?", "Which device goes in which port?"),
        p: b("পোর্ট হলো কম্পিউটারের গায়ে লাগানো ছিদ্র, যেখানে তার দিয়ে অন্য যন্ত্র জোড়া হয়।", "A port is a socket on the computer where other devices plug in with a cable."),
        buckets: [b("ইউএসবি", "USB"), b("এইচডিএমআই", "HDMI"), b("অডিও", "Audio"), b("ল্যান", "LAN")],
        items: [
          {t: b("পেনড্রাইভ", "Pen drive"), b: 0},
          {t: b("মাউস", "Mouse"), b: 0},
          {t: b("টিভি বা প্রজেক্টরে ছবি পাঠানো", "Sending the picture to a TV or projector"), b: 1},
          {t: b("হেডফোন", "Headphones"), b: 2},
          {t: b("মাইক্রোফোন", "Microphone"), b: 2},
          {t: b("রাউটার থেকে আসা ইন্টারনেটের তার", "The internet cable from the router"), b: 3},
          {t: b("প্রিন্টার", "Printer"), b: 0}
        ]},

      {id: "newDev", type: "lesson", tag: b("নতুন যন্ত্র", "New devices"),
        h: b("থ্রিডি প্রিন্টার আর ভিআর চশমা", "3D printers and VR headsets"),
        p: b("সাধারণ প্রিন্টার কাগজে ছাপে, আর মনিটর সমান পর্দায় ছবি দেখায়। নতুন দুটো যন্ত্র এর চেয়ে একধাপ এগিয়ে।", "An ordinary printer prints on paper, and a monitor shows pictures on a flat screen. Two newer devices go a step further."),
        terms: [
          [b("থ্রিডি প্রিন্টার", "3D printer"), b("কম্পিউটারে আঁকা নকশা দেখে গলানো প্লাস্টিক বা অন্য উপাদান স্তরে স্তরে বসিয়ে আসল জিনিস বানায়। খেলনা, যন্ত্রের খুচরা অংশ, এমনকি কৃত্রিম হাত-পাও বানানো যায়।", "Builds a real object from a design on the computer by laying down melted plastic or other material one thin layer at a time. It can make toys, machine spare parts, even artificial hands and legs.")],
          [b("ভিআর চশমা", "VR headset"), b("চোখের সামনে দুটো ছোট পর্দা থাকে। মাথা ঘোরালে ছবিও ঘোরে, তাই মনে হয় তুমি অন্য কোনো জায়গায় দাঁড়িয়ে আছ। ভিআর মানে ভার্চুয়াল রিয়্যালিটি, বা কৃত্রিম বাস্তবতা।", "Two small screens sit in front of your eyes. When you turn your head the picture turns too, so it feels like you're standing somewhere else. VR stands for virtual reality.")]
        ],
        pts: [
          b("**থ্রিডি প্রিন্টার** আউটপুট যন্ত্র: কম্পিউটারের নকশাকে হাতে ধরা যায় এমন জিনিসে বদলে দেয়।", "A **3D printer** is an output device: it turns a design in the computer into something you can hold."),
          b("**ভিআর চশমা** আউটপুটও দেয় (ছবি আর শব্দ), আবার মাথা কোন দিকে ঘুরল সেই তথ্য ইনপুট হিসেবেও নেয়।", "A **VR headset** gives output (pictures and sound) and also takes input: which way your head turned."),
          b("ভিআর দিয়ে ঘরে বসেই সুন্দরবন ঘোরা, মানবদেহের ভেতর দেখা, কিংবা বিমান চালানোর অনুশীলন করা যায়।", "With VR you can tour the Sundarbans from home, look inside the human body, or practise flying a plane.")
        ],
        box: {t: b("ভিআর চশমা একটানা বেশিক্ষণ পরলে মাথা ঘোরা বা চোখে চাপ লাগতে পারে। মাঝে মাঝে বিরতি নিতে হয়।", "Wearing a VR headset for a long time can make you dizzy or strain your eyes. Take breaks now and then.")}},

      {id: "devRace", type: "game", game: "race", secs: 12, tag: b("খেলা", "Game"),
        h: b("যন্ত্রের রেস: ঠিক না ভুল?", "Device race: true or false?"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে, ভুল হলে একটা যাবে।", "Read each statement and say quickly whether it's true or false. You have three hearts, and a wrong answer costs one."),
        qs: [
          {t: b("থ্রিডি প্রিন্টার কাগজে রঙিন ছবি ছাপে।", "A 3D printer prints colour pictures on paper."), a: false, why: b("থ্রিডি প্রিন্টার স্তরে স্তরে আসল জিনিস বানায়।", "A 3D printer builds real objects layer by layer.")},
          {t: b("ভিআর চশমা পরে মাথা ঘোরালে চোখের সামনের ছবিও ঘোরে।", "When you turn your head in a VR headset, the picture turns too."), a: true},
          {t: b("র‍্যামের তথ্য বিদ্যুৎ চলে গেলে মুছে যায়।", "RAM's data is wiped when the power goes."), a: true},
          {t: b("সিপিইউকে কম্পিউটারের মস্তিষ্ক বলা হয়।", "The CPU is called the computer's brain."), a: true},
          {t: b("থ্রিডি প্রিন্টার দিয়ে কৃত্রিম হাত বানানো সম্ভব।", "A 3D printer can make an artificial hand."), a: true, why: b("অনেক দেশে কম খরচে এভাবে কৃত্রিম অঙ্গ বানানো হচ্ছে।", "Low-cost artificial limbs are made this way in many countries.")},
          {t: b("পেনড্রাইভে রাখা ফাইল কম্পিউটার বন্ধ করলেই হারিয়ে যায়।", "Files on a pen drive vanish as soon as the computer is switched off."), a: false, why: b("পেনড্রাইভ স্থায়ী সংরক্ষণ যন্ত্র।", "A pen drive is permanent storage.")},
          {t: b("ভিআর চশমা টানা কয়েক ঘণ্টা পরে থাকাই ভালো।", "It's best to wear a VR headset for hours on end."), a: false, why: b("মাঝে মাঝে বিরতি নিতে হয়।", "You should take breaks.")},
          {t: b("মোবাইল ফোনও একধরনের মাইক্রো কম্পিউটার।", "A mobile phone is a kind of microcomputer too."), a: true}
        ],
        tnote: b("দুই দলে ভাগ করে খেলুন। শিক্ষক মোডে টাইমার বন্ধ থাকে।", "Play it in two teams. The timer is off in teacher mode.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কম্পিউটারের নকশা দেখে স্তরে স্তরে আসল জিনিস বানায় কোন যন্ত্র?", "Which device builds a real object layer by layer from a computer design?"),
            o: [b("স্ক্যানার", "Scanner"), b("থ্রিডি প্রিন্টার", "3D printer"), b("প্রজেক্টর", "Projector"), b("ওয়েবক্যাম", "Webcam")], a: 1,
            why: b("থ্রিডি প্রিন্টার নকশাকে হাতে ধরা যায় এমন জিনিসে বদলায়।", "A 3D printer turns a design into something you can hold.")},
          {q: b("ভিআর এর পূর্ণরূপ কী?", "What does VR stand for?"),
            o: [b("ভিডিও রেকর্ডার", "Video recorder"), b("ভার্চুয়াল রিয়্যালিটি", "Virtual reality"), b("ভয়েস রিডার", "Voice reader"), b("ভিজুয়াল র‍্যাম", "Visual RAM")], a: 1,
            why: b("বাংলায় কৃত্রিম বাস্তবতা।", "In Bangla, কৃত্রিম বাস্তবতা.")},
          {q: b("সবচেয়ে শক্তিশালী কম্পিউটার কোনটি?", "Which is the most powerful kind of computer?"),
            o: [b("মাইক্রো", "Micro"), b("মিনি", "Mini"), b("মেইনফ্রেম", "Mainframe"), b("সুপার", "Super")], a: 3,
            why: b("আবহাওয়া আর মহাকাশ গবেষণায় লাগে।", "Used for weather and space research.")},
          {q: b("ল্যাপটপ কোন ধরনের কম্পিউটার?", "What kind of computer is a laptop?"),
            o: [b("মাইক্রো", "Micro"), b("সুপার", "Super"), b("মেইনফ্রেম", "Mainframe"), b("অ্যানালগ", "Analogue")], a: 0,
            why: b("একজনের ব্যবহারের ছোট কম্পিউটার।", "A small computer for one person.")},
          {q: b("বিদ্যুৎ চলে গেলে কোন স্মৃতির তথ্য মুছে যায়?", "Which memory is wiped when the power goes?"),
            o: [b("রম", "ROM"), b("র‍্যাম", "RAM"), b("হার্ডডিস্ক", "Hard disk"), b("পেনড্রাইভ", "Pen drive")], a: 1,
            why: b("র‍্যাম অস্থায়ী স্মৃতি।", "RAM is temporary memory.")},
          {q: b("সিপিইউর কোন অংশ যোগ-বিয়োগ ও তুলনা করে?", "Which part of the CPU adds, subtracts and compares?"),
            o: [b("নিয়ন্ত্রণ অংশ", "Control unit"), b("রম", "ROM"), b("গাণিতিক-যুক্তি অংশ", "Arithmetic logic unit"), b("মাদারবোর্ড", "Motherboard")], a: 2,
            why: b("এএলইউ মানে গাণিতিক-যুক্তি অংশ।", "ALU stands for arithmetic logic unit.")},
          {q: b("প্রজেক্টরে ছবি পাঠাতে সাধারণত কোন পোর্ট লাগে?", "Which port usually sends the picture to a projector?"),
            o: [b("অডিও", "Audio"), b("ল্যান", "LAN"), b("এইচডিএমআই", "HDMI"), b("কোনোটিই না", "None")], a: 2,
            why: b("এইচডিএমআই ছবি আর শব্দ দুটোই নেয়।", "HDMI carries both picture and sound.")},
          {q: b("হাসপাতালে হৃৎস্পন্দন মেপে সংখ্যায় দেখানো যন্ত্র কোন ধরনের?", "A hospital machine that measures heartbeat and shows numbers is which kind?"),
            o: [b("অ্যানালগ", "Analogue"), b("ডিজিটাল", "Digital"), b("মেইনফ্রেম", "Mainframe"), b("হাইব্রিড", "Hybrid")], a: 3,
            why: b("মাপে আর গোনে, দুটোই করে।", "It both measures and counts.")},
          {q: b("রম সম্পর্কে—", "About ROM:"),
            st: [b("বিদ্যুৎ গেলে মোছে না", "it isn't wiped by a power cut"), b("চালু হওয়ার নির্দেশ রাখে", "it holds start-up instructions"), b("সাধারণ ব্যবহারকারী সহজে বদলাতে পারে", "ordinary users can easily change it")],
            o: I2, a: 0, why: b("সাধারণ ব্যবহারকারী রম বদলাতে পারে না, তাই iii ঠিক নয়।", "Ordinary users can't change ROM, so iii is wrong.")},
          {q: b("১ গিগাবাইটে কত মেগাবাইট?", "How many megabytes are in 1 gigabyte?"),
            o: [b("১০০", "100"), b("১০০০", "1000"), b("১০২৪", "1024"), b("৫১২", "512")], a: 2,
            why: b("কম্পিউটারের হিসাবে ১০২৪।", "In computing it's 1024.")}
        ]},

      {id: "cq", type: "cq", h: b("তানভীরের নতুন কম্পিউটার", "Tanvir's new computer"),
        stem: [b("তানভীর দোকানে কম্পিউটার কিনতে গেল। দোকানদার দুটো কম্পিউটার দেখালেন। প্রথমটায় ৪ গিগাবাইট র‍্যাম আর হার্ডডিস্ক, দ্বিতীয়টায় ১৬ গিগাবাইট র‍্যাম আর এসএসডি। দ্বিতীয়টার দাম বেশি। তানভীর ভিডিও সম্পাদনা শিখতে চায় আর একসাথে অনেক প্রোগ্রাম চালায়।", "Tanvir went to buy a computer. The shopkeeper showed him two. The first had 4 GB of RAM and a hard disk; the second had 16 GB of RAM and an SSD, and cost more. Tanvir wants to learn video editing and runs many programs at once.")],
        parts: [
          {lv: "k", m: 1, q: b("র‍্যাম কী?", "What is RAM?"),
            ans: b("র‍্যাম হলো কম্পিউটারের অস্থায়ী স্মৃতি, যেখানে চলতি কাজের তথ্য থাকে এবং বিদ্যুৎ গেলে মুছে যায়।", "RAM is the computer's temporary memory, which holds data for current work and is wiped when the power goes.")},
          {lv: "u", m: 2, q: b("সিপিইউকে কম্পিউটারের মস্তিষ্ক বলা হয় কেন?", "Why is the CPU called the computer's brain?"),
            ans: b("মানুষের মস্তিষ্ক যেমন চিন্তা করে আর শরীরকে চালায়, তেমনি সিপিইউ সব হিসাব আর সিদ্ধান্ত নেয় এবং নিয়ন্ত্রণ অংশের মাধ্যমে কম্পিউটারের অন্য সব অংশকে চালায়। তাই একে মস্তিষ্ক বলা হয়।", "Just as the human brain thinks and controls the body, the CPU does every calculation and decision and, through its control unit, runs every other part of the computer. That's why it's called the brain."),
            pts: [b("হিসাব ও সিদ্ধান্ত", "Calculations and decisions"), b("সব অংশ নিয়ন্ত্রণ", "Controls every part")]},
          {lv: "a", m: 3, q: b("দুটি কম্পিউটারের স্মৃতি ও তথ্য রাখার যন্ত্রের পার্থক্য ব্যাখ্যা করো।", "Explain how the two computers' memory and storage differ."),
            ans: b("প্রথম কম্পিউটারে ৪ গিগাবাইট র‍্যাম, তাই একসাথে অল্প কয়েকটা প্রোগ্রাম খোলা রাখা যায়; বেশি খুললে ধীর হয়ে যায়। দ্বিতীয়টায় ১৬ গিগাবাইট, অর্থাৎ চার গুণ বেশি চলতি স্মৃতি, তাই অনেক কাজ একসাথে স্বচ্ছন্দে চলে। আবার প্রথমটার হার্ডডিস্ক ঘুরন্ত চাকতিতে লেখে বলে ধীর, আর দ্বিতীয়টার এসএসডি চিপে লেখে বলে ফাইল খোলা আর কম্পিউটার চালু হওয়া অনেক দ্রুত।", "The first computer has 4 GB of RAM, so only a few programs can stay open before it slows down. The second has 16 GB, four times the working memory, so many jobs run smoothly together. The first one's hard disk writes on a spinning disc and is slow, while the second's SSD writes on chips, so files open and the computer starts much faster."),
            pts: [b("র‍্যামের তুলনা", "Comparing RAM"), b("হার্ডডিস্ক বনাম এসএসডি", "Hard disk versus SSD"), b("গতির ওপর প্রভাব", "Effect on speed")]},
          {lv: "h", m: 4, q: b("তানভীরের জন্য কোন কম্পিউটারটি উপযুক্ত? যুক্তি দিয়ে মত দাও।", "Which computer suits Tanvir? Give your reasons."),
            ans: [b("তানভীরের জন্য দ্বিতীয় কম্পিউটারটিই উপযুক্ত। ভিডিও সম্পাদনায় বড় বড় ফাইল একসাথে র‍্যামে রাখতে হয়, আর সে একসাথে অনেক প্রোগ্রামও চালায়। ৪ গিগাবাইট র‍্যামে এসব কাজ বারবার আটকে যাবে, কিন্তু ১৬ গিগাবাইটে স্বচ্ছন্দে চলবে। এসএসডি থাকায় বড় ভিডিও ফাইল খোলা আর সেভ করাও দ্রুত হবে।", "The second computer suits Tanvir. Video editing keeps large files in RAM at once, and he also runs many programs together. With 4 GB those jobs would keep freezing, but 16 GB handles them smoothly. The SSD also makes opening and saving big video files faster."),
              b("দাম বেশি হলেও তার কাজের জন্য প্রথমটা কিনলে পরে সময় নষ্ট হবে, হয়তো আবার নতুন কম্পিউটারও কিনতে হবে। তবে সে যদি শুধু লেখালেখি আর পড়াশোনা করত, তাহলে কম দামের প্রথমটাই যথেষ্ট হতো। অর্থাৎ যন্ত্র বাছাই করতে হয় কাজের প্রয়োজন বুঝে।", "Although it costs more, buying the first one for his work would waste time later and he might have to buy again. If he only wrote and studied, the cheaper first one would be enough. In other words, choose a machine by what the work needs.")],
            pts: [b("সঠিক কম্পিউটার বাছাই", "Picks the right computer"), b("ভিডিও সম্পাদনায় র‍্যামের ভূমিকা", "Role of RAM in video editing"), b("এসএসডির সুবিধা", "Advantage of the SSD"), b("প্রয়োজন বুঝে বাছাইয়ের যুক্তি", "Choosing by need")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
