/* Class 7, Chapter 1: ICT in everyday life.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }

  window.ICT.chapters["7-1"] = {
    cls: "7", n: 1, mins: 80,
    title: b("প্রাত্যহিক জীবনে তথ্য ও যোগাযোগ প্রযুক্তি", "ICT in everyday life"),
    blurb: b("ঘরে বসে সরকারি সেবা, মোবাইলে টাকা পাঠানো, অনলাইনে টিকিট কাটা, মানচিত্রে পথ খোঁজা, দূর থেকে চিকিৎসা, রোবট, আইওটি আর এআই, আর এসব ব্যবহারে কী কী সাবধানতা লাগে।", "Public services from home, sending money by phone, buying tickets online, finding the way with maps, healthcare at a distance, robots, IoT and AI, and the care each of these needs."),
    outcomes: [
      b("দৈনন্দিন জীবনের নানা খাতে আইসিটির ব্যবহার ব্যাখ্যা করতে পারবে", "Explain how ICT is used across everyday life"),
      b("ই-সেবা, ই-কমার্স ও মোবাইল ব্যাংকিং কী তা বলতে পারবে", "Say what e-services, e-commerce and mobile banking are"),
      b("অনলাইনে একটা সেবা নেওয়ার ধাপ সাজাতে পারবে", "Put the steps of using an online service in order"),
      b("মোবাইল ব্যাংকিংয়ে প্রতারণা চিনতে পারবে", "Recognise mobile banking fraud"),
      b("রোবট, আইওটি আর এআই কী, উদাহরণসহ বলতে পারবে", "Say what robots, IoT and AI are, with examples"),
      b("সবাই কেন সমানভাবে আইসিটির সুবিধা পায় না, ব্যাখ্যা করতে পারবে", "Explain why not everyone benefits equally from ICT")
    ],
    summary: [
      b("ই-সেবা মানে ইন্টারনেটের মাধ্যমে সরকারি বা অন্য সেবা নেওয়া, যেমন অনলাইনে আবেদন আর বিল দেওয়া।", "E-services are public or other services used over the internet, such as applying or paying bills online."),
      b("ই-কমার্স মানে অনলাইনে কেনাবেচা।", "E-commerce means buying and selling online."),
      b("মোবাইল ব্যাংকিংয়ে ফোন দিয়ে টাকা পাঠানো, তোলা আর বিল দেওয়া যায়; পিন বা ওটিপি কাউকে দিতে নেই।", "Mobile banking lets you send money, cash out and pay bills by phone; never share your PIN or one-time code."),
      b("জিপিএস আর ডিজিটাল মানচিত্র পথ দেখায় আর যানজটের খবর দেয়।", "GPS and digital maps show the way and warn of traffic."),
      b("টেলিমেডিসিন দূরের রোগীকে বিশেষজ্ঞের পরামর্শ পৌঁছে দেয়।", "Telemedicine brings specialist advice to distant patients."),
      b("রোবট নিজে নিজে কাজ করে, আইওটি জিনিসপত্রকে ইন্টারনেটে জোড়ে, আর এআই উদাহরণ দেখে শেখে; এআইয়ের উত্তরও যাচাই করে নিতে হয়।", "Robots work on their own, IoT joins things to the internet, and AI learns from examples; AI's answers still need checking."),
      b("সংযোগ, যন্ত্র বা দক্ষতার অভাবে যারা পিছিয়ে, তাদের কথা ভাবাও আইসিটির অংশ; একে ডিজিটাল বৈষম্য বলে।", "Thinking about people left behind for lack of a connection, a device or skills is part of ICT too; this gap is called the digital divide.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: ঈদের ট্রেনের টিকিট।", "First question: an Eid train ticket.")},
        {m: 15, t: b("ই-সেবা, ই-কমার্স, মোবাইল ব্যাংকিং। শিক্ষার্থীদের পরিবারে কে কোন সেবা ব্যবহার করেন, জিজ্ঞেস করুন।", "E-services, e-commerce, mobile banking. Ask which services students' families use.")},
        {m: 10, t: b("অনলাইনে সেবা নেওয়ার ধাপ; ক্রম মেলানো।", "Steps of using an online service; the ordering game.")},
        {m: 10, t: b("মোবাইল ব্যাংকিংয়ের প্রতারণা: সিদ্ধান্তের প্রশ্ন।", "Mobile banking fraud: the decision question.")},
        {m: 12, t: b("মানচিত্র, চিকিৎসা, কৃষি; বাছাই খেলা।", "Maps, health, farming; the sorting game.")},
        {m: 12, t: b("রোবট, আইওটি, এআই: জোড়া মেলানোর খেলা, তারপর এআইয়ের উত্তর যাচাইয়ের প্রশ্ন। শেষে ডিজিটাল বৈষম্য।", "Robots, IoT, AI: the matching game, then the question on checking AI answers. Finish with the digital divide.")},
        {m: 13, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("অনলাইনে কেনাকাটার সুবিধা কী, আর কোন ঝুঁকি আছে?", "What are the benefits of shopping online, and what are the risks?"),
        b("তোমার এলাকায় কারা এখনো আইসিটির সুবিধা পান না? কেন?", "Who in your area still can't use ICT? Why?"),
        b("বয়স্ক কাউকে মোবাইল ব্যাংকিং শেখাতে হলে তুমি কোন কথাটা সবার আগে বলবে?", "If you were teaching an older person to use mobile banking, what would you tell them first?")
      ],
      homework: b("পরিবারের কোনো সদস্য অনলাইনে বা মোবাইলে যে একটা সেবা নেন (বিল দেওয়া, টাকা পাঠানো, টিকিট কাটা), তাঁর সাথে কথা বলে ধাপগুলো লিখে আনো। কোন ধাপে সাবধান থাকতে হয়, সেটাও লেখো।", "Talk to a family member about one service they use online or by phone (paying a bill, sending money, buying a ticket). Write down the steps, and which step needs the most care.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ঈদের ট্রেনের টিকিট", "A train ticket for Eid"),
        p: b("ঈদে বাড়ি যাওয়ার জন্য আরিফের বাবার রাজশাহীর ট্রেনের টিকিট লাগবে। আগের বছর তিনি স্টেশনে সারারাত লাইনে দাঁড়িয়েও টিকিট পাননি।", "Arif's father needs a train ticket to Rajshahi to go home for Eid. Last year he queued at the station all night and still didn't get one."),
        q: b("এবার কীভাবে কম কষ্টে টিকিট পাওয়ার চেষ্টা করা যায়?", "How could he try to get one with less hassle this time?"),
        opts: [
          {t: b("আরও আগে, সন্ধ্যা থেকেই লাইনে দাঁড়ানো", "Queue even earlier, from the evening"), s: 1,
            res: b("হয়তো কাজ হবে, কিন্তু ভিড়, ক্লান্তি আর অনিশ্চয়তা থেকেই যায়।", "It might work, but the crowds, the exhaustion and the uncertainty are still there.")},
          {t: b("কালোবাজারির কাছ থেকে বেশি দামে কেনা", "Buy from a tout at a higher price"), s: 0,
            res: b("এটা বেআইনি, বেশি টাকা লাগে, আর টিকিট ভুয়াও হতে পারে।", "That's illegal, costs more, and the ticket may be fake.")},
          {t: b("রেলওয়ের অফিশিয়াল ওয়েবসাইট বা অ্যাপে ঘরে বসে টিকিট কাটা", "Buy it at home on the railway's official website or app"), s: 2,
            res: b("ঠিক। এখন অনলাইনে টিকিট কেটে মোবাইলে টাকা দেওয়া যায়। লাইনে দাঁড়াতে হয় না, সময় বাঁচে। তবে শুধু অফিশিয়াল সাইট বা অ্যাপ ব্যবহার করতে হবে। আজ দেখবে আইসিটি দৈনন্দিন জীবনের আর কোন কোন কাজ সহজ করছে।", "Right. Now you can buy tickets online and pay by phone. No queue, and time saved. Just be sure to use only the official site or app. Today you'll see what else ICT is making easier in everyday life.")}
        ]},

      {id: "eservice", type: "lesson", tag: b("ই-সেবা", "E-services"),
        h: b("অফিসে না গিয়েই সেবা", "Services without visiting an office"),
        p: b("আগে যেকোনো আবেদন বা বিল দিতে অফিসে গিয়ে লাইনে দাঁড়াতে হতো। এখন অনেক সেবা ইন্টারনেটে পাওয়া যায়। একে বলে ই-সেবা। ইউনিয়ন বা পৌর ডিজিটাল সেন্টারে গিয়েও নির্দিষ্ট ফি দিয়ে এসব সেবা নেওয়া যায়।", "Applications and bills used to mean queuing at an office. Now many services are online. These are called e-services. You can also get them for a set fee at a union or municipal digital centre."),
        terms: [
          [b("অনলাইনে আবেদন", "Applying online"), b("জন্মনিবন্ধন, পাসপোর্ট, স্কুলে ভর্তি, চাকরির আবেদন", "Birth registration, passports, school admission, job applications")],
          [b("বিল পরিশোধ", "Paying bills"), b("বিদ্যুৎ, পানি, গ্যাসের বিল মোবাইল বা অনলাইনে", "Electricity, water and gas bills by phone or online")],
          [b("ফল ও তথ্য", "Results and information"), b("পরীক্ষার ফল, জমির রেকর্ড, সরকারি নোটিশ ওয়েবসাইটে", "Exam results, land records and public notices on websites")],
          [b("ই-কমার্স", "E-commerce"), b("অনলাইনে কেনাবেচা: বই, কাপড়, খাবার, এমনকি গ্রামের হস্তশিল্পও", "Buying and selling online: books, clothes, food, even village handicrafts")]
        ],
        box: {t: b("সরকারি ওয়েবসাইটের ঠিকানার শেষে থাকে .gov.bd। এর বাইরে \"সরকারি সেবা\" নামে কোনো সাইট টাকা চাইলে সাবধান।", "Government website addresses end in .gov.bd. Be wary of any other site calling itself a \"government service\" and asking for money.")}},

      {id: "steps", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("অনলাইনে বিদ্যুৎ বিল দেওয়া", "Paying the electricity bill online"),
        p: b("মা মোবাইলে বিদ্যুৎ বিল দেবেন। ধাপগুলো ঠিক ক্রমে সাজাও।", "Mum is going to pay the electricity bill on her phone. Put the steps in order."),
        steps: [
          b("মোবাইল ব্যাংকিং অ্যাপ খুলে \"বিল পরিশোধ\" বাছাই করা", "Open the mobile banking app and choose \"Pay bill\""),
          b("বিদ্যুৎ কোম্পানির নাম বাছাই করা", "Choose the electricity company"),
          b("বিলের কাগজ দেখে গ্রাহক নম্বর লেখা", "Type the customer number from the paper bill"),
          b("টাকার অঙ্ক মিলিয়ে দেখা", "Check the amount matches"),
          b("নিজে গোপনে পিন দিয়ে নিশ্চিত করা", "Confirm by entering the PIN privately"),
          b("সফল লেনদেনের বার্তা আর রসিদ রেখে দেওয়া", "Keep the success message and receipt")],
        after: b("রসিদ বা লেনদেন নম্বরটা রেখে দেওয়া জরুরি। পরে কোনো সমস্যা হলে এটাই প্রমাণ।", "Keeping the receipt or transaction number matters. If anything goes wrong later, it's your proof.")},

      {id: "scam", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("\"ভুল করে টাকা চলে গেছে\"", "\"I sent you money by mistake\""),
        mock: {type: "sms", from: b("অচেনা নম্বর", "Unknown number"), msgs: [
          {t: b("আপনার অ্যাকাউন্টে ৫০০০ টাকা জমা হয়েছে। TrxID 8XK2...", "Tk 5000 has been received in your account. TrxID 8XK2..."), time: b("সকাল ১০:০২", "10:02 am")},
          {t: b("ভাই, ভুল করে আপনার নম্বরে টাকা চলে গেছে! প্লিজ ফেরত দিন। আর আপনার ফোনে একটা কোড গেছে, ওটা বলেন, আমি নিজেই ঠিক করে নিচ্ছি।", "Brother, I sent money to your number by mistake! Please return it. And a code was sent to your phone, tell me that and I'll fix it myself."), time: b("সকাল ১০:০৩", "10:03 am")}
        ]},
        q: b("খালার ফোনে এই দুটো বার্তা এসেছে। তিনি কী করবেন?", "Your aunt got these two messages. What should she do?"),
        opts: [
          {t: b("দয়া করে কোডটা বলে দেবেন", "Kindly tell them the code"), s: 0,
            res: b("এটাই প্রতারণার ফাঁদ। কোড (ওটিপি) দিলেই প্রতারক তাঁর অ্যাকাউন্টের নিয়ন্ত্রণ নিয়ে সব টাকা তুলে নিতে পারে।", "That's the trap. With the one-time code, the fraudster can take control of her account and empty it.")},
          {t: b("সাথে সাথে ৫০০০ টাকা ফেরত পাঠাবেন", "Send Tk 5000 back straight away"), s: 0,
            res: b("প্রথম বার্তাটা আসল লেনদেনের বার্তা কি না, তা-ই নিশ্চিত নয়। অনেক সময় এটা সাধারণ নম্বর থেকে পাঠানো ভুয়া বার্তা হয়; টাকা আসলে আসেইনি।", "There's no knowing the first message is real. Often it's a fake text from an ordinary number and no money ever arrived.")},
          {t: b("কোড কাউকে দেবেন না; অ্যাপ খুলে নিজের ব্যালান্স দেখবেন, দরকার হলে অফিশিয়াল হেল্পলাইনে জানাবেন", "Never share the code; check the balance in the app herself, and report it to the official helpline if needed"), s: 2,
            res: b("ঠিক। পিন বা ওটিপি কোম্পানির লোকও কখনো চায় না। আসল লেনদেনের বার্তা আসে প্রতিষ্ঠানের নিজস্ব নামে, সাধারণ মোবাইল নম্বর থেকে নয়। সন্দেহ হলে নিজে অ্যাপে দেখে নেওয়াই নিরাপদ।", "Right. Not even the company's own staff ever ask for a PIN or one-time code. Real transaction texts come from the company's own name, not an ordinary mobile number. When in doubt, check in the app yourself.")}
        ]},

      {id: "more", type: "lesson", tag: b("আরও কিছু খাত", "More areas"),
        h: b("পথ, চিকিৎসা আর মাঠে", "On the road, in clinics, in the fields"),
        terms: [
          [b("জিপিএস ও মানচিত্র", "GPS and maps"), b("কৃত্রিম উপগ্রহের সংকেত দিয়ে ফোন বুঝে নেয় তুমি কোথায়। ডিজিটাল মানচিত্র পথ দেখায়, যানজট কোথায় তা-ও জানায়।", "Using satellite signals, your phone works out where you are. Digital maps show the way and where the traffic jams are.")],
          [b("টেলিমেডিসিন", "Telemedicine"), b("উপজেলা হাসপাতালের রোগী ভিডিও কলে ঢাকার বিশেষজ্ঞের পরামর্শ পান।", "A patient at an upazila hospital gets a Dhaka specialist's advice on a video call.")],
          [b("কৃষি", "Farming"), b("ফোনে আবহাওয়ার পূর্বাভাস, বাজারদর আর ফসলের রোগের পরামর্শ।", "Weather forecasts, market prices and crop disease advice by phone.")],
          [b("শিক্ষা", "Education"), b("ভিডিও ক্লাস, ই-বুক আর অনলাইন অনুশীলন।", "Video lessons, e-books and online practice.")],
          [b("দুর্যোগ ব্যবস্থাপনা", "Disaster management"), b("ঘূর্ণিঝড় আর বন্যার আগাম সতর্কবার্তা মোবাইলে।", "Early cyclone and flood warnings by phone.")],
          [b("বিনোদন", "Entertainment"), b("গান, খেলা, সিনেমা আর বই অনলাইনে।", "Music, sport, films and books online.")]
        ]},

      {id: "sectorSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন খাতের উদাহরণ?", "Which area is it?"),
        buckets: [b("চিকিৎসা", "Health"), b("কৃষি", "Farming"), b("ব্যবসা ও লেনদেন", "Business and money"), b("যাতায়াত", "Travel")],
        items: [
          {t: b("ভিডিও কলে চিকিৎসকের পরামর্শ", "A doctor's advice on a video call"), b: 0},
          {t: b("ফোনে ধানের বাজারদর জানা", "Checking rice prices by phone"), b: 1},
          {t: b("অনলাইনে জামা অর্ডার করা", "Ordering a shirt online"), b: 2},
          {t: b("মানচিত্রে নতুন ঠিকানার পথ খোঁজা", "Finding the way to a new address on a map"), b: 3},
          {t: b("মোবাইলে দোকানের দাম পরিশোধ", "Paying a shop by phone"), b: 2},
          {t: b("হাসপাতালে রোগীর রিপোর্ট কম্পিউটারে রাখা", "Keeping patients' reports on hospital computers"), b: 0},
          {t: b("অনলাইনে বাসের টিকিট কাটা", "Buying a bus ticket online"), b: 3},
          {t: b("এসএমএসে বৃষ্টির পূর্বাভাস পেয়ে ফসল কাটা", "Harvesting early after a rain forecast by text"), b: 1}
        ]},

      {id: "smart", type: "lesson", tag: b("নতুন প্রযুক্তি", "New technology"),
        h: b("রোবট, আইওটি আর এআই", "Robots, IoT and AI"),
        p: b("চারপাশে এখন এমন যন্ত্রও আছে যেগুলো নিজে নিজে কাজ করে, একে অন্যের সাথে কথা বলে, এমনকি উদাহরণ দেখে শিখে নেয়। এদের তিনটা নাম প্রায়ই শুনবে।", "Some machines around us now work on their own, talk to each other, and even learn from examples. You'll hear three names for them often."),
        terms: [
          [b("রোবট", "Robot"), b("প্রোগ্রাম মেনে নিজে নিজে কাজ করা যন্ত্র। কারখানায় গাড়ি জোড়া দেয়, ঘর ঝাড়ু দেয়, আগুন বা ধ্বংসস্তূপের ভেতরে মানুষ খোঁজে।", "A machine that works on its own by following a program. It assembles cars in factories, sweeps floors, and searches fires or rubble for people.")],
          [b("আইওটি (IoT)", "IoT"), b("ইন্টারনেট অব থিংস, মানে ইন্টারনেটে জোড়া সাধারণ জিনিস। মাটির সেন্সর কৃষকের ফোনে জানিয়ে দেয় জমি শুকিয়ে গেছে; স্মার্ট মিটার জানায় কত বিদ্যুৎ খরচ হলো।", "The Internet of Things: everyday things joined to the internet. A soil sensor tells a farmer's phone the field is dry; a smart meter shows how much electricity was used.")],
          [b("এআই (AI)", "AI"), b("কৃত্রিম বুদ্ধিমত্তা। অনেক উদাহরণ দেখে যন্ত্র নিজে নিয়ম খুঁজে নেয়। মুখ দেখে ফোনের লক খোলা, কথা শুনে লেখা বানানো, এক ভাষা থেকে আরেক ভাষায় অনুবাদ এআই দিয়ে হয়।", "Artificial intelligence. By seeing many examples, a machine finds the rules itself. Unlocking a phone by your face, turning speech into text and translating between languages all use AI.")]
        ],
        box: {t: b("এআই অনেক কাজে দারুণ সাহায্য করে, কিন্তু ভুলও করে। এআই চ্যাটবট আত্মবিশ্বাসের সাথে ভুল তথ্য বলতে পারে। তাই জরুরি কিছু হলে বই, শিক্ষক বা নির্ভরযোগ্য ওয়েবসাইটে মিলিয়ে নিতে হয়।", "AI helps a lot, but it also makes mistakes. An AI chatbot can state wrong facts with full confidence. So for anything important, check it against your book, your teacher or a reliable website.")}},

      {id: "smartMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("কে কোন কাজ করে?", "Who does which job?"),
        how: b("দুটো কার্ড উল্টাও। প্রযুক্তি আর তার কাজ মিললে কার্ড খোলা থাকবে।", "Flip two cards. When a technology and its job match, they stay open."),
        pairs: [
          [b("রোবট", "Robot"), b("কারখানায় গাড়ি জোড়া দেয়", "Assembles cars in a factory")],
          [b("মাটির সেন্সর", "Soil sensor"), b("জমি শুকালে কৃষককে জানায়", "Tells the farmer when the field is dry")],
          [b("এআই", "AI"), b("মুখ চিনে ফোনের লক খোলে", "Recognises a face to unlock a phone")],
          [b("স্মার্ট মিটার", "Smart meter"), b("বিদ্যুৎ খরচ ফোনে দেখায়", "Shows electricity use on a phone")],
          [b("ড্রোন", "Drone"), b("ওপর থেকে ফসলে ওষুধ ছিটায়", "Sprays crops from above")],
          [b("চ্যাটবট", "Chatbot"), b("লিখে প্রশ্ন করলে উত্তর দেয়", "Answers questions you type")]
        ],
        tnote: b("খেলার পরে জিজ্ঞেস করুন: তোমার বাড়িতে বা এলাকায় এর কোনটা দেখেছ? মোবাইলের মুখ চেনা লক অনেকেই দেখেছে।", "After the game, ask: which of these have you seen at home or around you? Many will have seen face unlock on a phone.")},

      {id: "aiCheck", type: "choice", tag: b("ভেবে দেখো", "Think it through"),
        h: b("এআই যা বলল, তা-ই কি ঠিক?", "Is whatever the AI said right?"),
        p: b("তানভীর একটা এআই চ্যাটবটকে জিজ্ঞেস করল, \"বাংলাদেশের সবচেয়ে উঁচু পাহাড় কোনটা?\" চ্যাটবট সুন্দর করে একটা নাম আর উচ্চতা লিখে দিল। কাল তার পরীক্ষা।", "Tanvir asked an AI chatbot, \"What is the highest hill in Bangladesh?\" It wrote back a neat answer with a name and a height. His exam is tomorrow."),
        q: b("তানভীর এখন কী করলে সবচেয়ে ভালো হয়?", "What's the best thing for Tanvir to do now?"),
        opts: [
          {t: b("উত্তরটা মুখস্থ করে ফেলা, এআই তো সব জানে", "Learn the answer by heart; AI knows everything"), s: 0,
            res: b("এআই সব জানে না। এমন প্রশ্নে সে মাঝে মাঝে ভুল নাম বা ভুল সংখ্যা বানিয়েও বলে।", "AI doesn't know everything. On questions like this it sometimes makes up a wrong name or number.")},
          {t: b("পাঠ্যবই বা নির্ভরযোগ্য ওয়েবসাইটে মিলিয়ে দেখা", "Check it in the textbook or on a reliable website"), s: 2,
            res: b("ঠিক। এআই ভালো সহকারী, কিন্তু শেষ কথা নয়। জরুরি তথ্য সবসময় নির্ভরযোগ্য জায়গায় মিলিয়ে নাও।", "Right. AI is a good helper, not the final word. Always check important facts somewhere reliable.")},
          {t: b("এআই ব্যবহার একদম বাদ দেওয়া", "Stop using AI completely"), s: 1,
            res: b("এতটা দরকার নেই। বুঝিয়ে বলা বা ধারণা দেওয়ায় এআই কাজে লাগে। শুধু যাচাই করে নিতে হয়।", "No need to go that far. AI is useful for explaining things and giving ideas. You just have to check.")}
        ]},

      {id: "divide", type: "lesson", tag: b("সবার জন্য কি সমান?", "Is it equal for everyone?"),
        h: b("ডিজিটাল বৈষম্য", "The digital divide"),
        p: b("আইসিটির সুবিধা সবাই সমানভাবে পায় না। কারও এলাকায় নেটওয়ার্ক দুর্বল, কারও স্মার্টফোন কেনার সামর্থ্য নেই, আবার কেউ পড়তে বা যন্ত্র চালাতে জানেন না। যারা আইসিটি ব্যবহার করতে পারে আর যারা পারে না, তাদের মধ্যের এই ফারাককে ডিজিটাল বৈষম্য বলে।", "Not everyone gets ICT's benefits equally. Some areas have weak networks, some families can't afford a smartphone, and some people can't read or use the devices. This gap between those who can use ICT and those who can't is called the digital divide."),
        mock: {type: "table", cols: [b("বাধা", "Barrier"), b("কী করা যায়", "What helps")], rows: [
          [b("দুর্বল নেটওয়ার্ক", "Weak network"), b("প্রত্যন্ত এলাকায় সংযোগ বাড়ানো", "Extending coverage to remote areas")],
          [b("যন্ত্রের দাম", "Cost of devices"), b("ডিজিটাল সেন্টারে কম খরচে সেবা", "Low-cost services at digital centres")],
          [b("দক্ষতার অভাব", "Lack of skills"), b("প্রশিক্ষণ; তরুণেরা পরিবারের বড়দের শেখাতে পারে", "Training; young people can teach older family members")],
          [b("ভাষা", "Language"), b("বাংলায় অ্যাপ আর ওয়েবসাইট", "Apps and websites in Bangla")]
        ]},
        p2: b("তুমিও এই ফারাক কমাতে পারো: দাদা-দাদি বা প্রতিবেশীকে ভিডিও কল করা কিংবা নিরাপদে মোবাইল ব্যাংকিং শেখানোর মতো ছোট কাজ দিয়েই শুরু হয়।", "You can help close this gap too: it starts with small things, like showing your grandparents or a neighbour how to make a video call or use mobile banking safely.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("ইন্টারনেটে যুক্ত হয়ে নিজে তথ্য পাঠায় এমন সাধারণ জিনিসের প্রযুক্তিকে কী বলে?", "What do we call everyday things that join the internet and send information by themselves?"),
            o: [b("ই-কমার্স", "E-commerce"), b("আইওটি", "IoT"), b("জিপিএস", "GPS"), b("টেলিমেডিসিন", "Telemedicine")], a: 1,
            why: b("আইওটি মানে ইন্টারনেট অব থিংস।", "IoT means the Internet of Things.")},
          {q: b("মুখ দেখে মোবাইলের লক খোলায় কোন প্রযুক্তি কাজ করে?", "Which technology unlocks a phone by looking at your face?"),
            o: [b("কৃত্রিম বুদ্ধিমত্তা", "Artificial intelligence"), b("ব্লুটুথ", "Bluetooth"), b("মোবাইল ব্যাংকিং", "Mobile banking"), b("ই-সেবা", "E-services")], a: 0,
            why: b("এআই অনেক ছবি দেখে মুখ চিনতে শেখে।", "AI learns to recognise faces from many pictures.")},
          {q: b("অনলাইনে কেনাবেচাকে কী বলে?", "What is buying and selling online called?"),
            o: [b("টেলিমেডিসিন", "Telemedicine"), b("ই-কমার্স", "E-commerce"), b("জিপিএস", "GPS"), b("ব্রডব্যান্ড", "Broadband")], a: 1,
            why: b("ই মানে ইলেকট্রনিক।", "e stands for electronic.")},
          {q: b("মোবাইল ব্যাংকিংয়ে কোনটি কখনো কাউকে বলা যাবে না?", "In mobile banking, what must you never tell anyone?"),
            o: [b("নিজের নাম", "Your name"), b("মোবাইল কোম্পানির নাম", "Your mobile company"), b("পিন ও ওটিপি", "Your PIN and one-time code"), b("বিলের পরিমাণ", "The bill amount")], a: 2,
            why: b("এগুলো দিয়েই অ্যাকাউন্ট খোলা যায়।", "These open your account.")},
          {q: b("ফোন কীভাবে বুঝে নেয় তুমি কোথায় আছ?", "How does a phone work out where you are?"),
            o: [b("জিপিএস", "GPS"), b("ব্লুটুথ স্পিকার", "A Bluetooth speaker"), b("প্রিন্টার", "A printer"), b("ক্যালকুলেটর", "A calculator")], a: 0,
            why: b("কৃত্রিম উপগ্রহের সংকেত দিয়ে।", "Using satellite signals.")},
          {q: b("সরকারি ওয়েবসাইটের ঠিকানার শেষে কী থাকে?", "What do government website addresses end in?"),
            o: [b(".com", ".com"), b(".org", ".org"), b(".net", ".net"), b(".gov.bd", ".gov.bd")], a: 3,
            why: b("gov মানে সরকার।", "gov means government.")},
          {q: b("ভিডিও কলে দূরের চিকিৎসকের পরামর্শ নেওয়াকে কী বলে?", "What is getting a distant doctor's advice on a video call called?"),
            o: [b("ই-কমার্স", "E-commerce"), b("টেলিমেডিসিন", "Telemedicine"), b("ই-বুক", "E-book"), b("ডিজিটাল বৈষম্য", "The digital divide")], a: 1,
            why: b("টেলি মানে দূর।", "Tele means far.")},
          {q: b("আইসিটি ব্যবহার করতে পারা আর না পারা মানুষের মধ্যের ফারাককে কী বলে?", "What is the gap between people who can and can't use ICT called?"),
            o: [b("ডিজিটাল বৈষম্য", "The digital divide"), b("ই-সেবা", "E-services"), b("ব্যাকআপ", "Backup"), b("সাইবার বুলিং", "Cyberbullying")], a: 0,
            why: b("সংযোগ, যন্ত্র বা দক্ষতার অভাবে এই ফারাক।", "It comes from lacking a connection, a device or skills.")},
          {q: b("অনলাইনে বিল দেওয়ার পর কোনটি রেখে দেওয়া জরুরি?", "What should you keep after paying a bill online?"),
            o: [b("ফোনের চার্জার", "The phone charger"), b("পিন লেখা কাগজ", "A paper with your PIN"), b("লেনদেনের রসিদ বা নম্বর", "The receipt or transaction number"), b("কিছুই না", "Nothing")], a: 2,
            why: b("পরে সমস্যা হলে এটাই প্রমাণ।", "It's your proof if anything goes wrong.")},
          {q: b("টাকার বিনিময়ে ইউনিয়ন পর্যায়ে নানা ই-সেবা পাওয়া যায় কোথায়?", "Where can people get e-services for a fee at union level?"),
            o: [b("সিনেমা হলে", "At a cinema"), b("রেলস্টেশনে", "At a railway station"), b("বাজারের যেকোনো দোকানে", "At any market shop"), b("ইউনিয়ন ডিজিটাল সেন্টারে", "At the union digital centre")], a: 3,
            why: b("এখানে আবেদন, ছাপা আর নানা সেবা মেলে।", "Applications, printing and many services are offered there.")}
        ]},

      {id: "cq", type: "cq", h: b("জরিনা বেগমের দোকান", "Jorina Begum's shop"),
        stem: [b("জরিনা বেগম গ্রামে হাতে বানানো পাটের ব্যাগ বিক্রি করেন। তাঁর মেয়ে সুমি ফোনে ব্যাগের ছবি তুলে অনলাইনে একটা পাতা খুলে দিয়েছে। এখন শহরের ক্রেতারা অর্ডার দেন আর মোবাইলে টাকা পাঠান। একদিন একজন ফোন করে বললেন, \"আমি মোবাইল ব্যাংকের অফিস থেকে বলছি, আপনার অ্যাকাউন্ট বন্ধ হয়ে যাবে, পিনটা বলুন।\"", "Jorina Begum sells handmade jute bags in her village. Her daughter Sumi photographed the bags and set up a page online. Now buyers in the city order and pay by phone. One day someone rang and said, \"I'm calling from the mobile bank's office. Your account will be closed; tell me your PIN.\"")],
        parts: [
          {lv: "k", m: 1, q: b("ই-কমার্স কী?", "What is e-commerce?"),
            ans: b("ইন্টারনেটের মাধ্যমে পণ্য বা সেবা কেনাবেচা করাকে ই-কমার্স বলে।", "Buying and selling goods or services over the internet is e-commerce.")},
          {lv: "u", m: 2, q: b("টেলিমেডিসিন গ্রামের মানুষের জন্য উপকারী কেন?", "Why is telemedicine useful for people in villages?"),
            ans: b("গ্রামে সব সময় বিশেষজ্ঞ চিকিৎসক থাকেন না, আর শহরে যেতে সময় ও টাকা লাগে। টেলিমেডিসিনে কাছের হাসপাতাল বা ঘর থেকেই ভিডিও কলে বিশেষজ্ঞের পরামর্শ পাওয়া যায়, তাই সময়, খরচ আর কষ্ট কমে।", "Villages often have no specialist doctors, and getting to town costs time and money. With telemedicine, people get a specialist's advice on video call from a nearby hospital or home, saving time, money and effort."),
            pts: [b("গ্রামে বিশেষজ্ঞের অভাব", "No specialists in villages"), b("সময় ও খরচ বাঁচে", "Saves time and money")]},
          {lv: "a", m: 3, q: b("আইসিটি কীভাবে জরিনা বেগমের ব্যবসা বদলে দিয়েছে, ব্যাখ্যা করো।", "Explain how ICT has changed Jorina Begum's business."),
            ans: b("আগে তিনি শুধু গ্রামের আশপাশের মানুষের কাছে বিক্রি করতে পারতেন। এখন মোবাইলে তোলা ছবি দিয়ে অনলাইন পাতার মাধ্যমে শহরের ক্রেতারাও তাঁর ব্যাগ দেখতে পান, অর্থাৎ ই-কমার্সের মাধ্যমে বাজার বড় হয়েছে। আবার মোবাইল ব্যাংকিংয়ে দূর থেকেই টাকা পাওয়া যায়, ক্রেতার সাথে দেখা করতে হয় না। ফলে তাঁর বিক্রি আর আয় দুটোই বেড়েছে।", "Before, she could only sell to people around her village. Now city buyers see her bags through photos on an online page, so e-commerce has widened her market. Mobile banking lets her get paid from a distance without meeting buyers. So both her sales and her income have grown."),
            pts: [b("আগের সীমিত বাজার", "The small market before"), b("অনলাইন পাতা ও ই-কমার্স", "Online page and e-commerce"), b("মোবাইল ব্যাংকিংয়ে লেনদেন", "Payments by mobile banking")]},
          {lv: "h", m: 4, q: b("জরিনা বেগমের কাছে আসা ফোনকলটি বিশ্লেষণ করো। তাঁর কী করা উচিত বলে তুমি মনে করো?", "Analyse the call Jorina Begum received. What do you think she should do?"),
            ans: [b("কলটি প্রতারণার স্পষ্ট লক্ষণ বহন করে। প্রথমত, মোবাইল ব্যাংকের আসল কর্মী কখনো ফোন করে পিন চান না। দ্বিতীয়ত, \"অ্যাকাউন্ট বন্ধ হয়ে যাবে\" বলে ভয় দেখানো হয়েছে, যাতে তিনি না ভেবে তাড়াহুড়ো করে পিন বলে দেন। পিন বললে প্রতারক তাঁর ব্যবসার সব টাকা তুলে নিতে পারত।", "The call shows clear signs of fraud. First, real mobile bank staff never ring to ask for a PIN. Second, it scares her with \"your account will be closed\" so she rushes into giving the PIN without thinking. With the PIN, the fraudster could take all her business money."),
              b("তাঁর উচিত কোনোভাবেই পিন না বলে ফোন কেটে দেওয়া, নম্বরটা লিখে রাখা আর মোবাইল ব্যাংকের অফিশিয়াল হেল্পলাইনে জানানো। সুমির মতো যারা প্রযুক্তি জানে, তাদের উচিত পরিবারের বড়দের এ বিষয়ে আগেই সচেতন করা, কারণ আইসিটির সুবিধার সাথে ঝুঁকি চেনাও জরুরি।", "She should not give the PIN under any circumstances, hang up, note the number and report it to the mobile bank's official helpline. People like Sumi who know technology should warn older family members in advance, because recognising the risks matters as much as enjoying the benefits.")],
            pts: [b("প্রতারণা শনাক্ত", "Identifies fraud"), b("লক্ষণ: পিন চাওয়া, ভয় দেখানো", "Signs: asking for PIN, scare tactics"), b("সঠিক করণীয়", "What she should do"), b("পরিবারকে সচেতন করা", "Warning the family")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
