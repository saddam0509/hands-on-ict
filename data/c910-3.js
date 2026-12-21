/* Class 9-10, Chapter 3: The internet and the web.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["910-3"] = {
    cls: "910", n: 3, mins: 80,
    title: b("ইন্টারনেট ও ওয়েব পরিচিতি", "The internet and the web"),
    blurb: b("একটা ভিডিও তোমার ফোনে কোন পথে আসে, ভুয়া ওয়েব ঠিকানা কীভাবে চেনো, কাকে বিশ্বাস করবে আর ৪০ জনকে ইমেইল পাঠাতে কেন BCC।", "The route a video takes to your phone, how to spot a fake web address, which source to trust, and why you BCC forty people."),
    outcomes: [
      b("ইন্টারনেট কী আর কীভাবে কাজ করে, ব্যাখ্যা করতে পারবে", "Explain what the internet is and how it works"),
      b("ইন্টারনেটে যুক্ত হওয়ার নানা উপায় আর ব্যান্ডউইডথ বুঝিয়ে বলতে পারবে", "Describe ways of connecting and what bandwidth means"),
      b("ইন্টারনেট আর ওয়েবের পার্থক্য বলতে পারবে", "Tell the internet and the web apart"),
      b("ওয়েব ঠিকানার অংশগুলো চিনে ভুয়া ঠিকানা আলাদা করতে পারবে", "Read the parts of a web address and spot fake ones"),
      b("ঠিকভাবে তথ্য খুঁজে উৎস যাচাই করতে পারবে", "Search well and check sources"),
      b("ইমেইল লিখতে আর CC, BCC ঠিকমতো ব্যবহার করতে পারবে", "Write an email and use CC and BCC properly"),
      b("সামাজিক মাধ্যমে নিজের তথ্য নিরাপদ রাখতে পারবে", "Keep personal information safe on social media")
    ],
    summary: [
      b("ইন্টারনেট হলো সারা পৃথিবীর অসংখ্য নেটওয়ার্ক জুড়ে তৈরি বিশাল নেটওয়ার্ক। আমাদের যুক্ত করে ইন্টারনেট সেবাদাতা (ISP)।", "The internet is a huge network made of countless networks around the world. An internet service provider (ISP) connects us to it."),
      b("ব্যান্ডউইডথ মানে প্রতি সেকেন্ডে কত ডেটা আসা-যাওয়া করতে পারে। মাপা হয় bps, kbps, Mbps এককে।", "Bandwidth is how much data can flow each second, measured in bps, kbps or Mbps."),
      b("ওয়েব হলো ইন্টারনেটের একটা সেবা: ব্রাউজারে খোলা ওয়েবসাইটের জাল। ইমেইল, ভিডিও কলও ইন্টারনেটের সেবা।", "The web is one internet service: the mesh of websites you open in a browser. Email and video calls are other internet services."),
      b("ওয়েব ঠিকানায় প্রথম একক স্ল্যাশের (/) ঠিক আগের অংশটাই আসল ডোমেইন। ওটা দেখেই সাইট চেনো।", "In a web address, the part just before the first single slash (/) is the real domain. Judge the site by that."),
      b("তথ্য নেওয়ার আগে দেখো: কে লিখেছে, কবে লিখেছে, আর অন্য নির্ভরযোগ্য উৎসও একই কথা বলে কি না।", "Before trusting information, check who wrote it, when, and whether other reliable sources agree."),
      b("অনেককে একসাথে ইমেইল করলে BCC ব্যবহার করো, যাতে একজনের ঠিকানা আরেকজন না দেখে।", "When emailing many people at once, use BCC so nobody sees anyone else's address.")
    ],
    teacher: {
      flow: [
        {m: 5, t: b("ডেঙ্গু প্রজেক্টের সার্চ ফলাফল দিয়ে শুরু। কোন ফলাফলে বিশ্বাস, ক্লাসকে ভোট দিতে বলুন।", "Open with the dengue project search results. Let the class vote on which to trust.")},
        {m: 15, t: b("ইন্টারনেট কী, সংযোগের উপায় আর ভিডিওর যাত্রাপথ সাজানোর খেলা।", "What the internet is, ways to connect, and the video's journey ordering game.")},
        {m: 15, t: b("ওয়েব ঠিকানার অংশ, তারপর আসল-ভুয়া ঠিকানা বাছাই। বোর্ডে একটা ঠিকানা লিখে ডান থেকে পড়ে দেখান।", "Parts of a web address, then the real-or-fake sort. Write an address on the board and read the domain from the right.")},
        {m: 10, t: b("ভালোভাবে খোঁজার কৌশল।", "Search techniques.")},
        {m: 15, t: b("ইমেইল, BCC-এর ঘটনা, সামাজিক মাধ্যম আর ডিজিটাল ছাপ।", "Email, the BCC situation, social media and digital footprints.")},
        {m: 20, t: b("বহুনির্বাচনি প্রশ্ন একসাথে, সৃজনশীল প্রশ্ন বাড়ির কাজ।", "MCQs together; the creative question as homework.")}
      ],
      discuss: [
        b("তোমার বাসায় ইন্টারনেট কীভাবে আসে? ব্রডব্যান্ড, মোবাইল ডেটা, নাকি অন্য কিছু?", "How does the internet reach your home? Broadband, mobile data or something else?"),
        b("ফেসবুকে দেখা একটা খবর সত্যি কি না, কীভাবে যাচাই করবে?", "How would you check whether a news story you saw on Facebook is true?"),
        b("আজ যা পোস্ট করছ, দশ বছর পর চাকরির ইন্টারভিউতে কেউ দেখলে কেমন লাগবে?", "How would you feel if an interviewer saw today's post ten years from now?")
      ],
      homework: b("একটা বিষয় বেছে নাও (যেমন বন্যা বা সৌরশক্তি)। তিনটি ভিন্ন ওয়েবসাইট থেকে তথ্য খুঁজে প্রতিটির ডোমেইন, লেখক বা প্রতিষ্ঠান আর লেখার তারিখ লিখে আনো। কোনটা সবচেয়ে নির্ভরযোগ্য মনে হলো, কেন? সাথে সৃজনশীল প্রশ্নটি।", "Pick a topic (such as floods or solar power). Find information on three different websites and note each one's domain, author or organisation and date. Which seems most reliable, and why? Also do the creative question.")
    },
    screens: [
      {id: "search", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("ডেঙ্গু প্রজেক্টের জন্য কোন তথ্য নেবে?", "Which information goes in your dengue project?"),
        p: b("বিজ্ঞান প্রজেক্টের জন্য তুমি লিখলে “ডেঙ্গু থেকে বাঁচার উপায়”। প্রথম তিনটি ফলাফল এরকম:", "For a science project you search “how to avoid dengue”. The first three results look like this:"),
        mock: {type: "table", cols: [b("ফলাফল", "Result"), b("ঠিকানা", "Address"), b("এক নজরে", "At a glance")], rows: [
          [b("নিম পাতার রসে ৩ দিনে ডেঙ্গু শেষ!", "Neem juice cures dengue in 3 days!"), "mysharebd.blogspot.com", b("লেখকের নাম নেই, তারিখ নেই", "No author, no date")],
          [b("ডেঙ্গু প্রতিরোধে করণীয়", "Preventing dengue"), "health.example.gov.bd", b("সরকারি স্বাস্থ্য বিভাগ, গত মাসে হালনাগাদ", "Government health department, updated last month")],
          [b("বিজ্ঞাপন: মশা তাড়ানোর জাদুর যন্ত্র", "Ad: a magic mosquito-repelling gadget"), "best-deal-24.shop", b("বিক্রির বিজ্ঞাপন", "A sales advert")]]},
        q: b("প্রজেক্টে কোনটা থেকে তথ্য নেবে?", "Which will you use for the project?"),
        opts: [
          {t: b("প্রথমটা, সবার ওপরে আছে আর লেখাটা সহজ", "The first one, it's at the top and easy to read"), s: 0,
            res: b("ওপরে থাকা মানেই সঠিক না। লেখক নেই, তারিখ নেই, আর দাবিটা অবিশ্বাস্য। ডেঙ্গুর চিকিৎসা ডাক্তারের পরামর্শে হয়।", "Being at the top doesn't make it right. No author, no date, and an unbelievable claim. Dengue needs a doctor's advice.")},
          {t: b("তিনটা থেকেই কিছু কিছু নিয়ে মিলিয়ে লিখব", "Take a bit from all three"), s: 1,
            res: b("একাধিক উৎস দেখা ভালো অভ্যাস, তবে ভুল উৎস মেশালে প্রজেক্টেও ভুল ঢুকবে। আগে উৎস বাছাই করো।", "Checking several sources is a good habit, but mixing in bad ones puts mistakes in your project. Choose sources first.")},
          {t: b("সরকারি স্বাস্থ্য বিভাগেরটা, আর আরেকটা নির্ভরযোগ্য উৎসে মিলিয়ে দেখব", "The government health department's page, checked against one more reliable source"), s: 2,
            res: b("ঠিক। কে লিখেছে, কবে লিখেছে, আর অন্য নির্ভরযোগ্য উৎস একই কথা বলে কি না, এই তিনটা দেখলেই অনেক ভুল এড়ানো যায়।", "Right. Asking who wrote it, when, and whether another reliable source agrees avoids most mistakes.")}
        ],
        box: {t: b("বিজ্ঞাপন আর অবিশ্বাস্য দাবি থেকে সাবধান। সার্চের প্রথম ফলাফল সবসময় সেরা ফলাফল না।", "Beware of adverts and unbelievable claims. The first search result isn't always the best one.")},
        tnote: b("ঠিকানাগুলো কাল্পনিক। শিক্ষার্থীদের জিজ্ঞেস করুন, প্রথম ফলাফলটা কেন এত ওপরে আসতে পারে।", "The addresses are made up. Ask students why the first result might rank so high.")},

      {id: "net", type: "lesson", tag: b("ইন্টারনেট", "The internet"),
        h: b("নেটওয়ার্কের নেটওয়ার্ক", "A network of networks"),
        p: b("দুই বা তার বেশি কম্পিউটার তার বা তারহীনভাবে যুক্ত হলে তৈরি হয় **নেটওয়ার্ক**। পৃথিবীর লাখো নেটওয়ার্ক যখন একে অন্যের সাথে যুক্ত হয়, তখন সেটাই **ইন্টারনেট**।", "When two or more computers connect, by cable or wirelessly, they form a **network**. When millions of networks around the world connect to each other, that's the **internet**."),
        terms: [
          [b("ইন্টারনেট সেবাদাতা (ISP)", "Internet service provider (ISP)"), b("যে প্রতিষ্ঠান টাকার বিনিময়ে বাসা, অফিস বা ফোনে ইন্টারনেট সংযোগ দেয়। মোবাইল অপারেটরও একধরনের ISP।", "A company that sells internet connections to homes, offices or phones. Mobile operators are ISPs too.")],
          [b("সার্ভার", "Server"), b("যে শক্তিশালী কম্পিউটারে ওয়েবসাইট, ভিডিও বা ইমেইল জমা থাকে আর চাইলে পাঠিয়ে দেয়।", "A powerful computer that stores websites, videos or email and sends them on request.")],
          [b("সাবমেরিন কেবল", "Submarine cable"), b("সমুদ্রের তলা দিয়ে যাওয়া অপটিক্যাল ফাইবার কেবল। বাংলাদেশ কক্সবাজার আর কুয়াকাটায় এমন কেবলে বিশ্বের সাথে যুক্ত, পাশাপাশি স্থলপথের কেবলেও।", "Optical fibre running along the sea floor. Bangladesh connects to the world through such cables at Cox's Bazar and Kuakata, as well as through land cables.")],
          [b("ব্যান্ডউইডথ", "Bandwidth"), b("প্রতি সেকেন্ডে কত ডেটা আসা-যাওয়া করতে পারে। একক bps (বিট প্রতি সেকেন্ড), kbps, Mbps। ২০ Mbps মানে প্রতি সেকেন্ডে ২ কোটি বিট।", "How much data can flow each second. Units are bps (bits per second), kbps and Mbps. 20 Mbps means 20 million bits a second.")]
        ],
        box: {t: b("ব্যান্ডউইডথকে পাইপের মতো ভাবো। পাইপ যত মোটা, একসাথে তত বেশি পানি যায়।", "Think of bandwidth as a pipe. The wider the pipe, the more water flows at once.")}},

      {id: "journey", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("ভিডিওটা তোমার ফোনে কোন পথে এল?", "How did the video reach your phone?"),
        p: b("তুমি একটা ভিডিও চালু করলে। তোমার অনুরোধ সার্ভারে পৌঁছাতে কোন কোন ধাপ পার হয়? ক্রমানুসারে সাজাও।", "You tap play on a video. Which stages does your request pass through to reach the server? Put them in order."),
        steps: [
          b("ফোন থেকে অনুরোধ যায়", "The request leaves your phone"),
          b("বাসার ওয়াই-ফাই রাউটার বা কাছের মোবাইল টাওয়ার", "Your home Wi-Fi router or the nearest mobile tower"),
          b("ইন্টারনেট সেবাদাতার (ISP) নেটওয়ার্ক", "Your internet service provider's (ISP) network"),
          b("দেশ থেকে বাইরে যাওয়ার সাবমেরিন বা স্থলপথের কেবল", "The submarine or land cable out of the country"),
          b("ভিডিও রাখা সার্ভার", "The server holding the video")],
        after: b("ভিডিও আবার ঠিক উল্টো পথে ছোট ছোট টুকরোয় (প্যাকেট) তোমার ফোনে ফেরে। পুরো যাত্রায় লাগে এক সেকেন্ডেরও কম।", "The video comes back the same way in reverse, in small pieces called packets. The whole trip takes less than a second.")},

      {id: "connect", type: "lesson", tag: b("সংযোগের উপায়", "Ways to connect"),
        h: b("ইন্টারনেট কীভাবে তোমার কাছে আসে", "How the internet reaches you"),
        mock: {type: "table", cols: [b("ধরন", "Type"), b("কীভাবে", "How"), b("কোথায় সুবিধা", "Good for")], rows: [
          [b("ব্রডব্যান্ড", "Broadband"), b("তার বা অপটিক্যাল ফাইবারে বাসা-অফিসে", "By cable or optical fibre to homes and offices"), b("দ্রুত, স্থির গতি, মাসিক নির্দিষ্ট বিল", "Fast, steady speed, a fixed monthly bill")],
          [b("মোবাইল ডেটা", "Mobile data"), b("মোবাইল টাওয়ার থেকে তারহীন, 4G বা 5G", "Wireless from mobile towers, 4G or 5G"), b("যেখানে খুশি, তবে ডেটা প্যাক লাগে", "Anywhere, but you need a data pack")],
          [b("ওয়াই-ফাই", "Wi-Fi"), b("রাউটার থেকে কাছাকাছি যন্ত্রে তারহীন", "Wireless from a router to nearby devices"), b("এক সংযোগ অনেক যন্ত্রে ভাগ", "One connection shared by many devices")],
          [b("স্যাটেলাইট", "Satellite"), b("মহাকাশের উপগ্রহ থেকে", "From satellites in space"), b("দুর্গম এলাকা, দ্বীপ বা জাহাজ", "Remote areas, islands or ships")]]},
        box: {t: b("পাবলিক ওয়াই-ফাইতে (যেমন রেস্তোরাঁ বা স্টেশনে) ব্যাংক বা মোবাইল ওয়ালেটের লেনদেন না করাই নিরাপদ।", "It's safest not to do bank or mobile-wallet transactions on public Wi-Fi, such as in restaurants or stations.")}},

      {id: "web", type: "lesson", tag: b("ওয়েব", "The web"),
        h: b("ইন্টারনেট আর ওয়েব কি একই জিনিস?", "Are the internet and the web the same thing?"),
        p: b("না। ইন্টারনেট হলো রাস্তা, আর **ওয়েব (WWW)** সেই রাস্তায় চলা একটা সেবা: অসংখ্য ওয়েবসাইট আর পাতা, যা লিংকে লিংকে জোড়া। ইমেইল, ভিডিও কল আর অনলাইন গেমও ইন্টারনেটের সেবা, কিন্তু সেগুলো ওয়েব নয়।", "No. The internet is the road, and the **web (WWW)** is one service that travels on it: countless websites and pages joined by links. Email, video calls and online games are internet services too, but they aren't the web."),
        terms: [
          [b("ওয়েব ব্রাউজার", "Web browser"), b("যে সফটওয়্যারে ওয়েবসাইট খোলো, যেমন Chrome, Firefox, Edge।", "The software you open websites in, such as Chrome, Firefox and Edge.")],
          [b("সার্চ ইঞ্জিন", "Search engine"), b("যে ওয়েবসাইট অন্য ওয়েবসাইটের তথ্য খুঁজে দেয়, যেমন Google, Bing।", "A website that finds information on other websites, such as Google and Bing.")],
          [b("URL বা ওয়েব ঠিকানা", "URL or web address"), b("প্রতিটি ওয়েবপাতার নিজস্ব ঠিকানা।", "Every web page's own address.")]
        ],
        box: {t: b("ব্রাউজার আর সার্চ ইঞ্জিন এক জিনিস না। ব্রাউজার জানালা, সার্চ ইঞ্জিন সেই জানালা দিয়ে দেখা একটা ওয়েবসাইট।", "A browser and a search engine aren't the same. The browser is the window; the search engine is one website you see through it.")}},

      {id: "url", type: "lesson", tag: b("ওয়েব ঠিকানা", "Web addresses"),
        h: b("একটা ওয়েব ঠিকানা ভেঙে দেখো", "Take a web address apart"),
        mock: {type: "table", cols: [b("অংশ", "Part"), b("উদাহরণ", "Example"), b("মানে", "Meaning")], rows: [
          [b("প্রোটোকল", "Protocol"), "https://", b("s মানে secure: তথ্য তালাবদ্ধ হয়ে যায়", "s means secure: data travels locked")],
          [b("সাবডোমেইন", "Subdomain"), "www.", b("সাইটের একটা ভাগ", "A section of the site")],
          [b("ডোমেইন", "Domain"), "takapay.com.bd", b("সাইটের আসল নাম, এটাই সবচেয়ে জরুরি", "The site's real name, the most important part")],
          [b("পাথ", "Path"), "/help/pin", b("সাইটের ভেতরে কোন পাতা", "Which page inside the site")]]},
        box: {t: b("আসল সাইট চিনতে প্রথম একক স্ল্যাশের (/) ঠিক আগের অংশটা দেখো। `takapay.com.bd.login-now.top` এর আসল ডোমেইন `login-now.top`, টাকাপে না।", "To spot the real site, look at the part just before the first single slash (/). The real domain of `takapay.com.bd.login-now.top` is `login-now.top`, not TakaPay.")},
        tnote: b("টাকাপে একটি কাল্পনিক নাম। বোর্ডে কয়েকটা ঠিকানা লিখে শিক্ষার্থীদের দিয়ে ডোমেইনের নিচে দাগ টানান।", "TakaPay is a made-up name. Write a few addresses on the board and have students underline the domain.")},

      {id: "urlSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("আসল সাইট, নাকি ভুয়া?", "Real site, or fake?"),
        p: b("টাকাপে নামের ওয়ালেটের আসল সাইট `takapay.com.bd`। নিচের কোন ঠিকানা আসলে টাকাপের?", "The real site of the TakaPay wallet is `takapay.com.bd`. Which of these addresses really belong to TakaPay?"),
        buckets: [b("আসল টাকাপে", "Really TakaPay"), b("ভুয়া", "Fake")],
        items: [
          {t: "`https://www.takapay.com.bd/login`", b: 0},
          {t: "`https://help.takapay.com.bd`", b: 0, why: b("help শুধু একটা ভাগ। আসল ডোমেইন এখনো takapay.com.bd।", "help is just a section. The real domain is still takapay.com.bd.")},
          {t: "`https://takapay.com.bd.secure-verify.top`", b: 1, why: b("প্রথম স্ল্যাশের আগের শেষ অংশ secure-verify.top, তাই এটা অন্য কারো সাইট।", "The last part before the first slash is secure-verify.top, so it's someone else's site.")},
          {t: "`https://tákapay.com.bd`", b: 1, why: b("a-এর ওপরে ছোট্ট দাগ। দেখতে প্রায় একই, কিন্তু আলাদা ঠিকানা।", "There's a tiny mark over the a. It looks almost the same, but it's a different address.")},
          {t: "`http://takapay-bonus.xyz/claim`", b: 1, why: b("বোনাসের লোভ, অচেনা ডোমেইন আর https নেই।", "A bonus lure, an unknown domain and no https.")},
          {t: "`https://www.takapay.com.bd/offers`", b: 0}
        ]},

      {id: "searchTips", type: "lesson", tag: b("খোঁজার কৌশল", "Search skills"),
        h: b("ঠিক জিনিসটা দ্রুত খুঁজে পাওয়া", "Finding the right thing fast"),
        pts: [
          b("**মূল শব্দ লেখো, পুরো বাক্য না।** “আমি কীভাবে ডেঙ্গু থেকে বাঁচব” এর বদলে “ডেঙ্গু প্রতিরোধ”।", "**Type key words, not a whole sentence.** Instead of “how can I stay safe from dengue”, try “dengue prevention”."),
          b("**হুবহু খুঁজতে উদ্ধৃতিচিহ্ন:** \"সৌর প্যানেল\" লিখলে শব্দ দুটো পাশাপাশি আছে এমন পাতা আসবে।", "**Quote marks for an exact phrase:** \"solar panel\" finds pages with the two words side by side."),
          b("**নির্দিষ্ট ধরনের সাইটে:** `ডেঙ্গু site:gov.bd` লিখলে শুধু সরকারি সাইটে খুঁজবে।", "**Search one kind of site:** `dengue site:gov.bd` searches only government sites."),
          b("**বাদ দিতে বিয়োগচিহ্ন:** `জাগুয়ার -গাড়ি` লিখলে গাড়ির ফলাফল বাদ যাবে।", "**Leave things out with a minus:** `jaguar -car` drops the car results."),
          b("**তারিখ দেখো।** পুরোনো তথ্য এখন আর ঠিক নাও থাকতে পারে।", "**Check the date.** Old information may no longer be right.")
        ], ordered: true,
        box: {t: b("যে লেখা পড়ে খুব রাগ, ভয় বা অবাক লাগে, শেয়ার করার আগে আরেকটা নির্ভরযোগ্য উৎসে মিলিয়ে নাও। গুজব এভাবেই ছড়ায়।", "If something makes you very angry, scared or amazed, check it against another reliable source before sharing. That's how rumours spread.")}},

      {id: "email", type: "lesson", tag: b("ইমেইল", "Email"),
        h: b("ইমেইলের ঘরগুলো", "The parts of an email"),
        p: b("ইমেইল ঠিকানার দুই অংশ, মাঝে @: `rafsan.class9@example.com` এ @-এর আগে ব্যবহারকারীর নাম, পরে ইমেইল সেবার ডোমেইন।", "An email address has two parts with @ between them: in `rafsan.class9@example.com`, the user name comes before @ and the mail service's domain after."),
        terms: [
          [b("To", "To"), b("মূল প্রাপক, যার কাছে চিঠিটা আসলে লেখা।", "The main recipient, the person you're actually writing to.")],
          [b("CC", "CC"), b("যাকে জানিয়ে রাখছ। সবাই সবার ঠিকানা দেখতে পায়।", "People you're keeping informed. Everyone sees everyone's address.")],
          [b("BCC", "BCC"), b("গোপন কপি। প্রাপকরা একে অন্যের ঠিকানা দেখতে পায় না।", "A hidden copy. Recipients can't see each other's addresses.")],
          [b("বিষয় (Subject)", "Subject"), b("এক লাইনে চিঠির মূল কথা, যেমন “বিজ্ঞান প্রজেক্ট জমা, নবম ক, রোল ১২”।", "The point of the email in one line, such as “Science project submission, Class 9A, roll 12”.")],
          [b("সংযুক্তি (Attachment)", "Attachment"), b("ইমেইলের সাথে পাঠানো ফাইল, যেমন ছবি বা PDF।", "A file sent with the email, such as a photo or PDF.")]
        ],
        box: {t: b("শিক্ষককে ইমেইলে সম্বোধন দিয়ে শুরু করো, পরিষ্কার করে বলো কী চাও, আর শেষে নিজের নাম, শ্রেণি আর রোল লেখো।", "When emailing a teacher, start with a greeting, say clearly what you need, and end with your name, class and roll number.")}},

      {id: "bcc", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("৪০ জন অভিভাবককে এক ইমেইল", "One email to forty parents"),
        p: b("ক্লাস টিচার তোমাকে বললেন বিজ্ঞান মেলার নোটিশটা ক্লাসের ৪০ জন অভিভাবকের ইমেইলে পাঠিয়ে দিতে।", "Your class teacher asks you to email the science fair notice to the class's forty parents."),
        q: b("ঠিকানাগুলো কোথায় বসাবে?", "Where do you put the addresses?"),
        opts: [
          {t: b("৪০টা ঠিকানাই To-তে", "All forty addresses in To"), s: 0,
            res: b("এতে সবাই সবার ঠিকানা দেখবে, আর কেউ “Reply all” চাপলে ৪০ জনের কাছেই উত্তর যাবে। ঠিকানা অপরিচিতের হাতেও পড়তে পারে।", "Everyone will see everyone's address, and if someone hits “Reply all”, all forty get the reply. Addresses could also reach strangers.")},
          {t: b("একজন একজন করে ৪০টা আলাদা ইমেইল", "Forty separate emails, one by one"), s: 1,
            res: b("গোপনীয়তা থাকে, কিন্তু অনেক সময় লাগে আর ভুল হওয়ার সুযোগ বাড়ে।", "It keeps addresses private, but it takes ages and mistakes creep in.")},
          {t: b("To-তে শিক্ষকের নিজের ঠিকানা, আর ৪০ জন অভিভাবক BCC-তে", "The teacher's own address in To and the forty parents in BCC"), s: 2,
            res: b("একদম ঠিক। সবাই নোটিশ পাবে, কিন্তু কেউ অন্যের ঠিকানা দেখবে না। কেউ উত্তর দিলে তা শুধু শিক্ষকের কাছে যাবে।", "Exactly right. Everyone gets the notice, but nobody sees anyone else's address. Any reply goes only to the teacher.")}
        ],
        box: {t: b("অন্যের ইমেইল ঠিকানা আর ফোন নম্বরও ব্যক্তিগত তথ্য। ছড়ানোর আগে ভাবো।", "Other people's email addresses and phone numbers are personal information too. Think before spreading them.")}},

      {id: "social", type: "lesson", tag: b("সামাজিক মাধ্যম", "Social media"),
        h: b("যা পোস্ট করো, তা থেকে যায়", "What you post stays"),
        p: b("ফেসবুক, ইউটিউব বা মেসেজিং অ্যাপে বন্ধুদের সাথে যোগাযোগ, শেখা আর নিজের কাজ দেখানো সহজ। কিন্তু অনলাইনে যা করো, তার একটা ছাপ থেকে যায়। একে বলে **ডিজিটাল ফুটপ্রিন্ট**। মুছে দিলেও কেউ আগেই স্ক্রিনশট নিয়ে রাখতে পারে।", "Facebook, YouTube and messaging apps make it easy to stay in touch, learn and show your work. But everything you do online leaves a trace, called a **digital footprint**. Even if you delete something, someone may already have a screenshot."),
        pts: [
          b("প্রোফাইল **শুধু বন্ধুদের জন্য** রাখো।", "Keep your profile **friends only**."),
          b("**বাসার ঠিকানা, ফোন নম্বর, স্কুলের রুটিন** প্রকাশ্যে দিয়ো না।", "Don't post your **home address, phone number or school timetable** publicly."),
          b("বেড়াতে গেলে **ফিরে এসে** ছবি দাও, তখন নয়।", "Post holiday photos **after you're back**, not while you're away."),
          b("অচেনা কারো সাথে **একা দেখা করবে না**, অনলাইনে যতই ভালো লাগুক।", "**Never meet someone you only know online on your own**, however nice they seem.")
        ]},

      {id: "postSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("পোস্ট করা যায়, নাকি নিজের কাছে রাখো?", "Fine to post, or keep it private?"),
        p: b("প্রতিটি জিনিস কোন দলে যাবে?", "Which group does each one go in?"),
        buckets: [b("পোস্ট করা যায়", "Fine to post"), b("নিজের কাছে রাখো", "Keep private")],
        items: [
          {t: b("বিজ্ঞান মেলায় নিজের প্রজেক্টের ছবি", "A photo of your science fair project"), b: 0},
          {t: b("বাসার পুরো ঠিকানা", "Your full home address"), b: 1},
          {t: b("“পুরো পরিবার এক সপ্তাহের জন্য কক্সবাজারে, বাসা খালি!”", "“Whole family in Cox's Bazar for a week, house empty!”"), b: 1, why: b("বাসা খালি থাকার খবর চোরের জন্য দাওয়াত।", "Announcing an empty house is an invitation to burglars.")},
          {t: b("নিজের আঁকা একটা ছবি", "A drawing you made"), b: 0},
          {t: b("এইমাত্র আসা OTP-র স্ক্রিনশট", "A screenshot of an OTP that just arrived"), b: 1},
          {t: b("সবার ফোন নম্বরসহ ক্লাসের তালিকা", "The class list with everyone's phone numbers"), b: 1, why: b("এটা অন্যদের ব্যক্তিগত তথ্য, তাদের অনুমতি ছাড়া দেওয়া যায় না।", "That's other people's personal information, and it can't go out without their permission.")},
          {t: b("বইমেলায় কেনা প্রিয় বইয়ের রিভিউ", "A review of a favourite book from the book fair"), b: 0}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("ISP-এর পূর্ণরূপ কী?", "What does ISP stand for?"),
            o: ["Internet Service Provider", "Internal System Program", "Internet Speed Protocol", "Information Service Point"], a: 0,
            why: b("ইন্টারনেট সেবাদাতা প্রতিষ্ঠান।", "The company that provides internet service.")},
          {q: b("ব্যান্ডউইডথ কোন এককে মাপা হয়?", "Bandwidth is measured in:"),
            o: ["Mbps", "GB", "GHz", "dpi"], a: 0, why: b("bps মানে বিট প্রতি সেকেন্ড।", "bps means bits per second.")},
          {q: b("`https://www.shop.com.bd/cart` ঠিকানায় ডোমেইন কোনটি?", "In `https://www.shop.com.bd/cart`, what is the domain?"),
            o: ["https", "www", "shop.com.bd", "/cart"], a: 2, why: b("প্রথম একক স্ল্যাশের আগের মূল অংশটাই ডোমেইন।", "The main part before the first single slash is the domain.")},
          {q: b("ইমেইলে প্রাপকদের ঠিকানা একে অন্যের কাছে গোপন রাখতে কোনটি ব্যবহার করবে?", "To keep recipients' addresses hidden from each other, use:"),
            o: ["To", "CC", "BCC", "Subject"], a: 2, why: b("BCC মানে blind carbon copy, গোপন কপি।", "BCC means blind carbon copy.")},
          {q: b("সমুদ্রের তলা দিয়ে দেশগুলোকে ইন্টারনেটে যুক্ত করে কোনটি?", "What connects countries to the internet along the sea floor?"),
            o: [b("মোবাইল টাওয়ার", "Mobile towers"), b("সাবমেরিন কেবল", "Submarine cable"), b("ওয়াই-ফাই রাউটার", "Wi-Fi router"), b("ব্লুটুথ", "Bluetooth")], a: 1,
            why: b("সাবমেরিন মানে সমুদ্রের নিচে।", "Submarine means under the sea.")},
          {q: b("ইন্টারনেট ও ওয়েব সম্পর্কে—", "About the internet and the web:"),
            st: [b("ওয়েব ইন্টারনেটের একটি সেবা", "the web is one service of the internet"), b("ইমেইল ইন্টারনেটের সেবা", "email is an internet service"), b("ইন্টারনেট আর ওয়েব একই জিনিস", "the internet and the web are the same thing")],
            o: I2, a: 0, why: b("ইন্টারনেট রাস্তা, ওয়েব সেই রাস্তায় চলা একটা সেবা। তাই iii ভুল।", "The internet is the road and the web one service on it, so iii is wrong.")},
          {q: b("সামাজিক মাধ্যমে নিরাপদ থাকতে—", "To stay safe on social media:"),
            st: [b("প্রোফাইল শুধু বন্ধুদের জন্য রাখা", "keep your profile friends only"), b("বাসার ঠিকানা প্রকাশ্যে না দেওয়া", "don't post your home address publicly"), b("বেড়াতে গিয়ে সাথে সাথে বাসা খালির খবর দেওয়া", "announce your empty house while you're away")],
            o: I2, a: 0, why: b("বাসা খালির খবর দিলে চুরির ঝুঁকি বাড়ে।", "Announcing an empty house raises the risk of burglary.")},
          {q: b("সার্চ ইঞ্জিনে শুধু সরকারি সাইটে খুঁজতে কী লিখবে?", "What do you type to search only government sites?"),
            o: ["\"gov.bd\"", "site:gov.bd", "-gov.bd", "gov.bd?"], a: 1, why: b("site: লিখে নির্দিষ্ট ধরনের সাইটে খোঁজা যায়।", "site: limits the search to one kind of site.")}
        ],
        tnote: b("প্রজেক্টরে একটা করে প্রশ্ন দেখান। ক্লাস আঙুল তুলে উত্তর দেবে: ক হলে এক আঙুল, খ হলে দুই, গ হলে তিন, ঘ হলে চার।", "Show one question at a time and let the class answer by holding up fingers: one for ক, two for খ, three for গ, four for ঘ.")},

      {id: "cq", type: "cq", h: b("রাফসানের প্রজেক্ট", "Rafsan's project"),
        stem: [b("রাফসানদের স্কুলে ২০ Mbps গতির ব্রডব্যান্ড সংযোগ আছে। ক্লাস টিচার বিজ্ঞান মেলার নোটিশ ৪০ জন অভিভাবককে ইমেইলে পাঠাবেন। এদিকে রাফসান ডেঙ্গু নিয়ে প্রজেক্টের তথ্য খুঁজতে গিয়ে দেখল, লেখকের নাম ছাড়া একটা ব্লগে লেখা “নিম পাতার রসে ৩ দিনে ডেঙ্গু সারে”, আর সরকারি স্বাস্থ্য বিভাগের ওয়েবসাইটে আছে ডেঙ্গু প্রতিরোধের নির্দেশনা, গত মাসে হালনাগাদ করা।",
          "Rafsan's school has a 20 Mbps broadband connection. The class teacher will email the science fair notice to forty parents. Meanwhile, researching dengue for his project, Rafsan finds a blog with no author's name claiming “neem juice cures dengue in 3 days”, and a government health department website with dengue prevention guidance, updated last month.")],
        parts: [
          {lv: "k", m: 1, q: b("ISP কী?", "What is an ISP?"),
            ans: b("যে প্রতিষ্ঠান টাকার বিনিময়ে ইন্টারনেট সংযোগ দেয়, তাকে ইন্টারনেট সেবাদাতা বা ISP বলে।", "A company that sells internet connections is an internet service provider, or ISP.")},
          {lv: "u", m: 2, q: b("স্কুলের সংযোগ “২০ Mbps” বলতে কী বোঝায়? ব্যাখ্যা করো।", "What does the school's “20 Mbps” connection mean? Explain."),
            ans: b("Mbps হলো ব্যান্ডউইডথের একক, মানে মেগাবিট প্রতি সেকেন্ড। ২০ Mbps মানে এই সংযোগে প্রতি সেকেন্ডে সর্বোচ্চ প্রায় ২ কোটি বিট ডেটা আসা-যাওয়া করতে পারে। গতি যত বেশি, ভিডিও বা ফাইল তত দ্রুত আসে।", "Mbps is a unit of bandwidth, megabits per second. 20 Mbps means the connection can carry up to about 20 million bits of data each second. The higher it is, the faster videos and files arrive."),
            pts: [b("Mbps ব্যান্ডউইডথের একক", "Mbps is a unit of bandwidth"), b("প্রতি সেকেন্ডে ডেটার পরিমাণ ব্যাখ্যা", "Explains data per second")]},
          {lv: "a", m: 3, q: b("অভিভাবকদের ঠিকানা গোপন রেখে শিক্ষক কীভাবে নোটিশটি পাঠাবেন? ধাপগুলো লেখো।", "How should the teacher send the notice while keeping parents' addresses private? Write the steps."),
            ans: [b("১. নতুন ইমেইল খুলবেন। ২. To ঘরে নিজের ঠিকানা লিখবেন। ৩. BCC ঘরে ৪০ জন অভিভাবকের ঠিকানা বসাবেন। ৪. Subject-এ লিখবেন “বিজ্ঞান মেলার নোটিশ”।", "1. Open a new email. 2. Put their own address in To. 3. Put the forty parents' addresses in BCC. 4. Write “Science fair notice” as the subject."),
              b("৫. নোটিশের ফাইল সংযুক্ত করে মূল বার্তা লিখে পাঠাবেন। BCC-তে থাকায় কেউ অন্যের ঠিকানা দেখবে না, আর উত্তর শুধু শিক্ষকের কাছে আসবে।", "5. Attach the notice file, write the message and send. Because they're in BCC, nobody sees anyone else's address, and replies come only to the teacher.")],
            pts: [b("To-তে নিজের ঠিকানা", "Own address in To"), b("BCC-তে অভিভাবকরা", "Parents in BCC"), b("বিষয়, সংযুক্তি ও কারণ ব্যাখ্যা", "Subject, attachment and the reason")]},
          {lv: "h", m: 4, q: b("রাফসানের প্রজেক্টে কোন উৎসের তথ্য নেওয়া উচিত? যুক্তিসহ বিশ্লেষণ করো।", "Which source should Rafsan use for his project? Analyse with reasons."),
            ans: [b("রাফসানের উচিত সরকারি স্বাস্থ্য বিভাগের ওয়েবসাইটের তথ্য নেওয়া। প্রথমত, এর পেছনে একটা দায়িত্বশীল প্রতিষ্ঠান আছে, আর ঠিকানা দেখে সরকারি সাইট চেনা যায়। দ্বিতীয়ত, তথ্যটা গত মাসে হালনাগাদ, তাই সাম্প্রতিক।", "Rafsan should use the government health department's website. First, a responsible organisation stands behind it, and its address shows it's a government site. Second, it was updated last month, so it's current."),
              b("অন্যদিকে ব্লগে লেখকের নাম নেই, আর “৩ দিনে ডেঙ্গু সারে” দাবিটা অবিশ্বাস্য ও ক্ষতিকর হতে পারে, কারণ এতে কেউ ডাক্তার দেখাতে দেরি করতে পারে। তবু রাফসান আরেকটা নির্ভরযোগ্য উৎসে মিলিয়ে নিলে আরও ভালো। তাই সরকারি উৎসটিই সঠিক পছন্দ।", "The blog, by contrast, has no author, and the “cures dengue in 3 days” claim is unbelievable and could be harmful, because someone might delay seeing a doctor. Checking against one more reliable source would be even better. So the government source is the right choice.")],
            pts: [b("সঠিক উৎস বাছাই", "Picks the right source"), b("লেখক/প্রতিষ্ঠান ও তারিখের যুক্তি", "Reasons: author/organisation and date"), b("ব্লগের সমস্যা ও ক্ষতি", "The blog's problems and harm"), b("আরেক উৎসে মিলিয়ে নেওয়া ও সিদ্ধান্ত", "Cross-checking and a conclusion")]}
        ],
        tnote: b("সৃজনশীল প্রশ্নের নম্বর বিভাজন: জ্ঞান ১, অনুধাবন ২, প্রয়োগ ৩, উচ্চতর দক্ষতা ৪। শিক্ষার্থীরা নিজের উত্তর লিখে নমুনা উত্তরের সাথে মিলিয়ে নিজে নম্বর দেবে।", "Marks: knowledge 1, understanding 2, application 3, higher skills 4. Students write their own answer, compare it with the model answer and mark themselves.")},

      {id: "end", type: "end"}
    ]
  };
})();
