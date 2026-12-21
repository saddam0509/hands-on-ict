/* Class 7, Chapter 3: Safe and ethical use.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["7-3"] = {
    cls: "7", n: 3, mins: 85,
    title: b("নিরাপদ ও নৈতিক ব্যবহার", "Safe and ethical use"),
    blurb: b("কারও লেখা, ছবি বা গান কার? পাইরেসি কেন অন্যায়, ফ্রি সফটওয়্যার কী, অনলাইনে রেখে যাওয়া ছাপ, আর অন্যকে সম্মান করে লেখা।", "Who owns a piece of writing, a photo or a song? Why piracy is wrong, what free software is, the trail you leave online, and writing with respect for others."),
    outcomes: [
      b("কপিরাইট ও মেধাস্বত্ব কী, ব্যাখ্যা করতে পারবে", "Explain copyright and intellectual property"),
      b("পাইরেসির ক্ষতি বলতে পারবে", "Describe the harm piracy does"),
      b("লাইসেন্স করা, ফ্রি ও ওপেন সোর্স সফটওয়্যারের পার্থক্য করতে পারবে", "Tell licensed, free and open-source software apart"),
      b("ডিজিটাল ছাপ কী, তা জেনে সাবধানে পোস্ট করতে পারবে", "Understand the digital footprint and post with care"),
      b("অন্যের কাজ ব্যবহার করলে কৃতজ্ঞতা জানাতে পারবে", "Give credit when using others' work")
    ],
    summary: [
      b("কেউ নিজে যা সৃষ্টি করে, যেমন লেখা, ছবি, গান বা সফটওয়্যার, তা তার মেধাসম্পদ। এর মালিকানার আইনি অধিকারকে কপিরাইট বলে।", "What someone creates, such as writing, a photo, a song or software, is their intellectual property. The legal right of ownership over it is copyright."),
      b("অনুমতি ছাড়া কপি করে ব্যবহার বা বিক্রি করাকে পাইরেসি বলে। এতে সৃষ্টিকর্তা পরিশ্রমের মূল্য পান না, আর এটা আইনত অপরাধ।", "Copying, using or selling without permission is piracy. The creator loses the reward for their work, and it's against the law."),
      b("টাকা দিয়ে কিনে লাইসেন্স নিতে হয় এমন সফটওয়্যার আছে, আবার বিনা মূল্যের ফ্রি আর ওপেন সোর্স সফটওয়্যারও আছে।", "Some software needs a paid licence; there's also free and open-source software that costs nothing."),
      b("অন্যের কাজ ব্যবহার করলে সৃষ্টিকর্তার নাম আর উৎস উল্লেখ করতে হয়।", "When you use someone else's work, name the creator and the source."),
      b("অনলাইনে যা পোস্ট করো, সেটা ডিজিটাল ছাপ হয়ে অনেকদিন থেকে যায়। তাই পোস্টের আগে ভাবো।", "Whatever you post online stays as a digital footprint for a long time. Think before you post."),
      b("অনলাইনেও কথা বলার সময় ভদ্রতা আর সম্মান বজায় রাখা নৈতিক দায়িত্ব।", "Being polite and respectful online is an ethical duty too.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: আঁকা ছবি অন্যের নামে।", "First question: a drawing posted under someone else's name.")},
        {m: 12, t: b("কপিরাইট, মেধাসম্পদ, পাইরেসি।", "Copyright, intellectual property, piracy.")},
        {m: 10, t: b("সফটওয়্যারের লাইসেন্স; বাছাই খেলা।", "Software licences; the sorting game.")},
        {m: 10, t: b("কৃতজ্ঞতা জানানো আর ডিজিটাল ছাপ; সিদ্ধান্তের প্রশ্ন।", "Giving credit and the digital footprint; the decision question.")},
        {m: 15, t: b("অনলাইনে ভদ্রতা; ধাপ মেলানো। শিক্ষার্থীদের অভিজ্ঞতা শুনুন, নাম ছাড়া।", "Courtesy online; the ordering game. Hear students' experiences, without names.")},
        {m: 30, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("পাইরেটেড সিনেমা দেখলে কার ক্ষতি হয়?", "Who is harmed when people watch pirated films?"),
        b("পাঁচ বছর পর তোমার আজকের কোনো পোস্ট কেউ দেখলে কেমন লাগবে?", "How would you feel if someone saw one of today's posts five years from now?"),
        b("রাগ হলে অনলাইনে লেখার আগে কী করা ভালো?", "What's a good thing to do before writing online when you're angry?")
      ],
      homework: b("তোমার প্রিয় একটা ছবি বা লেখা খুঁজে বের করো যেটা অন্য কেউ বানিয়েছে। সেটা স্কুলের পোস্টারে ব্যবহার করলে কীভাবে কৃতজ্ঞতা জানাবে, তা লিখে আনো।", "Find a picture or piece of writing you like that someone else made. Write how you would credit it if you used it on a school poster.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ছবিটা আসলে কার?", "Whose picture is it really?"),
        mock: {type: "post", who: b("রবিন", "Robin"), when: b("২ ঘণ্টা আগে", "2 hours ago"), t: b("আমার আঁকা নতুন ছবি! কেমন হয়েছে? 🎨", "My new drawing! What do you think? 🎨"), img: b("[নদীর পাড়ে সূর্যাস্তের একটা জলরং ছবি]", "[a watercolour of sunset by a river]"), foot: b("৮৫টি লাইক · ১২টি মন্তব্য", "85 likes · 12 comments")},
        p: b("ছবিটা আসলে এঁকেছে রবিনের ক্লাসের বন্ধু শম্পা। রবিন তার খাতা থেকে ছবি তুলে নিজের নামে পোস্ট করেছে।", "The drawing is actually by Robin's classmate Shompa. Robin photographed it from her sketchbook and posted it as his own."),
        q: b("রবিনের কাজটা কেমন?", "What do you make of what Robin did?"),
        opts: [
          {t: b("ঠিক আছে, ইন্টারনেটে সব তো সবার", "It's fine, everything online belongs to everyone"), s: 0,
            res: b("না। ইন্টারনেটে থাকলেই কোনো কিছু সবার হয়ে যায় না। ছবিটার মালিক শম্পা।", "No. Being online doesn't make something everyone's. Shompa owns the drawing.")},
          {t: b("ঠিক আছে, যদি শম্পা টের না পায়", "It's fine as long as Shompa doesn't find out"), s: 0,
            res: b("ধরা পড়ুক বা না পড়ুক, অন্যের কাজ নিজের বলে দাবি করা অন্যায়।", "Caught or not, claiming someone else's work as yours is wrong.")},
          {t: b("অন্যায়; শম্পার অনুমতি নিয়ে তার নাম দিয়ে পোস্ট করা উচিত ছিল", "It's wrong; he should have asked Shompa and posted it with her name"), s: 2,
            res: b("ঠিক। যে সৃষ্টি করে, সৃষ্টিটা তার। একে মেধাসম্পদ বলে। আজ দেখবে কপিরাইট, পাইরেসি আর অনলাইনে নৈতিক আচরণ কী।", "Right. A creation belongs to its creator. This is called intellectual property. Today you'll see what copyright, piracy and ethical behaviour online mean.")}
        ]},

      {id: "copy", type: "lesson", tag: b("কপিরাইট", "Copyright"),
        h: b("সৃষ্টির মালিকানা", "Owning what you create"),
        p: b("কেউ গল্প লিখল, গান বানাল, ছবি তুলল বা সফটওয়্যার তৈরি করল। এগুলো তার বুদ্ধি আর পরিশ্রমের ফসল, তাই এদের মেধাসম্পদ বলে। আইন সৃষ্টিকর্তাকে এর ওপর অধিকার দেয়, একে কপিরাইট বলে। কপিরাইট থাকলে অনুমতি ছাড়া কেউ সেটা কপি, বিক্রি বা নিজের নামে চালাতে পারে না।", "Someone writes a story, makes a song, takes a photo or builds software. These are the fruit of their mind and effort, so they're called intellectual property. The law gives the creator rights over it; this is copyright. With copyright, nobody can copy it, sell it or pass it off as theirs without permission."),
        terms: [
          [b("পাইরেসি", "Piracy"), b("অনুমতি ছাড়া সিনেমা, গান, বই বা সফটওয়্যার কপি করে ব্যবহার বা বিক্রি করা", "Copying, using or selling films, songs, books or software without permission")],
          [b("প্লেজিয়ারিজম", "Plagiarism"), b("অন্যের লেখা হুবহু তুলে নিজের নামে জমা দেওয়া", "Copying someone else's writing word for word and handing it in as your own")]
        ],
        box: {t: b("পাইরেসিতে শিল্পী, লেখক আর প্রোগ্রামাররা পরিশ্রমের টাকা পান না, ফলে নতুন কিছু বানানোর উৎসাহ হারান। আর পাইরেটেড সফটওয়্যারে প্রায়ই ভাইরাস লুকিয়ে থাকে।", "With piracy, artists, writers and programmers aren't paid for their work and lose the will to make new things. And pirated software often hides viruses.")}},

      {id: "soft", type: "lesson", tag: b("সফটওয়্যারের ধরন", "Kinds of software"),
        h: b("কিনতে হয়, নাকি বিনা মূল্যে?", "Paid for, or free?"),
        mock: {type: "table", cols: [b("ধরন", "Type"), b("কেমন", "What it means"), b("উদাহরণ", "Example")], rows: [
          [b("লাইসেন্স করা", "Licensed (proprietary)"), b("টাকা দিয়ে ব্যবহারের অনুমতি (লাইসেন্স) কিনতে হয়", "You pay for permission to use it (a licence)"), b("মাইক্রোসফট অফিস, ফটোশপ", "Microsoft Office, Photoshop")],
          [b("ফ্রিওয়্যার", "Freeware"), b("বিনা মূল্যে ব্যবহার করা যায়, তবে ভেতরের কোড দেখা বা বদলানো যায় না", "Free to use, but you can't see or change the code"), b("গুগল ক্রোম", "Google Chrome")],
          [b("ওপেন সোর্স", "Open source"), b("বিনা মূল্যে; কোড সবার জন্য খোলা, যে কেউ উন্নত করতে পারে", "Free; the code is open, and anyone can improve it"), b("লিব্রেঅফিস, লিনাক্স, ফায়ারফক্স", "LibreOffice, Linux, Firefox")]
        ]},
        p2: b("লাইসেন্স করা সফটওয়্যার কেনার টাকা না থাকলে কপি না করে বিনা মূল্যের বিকল্প খোঁজো। প্রায় সব কাজেরই ভালো ওপেন সোর্স সফটওয়্যার আছে।", "If you can't afford licensed software, look for a free alternative rather than copying it. There's good open-source software for almost every job.")},

      {id: "okSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("ঠিক, নাকি অন্যায়?", "Right, or wrong?"),
        buckets: [b("ঠিক আছে", "Fine"), b("অন্যায়", "Wrong")],
        items: [
          {t: b("লিব্রেঅফিস নামিয়ে ব্যবহার করা", "Downloading and using LibreOffice"), b: 0},
          {t: b("ফুটপাতের দোকান থেকে নকল সফটওয়্যারের সিডি কেনা", "Buying a pirated software CD from a pavement stall"), b: 1},
          {t: b("উইকিপিডিয়া থেকে হুবহু কপি করে রচনা জমা দেওয়া", "Handing in an essay copied word for word from Wikipedia"), b: 1},
          {t: b("বন্ধুর অনুমতি নিয়ে তার নাম দিয়ে তার ছবি শেয়ার করা", "Sharing a friend's photo with their permission and their name"), b: 0},
          {t: b("নতুন সিনেমার রেকর্ড করা কপি অনলাইনে ছড়ানো", "Spreading a camera copy of a new film online"), b: 1},
          {t: b("বই থেকে একটা লাইন তুলে লেখকের নাম উল্লেখ করা", "Quoting a line from a book and naming the author"), b: 0},
          {t: b("অন্যের ইউটিউব ভিডিও নামিয়ে নিজের চ্যানেলে দেওয়া", "Downloading someone's YouTube video and uploading it to your own channel"), b: 1}
        ]},

      {id: "credit", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("পোস্টারের ছবি", "A picture for the poster"),
        p: b("নাদিয়া পরিবেশ দিবসের পোস্টার বানাচ্ছে। ইন্টারনেটে একজন ফটোগ্রাফারের তোলা সুন্দরবনের একটা ছবি পেয়েছে। ছবির নিচে লেখা: \"শিক্ষার কাজে নাম উল্লেখ করে ব্যবহার করা যাবে।\"", "Nadia is making a poster for Environment Day. Online she found a photographer's picture of the Sundarbans. Under it, it says: \"May be used for education if the photographer is credited.\""),
        q: b("নাদিয়া কী করবে?", "What should Nadia do?"),
        opts: [
          {t: b("ছবিটা ব্যবহার করবে, কিন্তু নাম দেবে না, পোস্টার সুন্দর দেখাবে", "Use it without the credit, so the poster looks tidier"), s: 0,
            res: b("ছবির শর্তই ছিল নাম উল্লেখ করা। নাম না দিলে শর্ত ভাঙা হয়।", "Naming the photographer was the condition. Leaving it out breaks it.")},
          {t: b("ছবিটা ব্যবহার করবে, নিচে ছোট করে ফটোগ্রাফারের নাম আর উৎস লিখবে", "Use it and add the photographer's name and source in small print underneath"), s: 2,
            res: b("ঠিক। শর্ত মেনে নাম আর উৎস উল্লেখ করলে ব্যবহার করা ঠিক আছে। একে কৃতজ্ঞতা জানানো বা ক্রেডিট দেওয়া বলে।", "Right. Following the condition and naming the creator and source makes it fine. This is called giving credit.")},
          {t: b("কোনো ছবিই ব্যবহার করবে না, ঝামেলা দরকার নেই", "Use no picture at all, to avoid trouble"), s: 1,
            res: b("এটাও নিরাপদ, তবে দরকার ছিল না। অনুমতি থাকলে শর্ত মেনে ব্যবহার করা যায়। চাইলে নিজেও ছবি তুলতে বা আঁকতে পারে।", "That's safe too, but not needed. With permission, she can use it by following the condition. She could also take or draw her own.")}
        ]},

      {id: "foot", type: "lesson", tag: b("ডিজিটাল ছাপ", "Digital footprint"),
        h: b("অনলাইনে রেখে যাওয়া ছাপ", "The trail you leave online"),
        p: b("ভেজা মাটিতে হাঁটলে যেমন পায়ের ছাপ পড়ে, তেমনি অনলাইনে যা করো, তারও ছাপ থেকে যায়: পোস্ট, ছবি, মন্তব্য, লাইক, এমনকি কী খুঁজেছ তা-ও। একে ডিজিটাল ছাপ বলে। পোস্ট মুছে দিলেও কেউ আগেই স্ক্রিনশট নিয়ে রাখতে পারে।", "Walking on wet ground leaves footprints; what you do online leaves a trail too: posts, photos, comments, likes, even what you searched for. This is your digital footprint. Even if you delete a post, someone may already have a screenshot."),
        terms: [
          [b("পোস্টের আগে ভাবো", "Think before you post"), b("দাদি, শিক্ষক বা ভবিষ্যতের কোনো চাকরিদাতা দেখলে কি তোমার লজ্জা লাগবে?", "Would you be embarrassed if your grandmother, a teacher or a future employer saw it?")],
          [b("ব্যক্তিগত তথ্য গোপন রাখো", "Keep personal details private"), b("বাসার ঠিকানা, ফোন নম্বর, স্কুলের নাম আর কোথায় যাচ্ছ, প্রকাশ্যে দিয়ো না", "Don't post your address, phone number, school name or where you're going")],
          [b("অন্যের ছবি", "Other people's photos"), b("কারও ছবি পোস্ট করার আগে তার অনুমতি নাও", "Ask before posting a photo of someone")]
        ]},

      {id: "kind", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("রাগ হলে অনলাইনে কী করবে?", "What to do online when you're angry"),
        p: b("গ্রুপ চ্যাটে একজন তোমার লেখা নিয়ে ঠাট্টা করল। খুব রাগ হচ্ছে। ভালো উপায়ে কী করবে, ক্রম সাজাও।", "Someone in a group chat made fun of what you wrote. You're furious. Put a good response in order."),
        steps: [
          b("সাথে সাথে উত্তর না দিয়ে একটু থামা", "Pause instead of replying straight away"),
          b("ফোন রেখে কিছুক্ষণ অন্য কাজ করা", "Put the phone down and do something else for a while"),
          b("শান্ত হয়ে ভাবা, উত্তর দেওয়া আদৌ দরকার কি না", "Once calm, decide whether a reply is even needed"),
          b("দরকার হলে ভদ্র ভাষায়, গালি ছাড়া উত্তর লেখা", "If needed, reply politely, without insults"),
          b("ঠাট্টা চলতেই থাকলে বড় কাউকে জানানো", "If the teasing keeps going, tell a trusted adult")],
        after: b("রাগের মাথায় লেখা একটা বার্তা অনেক সম্পর্ক নষ্ট করে, আর সেটা ডিজিটাল ছাপ হয়েও থেকে যায়।", "One message written in anger can wreck friendships, and it stays as part of your digital footprint too.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কারও সৃষ্টির ওপর তার আইনি অধিকারকে কী বলে?", "What is a creator's legal right over their work called?"),
            o: [b("পাইরেসি", "Piracy"), b("কপিরাইট", "Copyright"), b("ফ্রিওয়্যার", "Freeware"), b("ডিজিটাল ছাপ", "Digital footprint")], a: 1,
            why: b("কপিরাইট মালিকানার অধিকার দেয়।", "Copyright gives the right of ownership.")},
          {q: b("অনুমতি ছাড়া সফটওয়্যার কপি করে বিক্রি করাকে কী বলে?", "What is copying and selling software without permission called?"),
            o: [b("ওপেন সোর্স", "Open source"), b("লাইসেন্স", "Licence"), b("ক্রেডিট", "Credit"), b("পাইরেসি", "Piracy")], a: 3,
            why: b("এটা আইনত অপরাধ।", "It's against the law.")},
          {q: b("কোনটি ওপেন সোর্স সফটওয়্যার?", "Which is open-source software?"),
            o: [b("লিনাক্স", "Linux"), b("ফটোশপ", "Photoshop"), b("মাইক্রোসফট অফিস", "Microsoft Office"), b("পাইরেটেড গেম", "A pirated game")], a: 0,
            why: b("কোড সবার জন্য খোলা।", "Its code is open to everyone.")},
          {q: b("অন্যের লেখা হুবহু নিজের নামে জমা দেওয়াকে কী বলে?", "What is handing in someone else's writing as your own called?"),
            o: [b("ক্রেডিট", "Credit"), b("ব্যাকআপ", "Backup"), b("প্লেজিয়ারিজম", "Plagiarism"), b("টেলিমেডিসিন", "Telemedicine")], a: 2,
            why: b("এটা লেখা চুরি।", "It's stealing writing.")},
          {q: b("অন্যের ছবি ব্যবহার করলে কী উল্লেখ করা উচিত?", "What should you include when using someone else's picture?"),
            o: [b("নিজের নাম", "Your own name"), b("সৃষ্টিকর্তার নাম ও উৎস", "The creator's name and source"), b("ছবির দাম", "The price of the picture"), b("কিছুই না", "Nothing")], a: 1,
            why: b("একে ক্রেডিট দেওয়া বলে।", "This is called giving credit.")},
          {q: b("ডিজিটাল ছাপ সম্পর্কে—", "About the digital footprint:"),
            st: [b("অনলাইনের পোস্ট ও মন্তব্য দিয়ে তৈরি হয়", "it's made of online posts and comments"), b("পোস্ট মুছলেও স্ক্রিনশটে থেকে যেতে পারে", "it can survive in screenshots after a post is deleted"), b("কিছুদিন পর নিজে থেকেই সব মুছে যায়", "it all disappears by itself after a while")],
            o: I2, a: 0, why: b("নিজে থেকে মোছে না, তাই iii ঠিক নয়।", "It doesn't vanish by itself, so iii is wrong.")},
          {q: b("পাইরেটেড সফটওয়্যারের একটা ঝুঁকি কী?", "What's one risk of pirated software?"),
            o: [b("বেশি দ্রুত চলে", "It runs faster"), b("বিদ্যুৎ কম লাগে", "It uses less power"), b("পর্দা বড় হয়", "The screen gets bigger"), b("ভাইরাস থাকতে পারে", "It may contain viruses")], a: 3,
            why: b("নকল কপিতে প্রায়ই ক্ষতিকর প্রোগ্রাম লুকানো থাকে।", "Copies often hide harmful programs.")},
          {q: b("রাগ হলে অনলাইনে প্রথমে কী করা উচিত?", "When you're angry online, what should you do first?"),
            o: [b("একটু থেমে শান্ত হওয়া", "Pause and calm down"), b("সাথে সাথে কড়া উত্তর দেওয়া", "Reply harshly straight away"), b("সবাইকে শেয়ার করা", "Share it with everyone"), b("অন্যকে নিয়ে ঠাট্টা করা", "Make fun of someone else")], a: 0,
            why: b("রাগের মাথায় লেখা বার্তা পরে আফসোস আনে।", "Messages written in anger are often regretted.")}
        ]},

      {id: "cq", type: "cq", h: b("শাহেদের ভিডিও চ্যানেল", "Shahed's video channel"),
        stem: [b("শাহেদ একটা ভিডিও চ্যানেল খুলেছে। ভিডিওতে সে একটা জনপ্রিয় গান পুরোটা বাজায়, অন্য চ্যানেলের ক্লিপ কেটে বসায়, আর ভিডিও বানায় ফুটপাত থেকে কেনা নকল সফটওয়্যারে। একদিন তার চ্যানেলে নোটিশ এল যে গানের মালিক আপত্তি করেছেন। তার বোন বলল, \"বিনা মূল্যের সফটওয়্যারেও ভিডিও বানানো যায়, আর নিজের গান বা অনুমতি দেওয়া গান ব্যবহার করা যায়।\"", "Shahed started a video channel. In his videos he plays a popular song in full, cuts in clips from other channels, and edits with pirated software bought from a pavement stall. One day a notice arrived: the song's owner had objected. His sister said, \"You can edit with free software, and use your own music or music you have permission for.\"")],
        parts: [
          {lv: "k", m: 1, q: b("পাইরেসি কী?", "What is piracy?"),
            ans: b("অনুমতি ছাড়া কারও সৃষ্টি, যেমন সফটওয়্যার, গান বা সিনেমা, কপি করে ব্যবহার বা বিক্রি করাকে পাইরেসি বলে।", "Piracy is copying, using or selling someone's creation, such as software, a song or a film, without permission.")},
          {lv: "u", m: 2, q: b("ওপেন সোর্স সফটওয়্যার বলতে কী বোঝায়?", "What does open-source software mean?"),
            ans: b("যে সফটওয়্যার বিনা মূল্যে ব্যবহার করা যায় এবং যার ভেতরের কোড সবার জন্য খোলা, যাতে যে কেউ দেখে উন্নত করতে পারে, তাকে ওপেন সোর্স সফটওয়্যার বলে। যেমন লিব্রেঅফিস আর লিনাক্স।", "Open-source software is free to use and its code is open to everyone, so anyone can read and improve it. Examples are LibreOffice and Linux."),
            pts: [b("বিনা মূল্যে", "Free of charge"), b("কোড খোলা", "Open code")]},
          {lv: "a", m: 3, q: b("শাহেদ কোন কোন উপায়ে অন্যের মেধাসম্পদের অধিকার ভেঙেছে, ব্যাখ্যা করো।", "Explain how Shahed broke other people's rights over their work."),
            ans: b("প্রথমত, গানের মালিকের অনুমতি ছাড়াই সে পুরো গান বাজিয়েছে, তাই মালিক আপত্তি করেছেন। দ্বিতীয়ত, অন্য চ্যানেলের ক্লিপ কেটে নিজের ভিডিওতে বসিয়েছে, অর্থাৎ অন্যের পরিশ্রম নিজের কাজে লাগিয়েছে কৃতজ্ঞতা বা অনুমতি ছাড়া। তৃতীয়ত, নকল সফটওয়্যার ব্যবহার করেছে, যা সফটওয়্যার পাইরেসি। তিনটিই কপিরাইট ভাঙার উদাহরণ।", "First, he played the full song without the owner's permission, which is why the owner objected. Second, he cut clips from other channels into his own videos, using others' work without permission or credit. Third, he used pirated software, which is software piracy. All three break copyright."),
            pts: [b("গানের অনুমতি নেই", "No permission for the song"), b("অন্যের ক্লিপ", "Other people's clips"), b("নকল সফটওয়্যার", "Pirated software")]},
          {lv: "h", m: 4, q: b("শাহেদের বোনের পরামর্শ কতটা যুক্তিসংগত? বিশ্লেষণ করো।", "How sensible is his sister's advice? Analyse it."),
            ans: [b("বোনের পরামর্শ খুবই যুক্তিসংগত। বিনা মূল্যের ওপেন সোর্স সফটওয়্যারে ভিডিও বানালে শাহেদকে আর পাইরেসি করতে হবে না, টাকাও লাগবে না, আর নকল সফটওয়্যারের ভাইরাসের ঝুঁকিও থাকবে না। নিজের বানানো গান বা যে গান ব্যবহারের অনুমতি আছে, তা বাজালে কপিরাইটের আপত্তি আসবে না, চ্যানেলও বন্ধ হওয়ার ভয় থাকবে না।", "The advice is very sensible. Editing with free open-source software means no piracy, no cost and no virus risk from pirated copies. Using his own music, or music he has permission for, means no copyright objections and no risk of losing the channel."),
              b("এতে শুধু আইন মানা হবে তা নয়, অন্য শিল্পীদের পরিশ্রমকেও সম্মান করা হবে। তার নিজের ভিডিও কেউ চুরি করলে তারও খারাপ লাগত। তাই নৈতিকভাবেও এটাই সঠিক পথ। অন্য কারও ক্লিপ লাগলে অনুমতি নিয়ে নাম উল্লেখ করে ব্যবহার করতে পারে।", "It isn't only about obeying the law; it respects other creators' work. He'd feel bad if someone stole his videos too. So it's also the right thing ethically. If he needs someone's clip, he can ask permission and credit them.")],
            pts: [b("ওপেন সোর্সের সুবিধা", "Benefits of open source"), b("অনুমতি দেওয়া গানের সুবিধা", "Benefits of licensed music"), b("নৈতিক দিক", "The ethical side"), b("ক্লিপের জন্য অনুমতি ও ক্রেডিট", "Permission and credit for clips")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
