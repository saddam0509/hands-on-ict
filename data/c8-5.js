/* Class 8, Chapter 5: The internet in study and daily life.
   2027 additions (Gmail in place of Yahoo, email basics) built from news reports of the book's plan; check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["8-5"] = {
    cls: "8", n: 5, mins: 95,
    title: b("শিক্ষা ও দৈনন্দিন জীবনে ইন্টারনেটের ব্যবহার", "The internet in study and daily life"),
    blurb: b("অনলাইন ক্লাস আর ভিডিও কনফারেন্স, জিমেইলে ইমেইল লেখা, ক্লাউডে ফাইল রাখা ও ভাগ করা, সামাজিক মাধ্যমের ভালো-মন্দ, অনলাইনে কেনাকাটায় সাবধানতা, আর পর্দার সময়ের ভারসাম্য।", "Online classes and video calls, writing email in Gmail, storing and sharing files in the cloud, the good and bad of social media, shopping online safely, and balancing screen time."),
    outcomes: [
      b("ভিডিও কনফারেন্সে অংশ নেওয়ার নিয়ম মানতে পারবে", "Follow good practice in video meetings"),
      b("ক্লাউড স্টোরেজে ফাইল রাখা ও ভাগ করার সুবিধা বলতে পারবে", "Explain the benefits of storing and sharing files in the cloud"),
      b("সামাজিক মাধ্যমের সুবিধা ও ঝুঁকি তুলনা করতে পারবে", "Compare the benefits and risks of social media"),
      b("অনলাইনে কেনাকাটার সময় নিরাপদ থাকতে পারবে", "Stay safe when shopping online"),
      b("পর্দার সময় আর বাস্তব জীবনের ভারসাম্য রাখতে পারবে", "Balance screen time with offline life"),
      b("জিমেইলে ঠিকভাবে ইমেইল লিখে ফাইল সংযুক্ত করে পাঠাতে পারবে", "Write and send an email with an attachment in Gmail")
    ],
    summary: [
      b("ভিডিও কনফারেন্সে দূরের মানুষেরা একসাথে দেখা আর কথা বলতে পারে; অনলাইন ক্লাস এভাবেই হয়।", "Video conferencing lets people far apart see and talk together; online classes work this way."),
      b("ক্লাউড স্টোরেজে ফাইল ইন্টারনেটে রাখা থাকে, যেকোনো যন্ত্র থেকে খোলা আর অন্যের সাথে ভাগ করা যায়। ভাগ করার সময় কে দেখতে পাবে, তা ঠিক করে দিতে হয়।", "Cloud storage keeps files online, to open from any device and share with others. When sharing, choose carefully who can see them."),
      b("সামাজিক মাধ্যম যোগাযোগ আর শেখায় সাহায্য করে, কিন্তু গুজব, হয়রানি, গোপনীয়তার ঝুঁকি আর আসক্তিও আনে।", "Social media helps people connect and learn, but also brings rumours, harassment, privacy risks and overuse."),
      b("অনলাইনে কেনার আগে বিক্রেতার পরিচয় আর অন্য ক্রেতার মতামত দেখা, আর সম্ভব হলে পণ্য হাতে পেয়ে টাকা দেওয়া নিরাপদ।", "Before buying online, check who the seller is and what other buyers say, and pay on delivery where possible."),
      b("পর্দার বাইরে খেলাধুলা, ঘুম আর পরিবারের সাথে সময়ও সমান জরুরি।", "Time off screens, for play, sleep and family, matters just as much."),
      b("ইমেইল ঠিকানায় নাম@সেবা থাকে। To মূল প্রাপক, Cc জানিয়ে রাখা, Bcc লুকানো কপি; সাবজেক্ট পরিষ্কার রাখতে হয়, আর ফাইল যায় অ্যাটাচমেন্টে।", "An email address is name@service. To is the main recipient, Cc keeps someone informed, Bcc is a hidden copy; the subject should be clear, and files go as attachments.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: দলের প্রকল্প, সদস্যরা আলাদা জায়গায়।", "First question: a group project with members in different places.")},
        {m: 12, t: b("ভিডিও কনফারেন্স আর তার আদবকেতা; বাছাই খেলা।", "Video conferencing and its etiquette; the sorting game.")},
        {m: 10, t: b("ক্লাউড স্টোরেজ আর ফাইল ভাগ করা; সিদ্ধান্তের প্রশ্ন।", "Cloud storage and sharing files; the decision question.")},
        {m: 10, t: b("সামাজিক মাধ্যম আর অনলাইন কেনাকাটা।", "Social media and online shopping.")},
        {m: 10, t: b("পর্দার সময়ের ভারসাম্য; শিক্ষার্থীরা নিজের দিনের রুটিন বলুক।", "Balancing screen time; let students describe their own daily routines.")},
        {m: 13, t: b("জিমেইল: বোর্ডে একটা ইমেইলের ছক এঁকে To, Cc, Bcc, সাবজেক্ট আর অ্যাটাচমেন্ট দেখান। শিক্ষার্থীরা খাতায় শিক্ষককে একটা ছুটির ইমেইল লিখুক। তারপর ইমেইলের রেস।", "Gmail: draw an email layout on the board showing To, Cc, Bcc, subject and attachment. Students write a leave request email to the teacher in their notebooks. Then the email race.")},
        {m: 32, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("অনলাইন ক্লাস আর সামনাসামনি ক্লাসের মধ্যে তোমার কোনটা ভালো লাগে? কেন?", "Do you prefer online or face-to-face classes? Why?"),
        b("সামাজিক মাধ্যমে কোন কোন তথ্য কখনো দেওয়া উচিত নয়?", "What should you never share on social media?"),
        b("দিনে কতক্ষণ পর্দায় থাকা তোমার কাছে ঠিক মনে হয়?", "How much screen time a day seems right to you?")
      ],
      homework: b("দুই দিন ধরে খেয়াল রাখো কতক্ষণ ফোন, টিভি বা কম্পিউটারের পর্দায় কাটালে, আর তার কতটা পড়াশোনায়। একটা ছোট টেবিল বানিয়ে লেখো, আর পরের সপ্তাহে কী বদলাবে, তা-ও লেখো।", "For two days, track how long you spend on phone, TV or computer screens, and how much of it was study. Make a small table, and write what you'll change next week.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ছুটিতে দলের প্রকল্প", "A group project over the holidays"),
        p: b("ঈদের ছুটিতে চার বন্ধুকে একটা দলগত প্রকল্প জমা দিতে হবে। কিন্তু একজন গেছে গ্রামের বাড়ি সিলেটে, একজন খুলনায়, বাকি দুজন ঢাকায়।", "Over the Eid holidays, four friends must hand in a group project. But one has gone home to Sylhet, one is in Khulna, and two are in Dhaka."),
        q: b("ছুটির মধ্যেই কীভাবে একসাথে কাজ করা যায়?", "How can they work together during the holidays?"),
        opts: [
          {t: b("ছুটি শেষে স্কুলে এসে একদিনে সব করা", "Do it all in one day after the holidays"), s: 0,
            res: b("এক দিনে তাড়াহুড়ো করে করলে কাজের মান খারাপ হবে।", "Rushing it in a day will hurt the quality.")},
          {t: b("প্রত্যেকে নিজের অংশ লিখে পরে কাগজ জোড়া দেওয়া", "Each writes their part and they staple the pages later"), s: 1,
            res: b("কাজ হবে, কিন্তু কেউ কারও লেখা দেখতে পারবে না, তাই অংশগুলো মিলবে না।", "It works, but nobody sees the others' writing, so the parts won't fit together.")},
          {t: b("ভিডিও কলে আলোচনা করে ক্লাউডের একটা ডকুমেন্টে সবাই মিলে লেখা", "Discuss on a video call and write together in one cloud document"), s: 2,
            res: b("ঠিক। ভিডিও কলে মুখোমুখি আলোচনা হয়, আর ক্লাউডের ডকুমেন্টে সবাই একই ফাইলে একসাথে লিখতে পারে। আজ পড়াশোনা আর দৈনন্দিন জীবনে ইন্টারনেটের এমন ব্যবহার শিখবে।", "Right. A video call lets them talk face to face, and a cloud document lets everyone write in the same file at once. Today you'll learn uses like these for study and everyday life.")}
        ]},

      {id: "video", type: "lesson", tag: b("ভিডিও কনফারেন্স", "Video conferencing"),
        h: b("দূরে থেকেও মুখোমুখি", "Face to face from far away"),
        p: b("ভিডিও কনফারেন্সে ক্যামেরা, মাইক্রোফোন আর ইন্টারনেট দিয়ে অনেকে একসাথে দেখা আর কথা বলতে পারেন। অনলাইন ক্লাস, অফিসের মিটিং আর বিদেশের আত্মীয়ের সাথে আড্ডা, সবই এভাবে হয়।", "With a camera, microphone and internet, many people can see and talk together in a video conference. Online classes, office meetings and chats with relatives abroad all work this way."),
        terms: [
          [b("সময়মতো যোগ দাও", "Join on time"), b("ক্লাস শুরুর আগেই সংযোগ, ক্যামেরা আর মাইক্রোফোন পরীক্ষা করো।", "Check your connection, camera and mic before class starts.")],
          [b("মাইক বন্ধ রাখো", "Keep your mic muted"), b("কথা না বললে মাইক বন্ধ রাখো, যাতে পেছনের শব্দ না যায়।", "Mute when you're not speaking, so background noise stays out.")],
          [b("হাত তোলো", "Raise your hand"), b("কথা বলার আগে হাত তোলার বোতাম চাপো বা চ্যাটে লেখো।", "Use the raise-hand button or the chat before speaking.")],
          [b("শান্ত জায়গা", "A quiet spot"), b("ভালো আলোয়, শান্ত জায়গায় বসো।", "Sit somewhere quiet and well lit.")],
          [b("লিংক গোপন রাখো", "Keep the link private"), b("ক্লাসের লিংক অচেনা কাউকে দিয়ো না।", "Don't share the class link with strangers.")]
        ]},

      {id: "netiSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("অনলাইন ক্লাসে ঠিক, নাকি ঠিক না?", "Good or bad in an online class?"),
        buckets: [b("ঠিক", "Good"), b("ঠিক না", "Not good")],
        items: [
          {t: b("কথা না বললে মাইক বন্ধ রাখা", "Muting when not speaking"), b: 0},
          {t: b("ক্লাসের লিংক সামাজিক মাধ্যমে পোস্ট করা", "Posting the class link on social media"), b: 1},
          {t: b("প্রশ্ন থাকলে হাত তোলার বোতাম চাপা", "Pressing raise-hand to ask a question"), b: 0},
          {t: b("ক্লাস চলার সময় পাশে গেম খেলা", "Playing a game during class"), b: 1},
          {t: b("অন্যদের অনুমতি ছাড়া ক্লাসের ভিডিও রেকর্ড করে ছড়ানো", "Recording the class and spreading it without permission"), b: 1},
          {t: b("শুরুর আগে ক্যামেরা আর মাইক পরীক্ষা করা", "Testing camera and mic before it starts"), b: 0}
        ]},

      {id: "cloud", type: "lesson", tag: b("ক্লাউড", "The cloud"),
        h: b("ফাইল থাকে ইন্টারনেটে", "Files that live online"),
        p: b("ক্লাউড স্টোরেজ মানে নিজের যন্ত্রে নয়, কোনো প্রতিষ্ঠানের বড় কম্পিউটারে ইন্টারনেটের মাধ্যমে ফাইল রাখা। গুগল ড্রাইভ, ওয়ানড্রাইভ বা ড্রপবক্স এর উদাহরণ।", "Cloud storage means keeping files not on your own device but on a company's big computers over the internet. Google Drive, OneDrive and Dropbox are examples."),
        terms: [
          [b("যেকোনো জায়গা থেকে", "From anywhere"), b("ফোন, স্কুলের কম্পিউটার বা বাসার ল্যাপটপ, সব জায়গা থেকে একই ফাইল খোলা যায়।", "Open the same file from your phone, a school computer or a laptop at home.")],
          [b("একসাথে কাজ", "Working together"), b("একটা ডকুমেন্টে কয়েকজন একসাথে লিখতে আর মন্তব্য করতে পারে।", "Several people can write and comment in one document at once.")],
          [b("ব্যাকআপ", "Backup"), b("ফোন হারালেও ক্লাউডের ছবি থেকে যায়।", "Photos in the cloud survive even if you lose your phone.")],
          [b("সাবধানতা", "Care needed"), b("ভাগ করার সময় \"লিংক পেলে যে কেউ\" না দিয়ে শুধু নির্দিষ্ট মানুষকে অনুমতি দাও। ইন্টারনেট ছাড়া খোলা যায় না।", "When sharing, give access to specific people instead of \"anyone with the link\". And you need the internet to open files.")]
        ]},

      {id: "share", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("কাকে দেখতে দেবে?", "Who should see it?"),
        p: b("তুহিন দলের প্রকল্পের ডকুমেন্ট ক্লাউডে বানিয়েছে। এতে দলের সবার নাম, রোল আর ফোন নম্বরও আছে। এখন তিন সদস্যকে লেখার সুযোগ দিতে হবে।", "Tuhin made the group project document in the cloud. It includes every member's name, roll number and phone number. Now three members need to be able to edit it."),
        q: b("কীভাবে ভাগ করবে?", "How should he share it?"),
        opts: [
          {t: b("\"লিংক পেলে যে কেউ সম্পাদনা করতে পারবে\" করে লিংক ক্লাসের বড় গ্রুপে দেওয়া", "Set \"anyone with the link can edit\" and post the link in the big class group"), s: 0,
            res: b("তাহলে অচেনা কেউও লিংক পেয়ে ফোন নম্বর দেখতে, এমনকি লেখা মুছেও দিতে পারে।", "Then strangers could get the link, see phone numbers and even delete the work.")},
          {t: b("শুধু তিন সদস্যের ইমেইল যোগ করে তাদের সম্পাদনার অনুমতি দেওয়া", "Add only the three members' emails and give them edit access"), s: 2,
            res: b("ঠিক। দরকারি মানুষকেই শুধু অনুমতি দাও। চাইলে ফোন নম্বরগুলো ডকুমেন্ট থেকে সরিয়েও রাখা যায়, কারণ প্রকল্পে সেগুলো দরকার নেই।", "Right. Give access only to the people who need it. He could also remove the phone numbers, since the project doesn't need them.")},
          {t: b("ফাইল পেনড্রাইভে নিয়ে একেক জনের বাসায় যাওয়া", "Take the file on a pen drive to each person's house"), s: 1,
            res: b("নিরাপদ, কিন্তু সবাই আলাদা শহরে, আর একসাথে লেখার সুবিধাও থাকে না।", "Safe, but they're in different towns, and they lose the chance to write together.")}
        ]},

      {id: "social", type: "lesson", tag: b("সামাজিক মাধ্যম ও কেনাকাটা", "Social media and shopping"),
        h: b("সুবিধা আর সাবধানতা", "Benefits and cautions"),
        mock: {type: "table", cols: [b("", ""), b("সুবিধা", "Benefits"), b("সাবধানতা", "Cautions")], rows: [
          [b("সামাজিক মাধ্যম", "Social media"), b("বন্ধু-আত্মীয়ের সাথে যোগাযোগ, শেখার গ্রুপ, খবর", "Keeping in touch, study groups, news"), b("গুজব, হয়রানি, ব্যক্তিগত তথ্য ফাঁস, অতিরিক্ত সময় নষ্ট", "Rumours, harassment, leaked personal details, wasted time")],
          [b("অনলাইন কেনাকাটা", "Online shopping"), b("ঘরে বসে কেনা, দাম তুলনা", "Buy from home, compare prices"), b("ভুয়া পেজ, ছবির সাথে পণ্য না মেলা, আগে টাকা নিয়ে উধাও", "Fake pages, items not matching the photo, sellers who vanish after payment")]
        ]},
        terms: [
          [b("কেনার আগে", "Before buying"), b("পেজ কতদিনের, অন্য ক্রেতারা কী বলছেন, ঠিকানা আর ফোন নম্বর আছে কি না দেখো।", "Check how long the page has existed, what other buyers say, and whether there's an address and phone number.")],
          [b("টাকা দেওয়া", "Paying"), b("সম্ভব হলে পণ্য হাতে পেয়ে টাকা দাও (ক্যাশ অন ডেলিভারি)। অবিশ্বাস্য কম দাম হলে সন্দেহ করো।", "Where possible, pay on delivery. Be suspicious of unbelievably low prices.")],
          [b("ছোটদের জন্য", "For young people"), b("অনলাইনে কেনার আগে সব সময় মা-বাবা বা অভিভাবকের অনুমতি নাও।", "Always ask a parent or guardian before buying anything online.")]
        ]},

      {id: "balance", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("ভারসাম্যের দিন", "A balanced day"),
        p: b("নাঈম রাত জেগে ফোনে ভিডিও দেখে, সকালে ক্লাসে ঘুম পায়। তার জন্য একটা ভালো সন্ধ্যার রুটিন সাজাও।", "Naim watches videos on his phone late into the night and is sleepy in class. Put a good evening routine in order for him."),
        steps: [
          b("বিকেলে মাঠে খেলা বা হাঁটা", "Play outside or go for a walk in the afternoon"),
          b("সন্ধ্যায় পড়া, দরকার হলে শুধু পড়ার জন্য ইন্টারনেট", "Study in the evening, using the internet only for study"),
          b("রাতের খাবারে পরিবারের সাথে গল্প", "Chat with family over dinner"),
          b("নির্দিষ্ট সময় পর্যন্ত বিনোদনের জন্য ফোন", "Phone for fun until a set time"),
          b("ঘুমানোর এক ঘণ্টা আগে ফোন রেখে দেওয়া", "Put the phone away an hour before bed")],
        after: b("ঘুমের আগে পর্দার আলো ঘুম আসতে দেরি করায়। ভালো ঘুম পরের দিনের পড়ায় মন দিতে সাহায্য করে।", "Screen light before bed delays sleep. Good sleep helps you focus the next day.")},

      {id: "gmail", type: "lesson", tag: b("জিমেইল", "Gmail"),
        h: b("জিমেইলে চিঠি লেখা", "Writing a letter in Gmail"),
        p: b("ইমেইল হলো ইন্টারনেটে চিঠি পাঠানো। সবচেয়ে বেশি ব্যবহৃত বিনা মূল্যের ইমেইল সেবাগুলোর একটা **জিমেইল** (gmail.com)। জিমেইল অ্যাকাউন্ট খুললে গুগল ড্রাইভ, ডকস আর শিটসও একই অ্যাকাউন্টে ব্যবহার করা যায়। নিজের অ্যাকাউন্ট খুলতে সাধারণত বয়স অন্তত ১৩ হতে হয়; তার আগে মা-বাবার সাহায্য নিতে হয়।",
          "Email is sending letters over the internet. One of the most used free email services is **Gmail** (gmail.com). With a Gmail account you can also use Google Drive, Docs and Sheets. You usually need to be at least 13 to open your own account; younger children need a parent's help."),
        mock: {type: "code", file: "নতুন ইমেইল", src: "To:       mitu.rahman@gmail.com\nCc:       classteacher@school.edu.bd\nSubject:  বিজ্ঞান মেলার প্রজেক্টের ছবি\n\nমিতু,\nআমাদের প্রজেক্টের ছবিগুলো সংযুক্ত করলাম।\nরাফি\n\n📎 project-photos.zip"},
        terms: [
          [b("ইমেইল ঠিকানা", "Email address"), b("নাম@সেবার নাম, যেমন rafi2013@gmail.com। মাঝে @ থাকবেই, ফাঁকা জায়গা থাকবে না।", "name@service, such as rafi2013@gmail.com. There's always an @ in the middle and no spaces.")],
          [b("To, Cc, Bcc", "To, Cc, Bcc"), b("To মূল প্রাপক; Cc-তে যাঁকে জানিয়ে রাখা হয়, সবাই দেখে; Bcc-তে দেওয়া ঠিকানা অন্য প্রাপকেরা দেখতে পান না।", "To is the main recipient; Cc keeps someone informed and everyone sees it; addresses in Bcc are hidden from the other recipients.")],
          [b("সাবজেক্ট", "Subject"), b("চিঠির বিষয় এক লাইনে, যাতে প্রাপক না খুলেই বোঝেন।", "What the letter is about in one line, so the reader knows without opening it.")],
          [b("অ্যাটাচমেন্ট", "Attachment"), b("📎 চিহ্নে চাপ দিয়ে ছবি বা ফাইল যুক্ত করা।", "Adding a photo or file with the 📎 button.")],
          [b("ইনবক্স, সেন্ট, স্প্যাম", "Inbox, Sent, Spam"), b("আসা চিঠি, পাঠানো চিঠি, আর সন্দেহজনক বা অবাঞ্ছিত চিঠির আলাদা ফোল্ডার।", "Separate folders for letters received, letters sent, and suspicious or unwanted mail.")]
        ],
        box: {t: b("শিক্ষক বা অফিসে লেখার সময় ভদ্র সম্বোধন, পরিষ্কার সাবজেক্ট আর শেষে নিজের নাম দাও। স্প্যাম ফোল্ডারের অচেনা লিংকে চাপ দেবে না।", "When writing to a teacher or an office, use a polite greeting, a clear subject and your name at the end. Don't tap unknown links in the Spam folder.")}},

      {id: "mailRace", type: "game", game: "race", secs: 12, tag: b("খেলা", "Game"),
        h: b("ইমেইলের রেস: ঠিক না ভুল?", "Email race: true or false?"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে।", "Read each statement and say quickly whether it's true or false. You have three hearts."),
        qs: [
          {t: b("ইমেইল ঠিকানায় @ চিহ্ন থাকে।", "An email address has an @ sign."), a: true},
          {t: b("rafi rahman@gmail.com একটা ঠিক ইমেইল ঠিকানা।", "rafi rahman@gmail.com is a valid email address."), a: false, why: b("ইমেইল ঠিকানায় ফাঁকা জায়গা থাকে না।", "Email addresses have no spaces.")},
          {t: b("Bcc-তে দেওয়া ঠিকানা অন্য প্রাপকেরা দেখতে পান।", "Other recipients can see addresses in Bcc."), a: false, why: b("Bcc মানে লুকানো কপি।", "Bcc means a hidden copy.")},
          {t: b("ফাইল পাঠাতে অ্যাটাচমেন্ট ব্যবহার হয়।", "Attachments are used to send files."), a: true},
          {t: b("সাবজেক্ট ফাঁকা রাখাই ভালো।", "It's best to leave the subject blank."), a: false, why: b("সাবজেক্ট দেখে প্রাপক বোঝেন চিঠি কী নিয়ে।", "The subject tells the reader what it's about.")},
          {t: b("এক জিমেইল অ্যাকাউন্টে গুগল ড্রাইভও ব্যবহার করা যায়।", "One Gmail account also works for Google Drive."), a: true},
          {t: b("স্প্যাম ফোল্ডারের সব লিংক নিরাপদ।", "All links in the Spam folder are safe."), a: false, why: b("স্প্যামে প্রায়ই প্রতারণার চিঠি থাকে।", "Spam often holds scam mail.")},
          {t: b("পাঠানো চিঠি সেন্ট ফোল্ডারে থাকে।", "Sent letters are kept in the Sent folder."), a: true}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কোন ঘরে লেখা ঠিকানা অন্য প্রাপকেরা দেখতে পান না?", "Addresses in which field are hidden from other recipients?"),
            o: [b("To", "To"), b("Cc", "Cc"), b("Bcc", "Bcc"), b("Subject", "Subject")], a: 2,
            why: b("Bcc মানে Blind carbon copy, অর্থাৎ লুকানো কপি।", "Bcc stands for blind carbon copy, a hidden copy.")},
          {q: b("কোনটি সঠিক ইমেইল ঠিকানা?", "Which is a valid email address?"),
            o: [b("mitu.gmail.com", "mitu.gmail.com"), b("mitu@gmail.com", "mitu@gmail.com"), b("mitu @gmail", "mitu @gmail"), b("@mitu", "@mitu")], a: 1,
            why: b("নাম, তারপর @, তারপর সেবার নাম; কোনো ফাঁকা জায়গা নেই।", "A name, then @, then the service, with no spaces.")},
          {q: b("দূরের মানুষেরা ক্যামেরা আর মাইক্রোফোনে একসাথে দেখা ও কথা বলাকে কী বলে?", "What is seeing and talking together over cameras and microphones called?"),
            o: [b("ই-বুক", "E-book"), b("স্প্রেডশিট", "Spreadsheet"), b("ভিডিও কনফারেন্স", "Video conferencing"), b("ব্যাকআপ", "Backup")], a: 2,
            why: b("অনলাইন ক্লাস এভাবেই হয়।", "Online classes work this way.")},
          {q: b("কোনটি ক্লাউড স্টোরেজের উদাহরণ?", "Which is an example of cloud storage?"),
            o: [b("পেনড্রাইভ", "A pen drive"), b("গুগল ড্রাইভ", "Google Drive"), b("হার্ডডিস্ক", "A hard disk"), b("র‍্যাম", "RAM")], a: 1,
            why: b("ফাইল ইন্টারনেটে রাখা থাকে।", "Files are kept online.")},
          {q: b("অনলাইন ক্লাসে কথা না বললে কী করা উচিত?", "In an online class, what should you do when you're not speaking?"),
            o: [b("মাইক বন্ধ রাখা", "Mute your mic"), b("জোরে গান চালানো", "Play loud music"), b("ক্যামেরা ঢেকে চলে যাওয়া", "Cover the camera and leave"), b("লিংক অন্যকে দেওয়া", "Give the link to others")], a: 0,
            why: b("পেছনের শব্দ যাতে না যায়।", "So background noise stays out.")},
          {q: b("ক্লাউডে ফাইল ভাগ করার নিরাপদ উপায় কোনটি?", "What's the safest way to share a file in the cloud?"),
            o: [b("সবার জন্য খুলে দেওয়া", "Open it to everyone"), b("লিংক বড় গ্রুপে দেওয়া", "Post the link in a big group"), b("পাসওয়ার্ড শেয়ার করা", "Share your password"), b("শুধু নির্দিষ্ট মানুষকে অনুমতি দেওয়া", "Give access only to specific people")], a: 3,
            why: b("দরকারি মানুষই শুধু দেখবে।", "Only the people who need it can see it.")},
          {q: b("অনলাইনে কেনার আগে দেখা উচিত—", "Before buying online, you should check:"),
            st: [b("বিক্রেতার পরিচয় ও ঠিকানা", "the seller's identity and address"), b("অন্য ক্রেতাদের মতামত", "what other buyers say"), b("পেজে কতগুলো রঙিন ছবি আছে", "how many colourful photos the page has")],
            o: I2, a: 0, why: b("রঙিন ছবি দিয়ে বিশ্বাসযোগ্যতা বোঝা যায় না, তাই iii ঠিক নয়।", "Colourful photos say nothing about trust, so iii is wrong.")},
          {q: b("অবিশ্বাস্য কম দামে দামি ফোন বিক্রির পোস্ট দেখলে কী ভাববে?", "What should you think of a post selling an expensive phone at an unbelievably low price?"),
            o: [b("দারুণ সুযোগ, এখনই টাকা পাঠাও", "Great deal, send money now"), b("প্রতারণা হতে পারে, সাবধান", "It may be a scam; be careful"), b("সবাইকে শেয়ার করো", "Share it with everyone"), b("কিছুই না", "Nothing")], a: 1,
            why: b("লোভ দেখানো প্রতারণার পুরোনো কৌশল।", "Tempting deals are an old scam trick.")},
          {q: b("ঘুমানোর কতক্ষণ আগে ফোন রেখে দেওয়া ভালো?", "How long before bed is it good to put your phone away?"),
            o: [b("এক মিনিট", "One minute"), b("ঘুমের মধ্যেও চালু রাখা", "Keep it on while asleep"), b("কখনো না", "Never"), b("প্রায় এক ঘণ্টা", "About an hour")], a: 3,
            why: b("পর্দার আলো ঘুমে দেরি করায়।", "Screen light delays sleep.")},
          {q: b("ক্লাউড ডকুমেন্টের একটা বড় সুবিধা কী?", "What's one big advantage of a cloud document?"),
            o: [b("কয়েকজন একসাথে লিখতে পারে", "Several people can write in it at once"), b("ইন্টারনেট ছাড়াই সব সময় খোলে", "It always opens without internet"), b("কখনো ভাগ করা যায় না", "It can never be shared"), b("শুধু একটা যন্ত্রে খোলে", "It opens on only one device")], a: 0,
            why: b("দলের কাজে খুব উপযোগী।", "Very handy for group work.")}
        ]},

      {id: "cq", type: "cq", h: b("রিয়ার অনলাইন সপ্তাহ", "Ria's online week"),
        stem: [b("বন্যার কারণে রিয়াদের স্কুল দুই সপ্তাহ অনলাইনে চলছে। রিয়া ভিডিও কনফারেন্সে ক্লাস করে, আর বন্ধুদের সাথে ক্লাউডের একটা ডকুমেন্টে প্রকল্প লেখে। কিন্তু ক্লাসের মাঝে সে প্রায়ই সামাজিক মাধ্যমে ঢুকে যায়, রাতেও দেরি পর্যন্ত ভিডিও দেখে। একদিন একটা পেজে অর্ধেক দামে হেডফোন দেখে সে আগাম টাকা পাঠাতে চাইল। তার মা বললেন, \"আগে পেজটা যাচাই করো।\"", "Because of floods, Ria's school is online for two weeks. Ria attends class by video conference and writes a project with friends in a cloud document. But during class she often slips onto social media, and she watches videos late into the night. One day she saw headphones at half price on a page and wanted to pay in advance. Her mother said, \"Check the page first.\"")],
        parts: [
          {lv: "k", m: 1, q: b("ক্লাউড স্টোরেজ কী?", "What is cloud storage?"),
            ans: b("নিজের যন্ত্রে না রেখে ইন্টারনেটের মাধ্যমে কোনো প্রতিষ্ঠানের কম্পিউটারে ফাইল সংরক্ষণ করার ব্যবস্থাকে ক্লাউড স্টোরেজ বলে।", "Cloud storage is keeping files on a company's computers over the internet instead of on your own device.")},
          {lv: "u", m: 2, q: b("দুর্যোগের সময় ভিডিও কনফারেন্স শিক্ষায় কীভাবে সাহায্য করে?", "How does video conferencing help education during a disaster?"),
            ans: b("বন্যা বা অন্য দুর্যোগে স্কুলে যাওয়া সম্ভব না হলেও ভিডিও কনফারেন্সে শিক্ষক আর শিক্ষার্থীরা ঘর থেকে একসাথে ক্লাস করতে পারেন। ফলে পড়াশোনা বন্ধ থাকে না, আর শিক্ষার্থীরা পিছিয়ে পড়ে না।", "When floods or other disasters make school impossible, teachers and students can still hold class together from home over video. So learning doesn't stop and students don't fall behind."),
            pts: [b("স্কুলে না গিয়েও ক্লাস", "Class without going to school"), b("পড়াশোনা চালু থাকে", "Learning continues")]},
          {lv: "a", m: 3, q: b("রিয়ার অনলাইন অভ্যাসের কোন দিকগুলো তার পড়াশোনার ক্ষতি করছে, ব্যাখ্যা করো।", "Explain which of Ria's online habits are harming her studies."),
            ans: b("ক্লাস চলার সময় সামাজিক মাধ্যমে ঢুকে যাওয়ায় সে শিক্ষকের কথা ঠিকমতো শুনতে পারছে না, ফলে পাঠ বুঝতে অসুবিধা হচ্ছে। আবার রাত জেগে ভিডিও দেখায় তার ঘুম কম হচ্ছে, আর পর্দার আলো ঘুম আসতেও দেরি করায়। পরের দিন সে ক্লান্ত থাকে আর ক্লাসে মন দিতে পারে না। এভাবে ইন্টারনেটের অপব্যবহার তার পড়াশোনার ক্ষতি করছে।", "Slipping onto social media in class means she misses what the teacher says, so she struggles to follow lessons. Watching videos late at night cuts her sleep, and screen light delays sleep too. The next day she's tired and can't focus in class. Misusing the internet this way is harming her studies."),
            pts: [b("ক্লাসে মনোযোগের অভাব", "Lost focus in class"), b("রাত জাগা ও ঘুমের ক্ষতি", "Late nights and lost sleep"), b("পরদিনের প্রভাব", "Effect the next day")]},
          {lv: "h", m: 4, q: b("রিয়ার মায়ের পরামর্শ মূল্যায়ন করো। রিয়ার জন্য একটা ভারসাম্যপূর্ণ পরিকল্পনা প্রস্তাব করো।", "Evaluate Ria's mother's advice, and suggest a balanced plan for Ria."),
            ans: [b("মায়ের পরামর্শ যথার্থ। অর্ধেক দামে পণ্য আর আগাম টাকা চাওয়া অনলাইন প্রতারণার সাধারণ লক্ষণ। রিয়ার উচিত পেজটা কতদিনের, অন্য ক্রেতারা কী বলছেন, আর ঠিকানা-ফোন নম্বর আছে কি না দেখা, আর সম্ভব হলে পণ্য হাতে পেয়ে টাকা দেওয়া। সবচেয়ে বড় কথা, কেনার আগে অভিভাবকের অনুমতি নেওয়া।", "The advice is sound. Half-price goods and demands for advance payment are common signs of online fraud. Ria should check how old the page is, what other buyers say, and whether there's an address and phone number, and pay on delivery where possible. Above all, she should ask her parents before buying."),
              b("ভারসাম্যের জন্য রিয়া ক্লাসের সময় সামাজিক মাধ্যমের অ্যাপ আর নোটিফিকেশন বন্ধ রাখতে পারে। বিনোদনের জন্য সন্ধ্যায় নির্দিষ্ট সময় রাখবে, আর ঘুমের এক ঘণ্টা আগে ফোন রেখে দেবে। বন্যার সময় বাইরে খেলা কঠিন হলে বাড়িতে পরিবারের সাথে সময় কাটাতে বা বই পড়তে পারে। এভাবে ইন্টারনেট পড়ার সহায় হবে, বাধা নয়।", "For balance, Ria can close social media apps and notifications during class. She can set a fixed evening time for entertainment and put the phone away an hour before bed. If floods make outdoor play hard, she can spend time with family or read at home. That way the internet helps her study instead of getting in the way.")],
            pts: [b("প্রতারণার লক্ষণ চেনা", "Spots the scam signs"), b("যাচাই ও অনুমতি", "Checking and permission"), b("ক্লাসে মনোযোগের উপায়", "Ways to focus in class"), b("পর্দার সময় ও ঘুমের পরিকল্পনা", "Screen time and sleep plan")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
