/* Class 7, Chapter 6 (new in the 2027 book): Solving problems through programming.
   Built from news reports of the 2027 book's plan (algorithms and pseudocode). Original teaching text written for this site,
   not copied from the NCTB book. Check against the printed book once NCTB posts it. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  function code() { return Array.prototype.slice.call(arguments).join("\n"); }

  window.ICT.chapters["7-6"] = {
    cls: "7", n: 6, mins: 100,
    title: b("প্রোগ্রামিংয়ের মাধ্যমে সমস্যা সমাধান", "Solving problems through programming"),
    blurb: b("ভালো অ্যালগরিদমের বৈশিষ্ট্য, সিউডোকোডে ধাপ লেখা, \"যদি-নইলে\" দিয়ে সিদ্ধান্ত, \"যতক্ষণ\" দিয়ে পুনরাবৃত্তি, ধাপে ধাপে চালিয়ে দেখা, আর ভুল খুঁজে ঠিক করা।",
      "What makes a good algorithm, writing steps as pseudocode, decisions with \"if-else\", repeating with \"while\", running it step by step, and finding and fixing mistakes."),
    outcomes: [
      b("ভালো অ্যালগরিদমের বৈশিষ্ট্যগুলো বলতে পারবে", "Name the features of a good algorithm"),
      b("সিউডোকোড কী তা বলতে আর সহজ সিউডোকোড লিখতে পারবে", "Say what pseudocode is and write simple pseudocode"),
      b("\"যদি-নইলে\" দিয়ে সিদ্ধান্তের ধাপ লিখতে পারবে", "Write a decision step with \"if-else\""),
      b("\"যতক্ষণ\" দিয়ে একটা কাজ বারবার করাতে পারবে", "Repeat a job with \"while\""),
      b("একটা সিউডোকোড ধাপে ধাপে চালিয়ে ফলাফল বের করতে পারবে", "Run pseudocode step by step and work out the result"),
      b("অ্যালগরিদমের ভুল খুঁজে ঠিক করতে পারবে", "Find and fix a mistake in an algorithm")
    ],
    summary: [
      b("ভালো অ্যালগরিদমে ইনপুট আর আউটপুট থাকে, প্রতিটা ধাপ স্পষ্ট হয়, ধাপগুলো ঠিক ক্রমে থাকে, আর নির্দিষ্ট সংখ্যক ধাপে কাজ শেষ হয়।", "A good algorithm has input and output, every step is clear, the steps are in order, and it finishes in a set number of steps."),
      b("সিউডোকোড হলো প্রোগ্রামের মতো করে সাজানো, কিন্তু সাধারণ ভাষায় লেখা ধাপ। কোনো নির্দিষ্ট প্রোগ্রামিং ভাষার নিয়ম মানতে হয় না।", "Pseudocode is steps laid out like a program but written in everyday language. It doesn't follow the rules of any one programming language."),
      b("\"যদি … তাহলে … নইলে …\" দিয়ে শর্ত দেখে দুই পথের একটা বেছে নেওয়া হয়।", "\"If … then … else …\" checks a condition and picks one of two paths."),
      b("\"যতক্ষণ\" শর্ত সত্য থাকে ততক্ষণ ভেতরের ধাপগুলো বারবার চলে; শর্ত কখনো মিথ্যা না হলে কাজ আর থামে না।", "\"While\" repeats the steps inside as long as the condition is true; if it never becomes false, the job never stops."),
      b("প্রোগ্রাম লেখার আগে সিউডোকোড লিখে ধাপে ধাপে চালিয়ে দেখলে ভুল সহজে ধরা পড়ে।", "Writing pseudocode and running it step by step before writing a program makes mistakes easy to catch.")
    ],
    teacher: {
      flow: [
        {m: 6, t: b("শুরুর প্রশ্ন: রিনার ফলাফল। বোর্ডে লিখুন \"নম্বর দেখে বলো পাস না ফেল\", আর জিজ্ঞেস করুন কম্পিউটার কীভাবে বুঝবে।", "Opening question: Rina's result. Write \"look at the marks and say pass or fail\" on the board and ask how a computer would know.")},
        {m: 12, t: b("ভালো অ্যালগরিদমের পাঁচ বৈশিষ্ট্য, তারপর স্পষ্ট-অস্পষ্ট ধাপের বাছাই খেলা।", "The five features of a good algorithm, then the clear-or-vague sorting game.")},
        {m: 15, t: b("সিউডোকোড আর \"যদি-নইলে\"। প্রজেক্টরে পাস-ফেলের সিউডোকোড ধাপে ধাপে চালান; প্রতি ধাপের আগে ক্লাসকে অনুমান করতে বলুন।", "Pseudocode and \"if-else\". Step through the pass-or-fail pseudocode on the projector; ask the class to guess before each step.")},
        {m: 10, t: b("বড় সংখ্যা খোঁজার সিউডোকোড সাজানো আর সিদ্ধান্তের ধাপ ধরার খেলা।", "Ordering the bigger-number pseudocode and the catch-the-decision game.")},
        {m: 15, t: b("\"যতক্ষণ\" লুপ, গোনার সিউডোকোড ধাপে ধাপে, তারপর রোবট খেলা। দ্রুত শেষ করা জোড়াদের তিন নম্বর লেভেল দিন।", "The \"while\" loop, stepping through the counting pseudocode, then the robot game. Give pairs who finish early the third level.")},
        {m: 10, t: b("বাগ খোঁজা: যে লুপ থামে না। ক্লাসকে বলুন, বোর্ডে লেখা লুপটা কতবার চলবে।", "Bug hunting: the loop that never stops. Ask the class how many times the loop on the board will run.")},
        {m: 32, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে। প্রতিটা দল নিজের সিউডোকোড বোর্ডে লিখে অন্য দলকে দিয়ে চালিয়ে দেখাবে।", "MCQs together; the creative question in groups. Each group writes its pseudocode on the board and another group runs it.")}
      ],
      discuss: [
        b("রান্নার রেসিপি কি অ্যালগরিদম? এতে কোন বৈশিষ্ট্য ঠিক আছে, আর কোনটা অস্পষ্ট (যেমন \"লবণ পরিমাণমতো\")?", "Is a recipe an algorithm? Which features does it have, and what is vague (like \"salt to taste\")?"),
        b("রাস্তা পার হওয়ার নিয়মকে \"যদি-নইলে\" দিয়ে কীভাবে লিখবে?", "How would you write the rules for crossing a road with \"if-else\"?"),
        b("প্রোগ্রাম লেখার আগে সিউডোকোড লিখলে কী লাভ?", "What do you gain by writing pseudocode before the program?")
      ],
      homework: b("তোমার বাসায় পানির ট্যাংক ভরার মোটর চালানোর একটা সিউডোকোড লেখো: ট্যাংক ভরা না হওয়া পর্যন্ত মোটর চলবে, ভরে গেলে বন্ধ হবে। কোথায় \"যতক্ষণ\" আর কোথায় \"যদি\" লাগল, দাগ দিয়ে দেখাও।",
        "Write pseudocode for the pump that fills the water tank at home: the motor runs until the tank is full, then switches off. Underline where you needed \"while\" and where you needed \"if\".")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("রিনার ফলাফল", "Rina's result"),
        p: b("রিনার স্কুল একটা ছোট প্রোগ্রাম বানাতে চায়, যেটা প্রত্যেক শিক্ষার্থীর নম্বর দেখে বলে দেবে \"পাস\" না \"ফেল\"। পাস নম্বর ৩৩। প্রোগ্রামার আগে খাতায় ধাপগুলো লিখছেন।",
          "Rina's school wants a small program that looks at each student's marks and says \"pass\" or \"fail\". The pass mark is 33. The programmer is first writing the steps in a notebook."),
        q: b("ধাপগুলোর মধ্যে কোনটা না থাকলে প্রোগ্রাম কাজই করবে না?", "Which step must be there, or the program won't work at all?"),
        opts: [
          {t: b("\"ফলাফল সুন্দর রঙে দেখাও\"", "\"Show the result in a nice colour\""), s: 0,
            res: b("রং থাকলে ভালো, কিন্তু রং ছাড়াও প্রোগ্রাম ঠিক উত্তর দিতে পারে।", "Colour is nice, but the program can give the right answer without it.")},
          {t: b("\"যদি নম্বর ৩৩ বা তার বেশি হয়, তাহলে পাস দেখাও; নইলে ফেল দেখাও\"", "\"If the marks are 33 or more, show pass; otherwise show fail\""), s: 2,
            res: b("ঠিক। প্রোগ্রামকে শর্ত দেখে দুই পথের একটা বেছে নিতে হবে। এমন ধাপকে বলে সিদ্ধান্তের ধাপ। আজ শিখবে কীভাবে এমন ধাপ সাধারণ ভাষায়, প্রোগ্রামের মতো করে লেখা যায়।",
              "Right. The program has to check a condition and choose one of two paths. That's called a decision step. Today you'll learn how to write steps like this in plain language, laid out like a program.")},
          {t: b("\"শিক্ষার্থীর নাম বড় হাতে লেখো\"", "\"Write the student's name in capitals\""), s: 1,
            res: b("নাম দেখানো কাজে লাগে, কিন্তু পাস-ফেল ঠিক করতে নাম লাগে না।", "Showing the name helps, but you don't need it to decide pass or fail.")}
        ]},

      {id: "good", type: "lesson", tag: b("ভালো অ্যালগরিদম", "A good algorithm"),
        h: b("ভালো অ্যালগরিদমের পাঁচ বৈশিষ্ট্য", "Five features of a good algorithm"),
        p: b("ষষ্ঠ শ্রেণিতে শিখেছ, কোনো কাজ শেষ করার ঠিক ক্রমে সাজানো ধাপই অ্যালগরিদম। কিন্তু সব ধাপের তালিকা কম্পিউটারের কাজে লাগে না। ভালো অ্যালগরিদম চেনার উপায়:",
          "In Class 6 you learned that an algorithm is the steps for a job, in the right order. But not every list of steps works for a computer. Here's how to recognise a good algorithm:"),
        terms: [
          [b("ইনপুট", "Input"), b("কাজ শুরু করতে যা লাগে, যেমন শিক্ষার্থীর নম্বর", "What the job needs to start with, like a student's marks")],
          [b("আউটপুট", "Output"), b("কাজ শেষে যা পাওয়া যায়, যেমন \"পাস\" বা \"ফেল\"", "What you get at the end, like \"pass\" or \"fail\"")],
          [b("স্পষ্টতা", "Clear steps"), b("প্রতিটা ধাপের একটাই মানে; \"একটু\", \"মোটামুটি\" চলবে না", "Each step means exactly one thing; no \"a bit\" or \"roughly\"")],
          [b("ক্রম", "Order"), b("ধাপগুলো ঠিক আগে-পরে সাজানো", "The steps come in the right order")],
          [b("সসীমতা", "Finishes"), b("নির্দিষ্ট সংখ্যক ধাপ পরে কাজ শেষ হয়, অনন্তকাল চলে না", "The job ends after a set number of steps; it doesn't go on forever")]
        ],
        box: {t: b("একই সমস্যার একাধিক অ্যালগরিদম থাকতে পারে। যেটাতে কম ধাপে ঠিক উত্তর আসে, সেটাই সাধারণত ভালো।", "One problem can have several algorithms. The one that gets the right answer in fewer steps is usually better.")}},

      {id: "clearSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন ধাপ কম্পিউটার বুঝবে?", "Which steps can a computer follow?"),
        buckets: [b("স্পষ্ট ধাপ", "Clear step"), b("অস্পষ্ট ধাপ", "Vague step")],
        items: [
          {t: b("দুটো সংখ্যা যোগ করো", "Add the two numbers"), b: 0},
          {t: b("৫ মিনিট অপেক্ষা করো", "Wait 5 minutes"), b: 0},
          {t: b("নম্বর ৩৩-এর কম হলে \"ফেল\" দেখাও", "If the marks are under 33, show \"fail\""), b: 0},
          {t: b("৩ বার হাততালি দাও", "Clap 3 times"), b: 0},
          {t: b("একটু সামনে যাও", "Go forward a bit"), b: 1},
          {t: b("পরিমাণমতো লবণ দাও", "Add salt to taste"), b: 1},
          {t: b("ভালো একটা সংখ্যা বেছে নাও", "Pick a good number"), b: 1},
          {t: b("কিছুক্ষণ পর থামো", "Stop after a while"), b: 1}
        ]},

      {id: "pseudo", type: "lesson", tag: b("সিউডোকোড", "Pseudocode"),
        h: b("সিউডোকোড: প্রোগ্রামের খসড়া", "Pseudocode: a draft of the program"),
        p: b("প্রোগ্রাম লেখার আগে প্রোগ্রামাররা ধাপগুলো সাধারণ ভাষায়, প্রোগ্রামের মতো করে সাজিয়ে লেখেন। একে বলে **সিউডোকোড** (pseudo মানে নকল)। এটা কম্পিউটারে চলে না, কিন্তু মানুষ সহজে পড়তে পারে, আর পরে যেকোনো ভাষায় প্রোগ্রাম লেখা যায়।",
          "Before writing a program, programmers lay out the steps in everyday language, shaped like a program. This is called **pseudocode** (pseudo means fake). It doesn't run on a computer, but people can read it easily, and it can later be turned into a program in any language."),
        mock: {type: "code", file: "পাস-ফেল", src: code("শুরু", "ইনপুট নাও: নম্বর", "যদি নম্বর ≥ ৩৩ হয়, তাহলে", "    দেখাও \"পাস\"", "নইলে", "    দেখাও \"ফেল\"", "শেষ")},
        terms: [
          [b("শুরু / শেষ", "Start / End"), b("কোথা থেকে কাজ শুরু আর কোথায় থামবে", "Where the job starts and where it stops")],
          [b("ইনপুট নাও", "Take input"), b("ব্যবহারকারীর কাছ থেকে তথ্য নেওয়া", "Get information from the user")],
          [b("যদি … তাহলে … নইলে", "If … then … else"), b("শর্ত সত্য হলে এক পথ, মিথ্যা হলে আরেক পথ", "One path if the condition is true, another if it's false")],
          [b("দেখাও", "Show"), b("ফলাফল পর্দায় দেখানো (আউটপুট)", "Put the result on the screen (output)")]
        ],
        box: {t: b("লক্ষ করো, \"তাহলে\" আর \"নইলে\"-র নিচের লাইনগুলো একটু ভেতরে সরিয়ে লেখা। এতে বোঝা যায় কোন ধাপ কোন পথের অংশ।", "Notice that the lines under \"then\" and \"else\" are pushed in a little. That shows which step belongs to which path.")}},

      {id: "tracePass", type: "trace", tag: b("ধাপে ধাপে", "Step by step"),
        h: b("রিনা পেল ৪৫", "Rina got 45"),
        p: b("▶ চেপে এক ধাপ করে চালাও। নম্বর ৪৫ হলে কোন পথে যায় দেখো।", "Press ▶ to run one step at a time. Watch which path 45 marks takes."),
        file: "পাস-ফেল", src: code("শুরু", "ইনপুট নাও: নম্বর", "যদি নম্বর ≥ ৩৩ হয়, তাহলে", "    দেখাও \"পাস\"", "নইলে", "    দেখাও \"ফেল\"", "শেষ"),
        vars: ["নম্বর"],
        steps: [
          {line: 1, vars: {}, note: b("কাজ শুরু", "The job starts")},
          {line: 2, vars: {"নম্বর": 45}, note: b("রিনার নম্বর ৪৫ নেওয়া হলো", "Rina's marks, 45, are taken in")},
          {line: 3, vars: {"নম্বর": 45}, note: b("৪৫ ≥ ৩৩? হ্যাঁ, শর্ত সত্য", "45 ≥ 33? Yes, the condition is true")},
          {line: 4, vars: {"নম্বর": 45}, out: "পাস"},
          {line: 7, vars: {"নম্বর": 45}, note: b("শর্ত সত্য হওয়ায় \"নইলে\"-র অংশ বাদ পড়ল, কাজ শেষ", "The condition was true, so the \"else\" part was skipped; the job ends")}
        ],
        after: b("নম্বর ২০ হলে লাইন ৩-এ শর্ত মিথ্যা হতো, তখন লাইন ৪ বাদ দিয়ে লাইন ৬ চলত, আর দেখাত \"ফেল\"। আর নম্বর ঠিক ৩৩ হলে? ≥ মানে \"সমান বা বেশি\", তাই পাস।",
          "With 20 marks the condition on line 3 would be false, so line 4 would be skipped, line 6 would run and show \"fail\". And with exactly 33? ≥ means \"equal or more\", so it's a pass."),
        tnote: b("ক্লাসকে জিজ্ঞেস করুন: ≥ এর বদলে > লিখলে ঠিক ৩৩ পাওয়া শিক্ষার্থীর কী হতো? (ফেল দেখাত, যা ভুল)", "Ask the class: if we wrote > instead of ≥, what would happen to a student with exactly 33? (It would show fail, which is wrong)")},

      {id: "bigOrder", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("দুটো সংখ্যার মধ্যে বড়টা খোঁজো", "Find the bigger of two numbers"),
        steps: [
          b("শুরু", "Start"),
          b("ইনপুট নাও: ক, খ", "Take input: a, b"),
          b("যদি ক > খ হয়, তাহলে দেখাও \"ক বড়\"", "If a > b, then show \"a is bigger\""),
          b("নইলে দেখাও \"খ বড় বা সমান\"", "Else show \"b is bigger or equal\""),
          b("শেষ", "End")],
        after: b("ইনপুট নেওয়ার আগে তুলনা করা যায় না, কারণ তখনো সংখ্যা দুটো জানাই নেই। তাই \"ইনপুট নাও\" সবসময় সিদ্ধান্তের আগে।", "You can't compare before taking the input, because the numbers aren't known yet. That's why \"take input\" always comes before the decision.")},

      {id: "decideCatch", type: "game", game: "catch", need: 5, tag: b("খেলা", "Game"),
        h: b("সিদ্ধান্তের ধাপ ধরো!", "Catch the decision steps!"),
        how: b("ওপর থেকে নানা ধাপ পড়ছে। যেগুলোতে শর্ত দেখে সিদ্ধান্ত নিতে হয়, শুধু সেগুলোতে চাপ দাও। ৫টা ধরলেই জয়!", "Steps are falling from the top. Tap only the ones that check a condition to make a decision. Catch 5 to win!"),
        target: b("সিদ্ধান্তের ধাপ", "Decision steps"),
        items: [
          {t: b("যদি বৃষ্টি হয়, ছাতা নাও", "If it rains, take an umbrella"), ok: true},
          {t: b("যদি সিগন্যাল লাল হয়, থামো", "If the signal is red, stop"), ok: true},
          {t: b("যদি ফোনের চার্জ ২০%-এর কম হয়, চার্জে দাও", "If the phone is under 20%, charge it"), ok: true},
          {t: b("যদি পানি ফোটে, চুলা কমাও", "If the water boils, turn the stove down"), ok: true},
          {t: b("যদি নম্বর ৮০ বা বেশি হয়, A+ দেখাও", "If the marks are 80 or more, show A+"), ok: true},
          {t: b("যদি পাসওয়ার্ড মেলে, ঢুকতে দাও", "If the password matches, let them in"), ok: true},
          {t: b("দুটো সংখ্যা যোগ করো", "Add two numbers"), ok: false},
          {t: b("ইনপুট নাও: নাম", "Take input: name"), ok: false},
          {t: b("দেখাও \"স্বাগতম\"", "Show \"Welcome\""), ok: false},
          {t: b("শেষ", "End"), ok: false}
        ],
        tnote: b("খেলার পর প্রতিটা \"যদি\"-ধাপের জন্য শিক্ষার্থীদের একটা \"নইলে\" অংশ বানাতে বলুন, যেমন \"নইলে ছাতা রেখে যাও\"।", "After the game, ask students to add an \"else\" part to each \"if\" step, like \"else leave the umbrella\".")},

      {id: "whileLoop", type: "lesson", tag: b("পুনরাবৃত্তি", "Repetition"),
        h: b("\"যতক্ষণ\": শর্ত সত্য, ততক্ষণ চলবে", "\"While\": keep going as long as it's true"),
        p: b("মা বললেন, \"বালতি না ভরা পর্যন্ত পানি ঢালতে থাকো।\" এখানে কতবার ঢালতে হবে বলা নেই; শর্তটাই বলে দেয় কখন থামতে হবে। সিউডোকোডে এমন পুনরাবৃত্তি লেখা হয় **যতক্ষণ** দিয়ে।",
          "Mum says, \"Keep pouring water until the bucket is full.\" She doesn't say how many times; the condition tells you when to stop. In pseudocode this kind of repeat is written with **while**."),
        mock: {type: "code", file: "গোনা", src: code("শুরু", "গণনা = ১", "যতক্ষণ গণনা ≤ ৩, ততক্ষণ", "    দেখাও গণনা", "    গণনা = গণনা + ১", "শেষ")},
        pts: [
          b("প্রতিবার ঘোরার আগে শর্ত পরীক্ষা হয়।", "The condition is checked before every round."),
          b("শর্ত সত্য হলে ভেতরের ধাপগুলো চলে, তারপর আবার শর্তে ফিরে আসে।", "If it's true, the steps inside run, then it goes back to the condition."),
          b("শর্ত মিথ্যা হলেই লুপ থেকে বেরিয়ে পরের ধাপে যায়।", "As soon as it's false, it leaves the loop and moves to the next step.")
        ],
        box: {t: b("\"গণনা = গণনা + ১\" মানে গণনার আগের মানের সাথে ১ যোগ করে আবার গণনায় রাখো। এই ধাপ বাদ দিলে কী হবে, একটু পরেই দেখবে!", "\"count = count + 1\" means add 1 to count's old value and store it back in count. You'll soon see what happens if this step is left out!")}},

      {id: "traceCount", type: "trace", tag: b("ধাপে ধাপে", "Step by step"),
        h: b("১ থেকে ৩ গোনা", "Counting from 1 to 3"),
        p: b("প্রতি ধাপের আগে অনুমান করো, গণনার মান কত হবে আর পর্দায় কী আসবে।", "Before each step, guess what count will be and what appears on the screen."),
        file: "গোনা", src: code("শুরু", "গণনা = ১", "যতক্ষণ গণনা ≤ ৩, ততক্ষণ", "    দেখাও গণনা", "    গণনা = গণনা + ১", "শেষ"),
        vars: ["গণনা"],
        steps: [
          {line: 1, vars: {}, note: b("কাজ শুরু", "The job starts")},
          {line: 2, vars: {"গণনা": 1}, note: b("গণনায় ১ রাখা হলো", "count gets 1")},
          {line: 3, vars: {"গণনা": 1}, note: b("১ ≤ ৩? সত্য, ভেতরে ঢোকো", "1 ≤ 3? True, go inside")},
          {line: 4, vars: {"গণনা": 1}, out: "১"},
          {line: 5, vars: {"গণনা": 2}, note: "১ + ১ = ২"},
          {line: 3, vars: {"গণনা": 2}, note: b("২ ≤ ৩? সত্য", "2 ≤ 3? True")},
          {line: 4, vars: {"গণনা": 2}, out: "২"},
          {line: 5, vars: {"গণনা": 3}, note: "২ + ১ = ৩"},
          {line: 3, vars: {"গণনা": 3}, note: b("৩ ≤ ৩? সত্য", "3 ≤ 3? True")},
          {line: 4, vars: {"গণনা": 3}, out: "৩"},
          {line: 5, vars: {"গণনা": 4}, note: "৩ + ১ = ৪"},
          {line: 3, vars: {"গণনা": 4}, note: b("৪ ≤ ৩? মিথ্যা, লুপ থেকে বেরোও", "4 ≤ 3? False, leave the loop")},
          {line: 6, vars: {"গণনা": 4}, note: b("কাজ শেষ", "The job ends")}
        ],
        after: b("লুপের ভেতরের দুটো ধাপ তিনবার চলল, কিন্তু শর্ত পরীক্ষা হলো চারবার। শেষবার মিথ্যা হওয়াতেই লুপ থামল। কাজ শেষে গণনার মান ৪, ৩ নয়।",
          "The two steps inside the loop ran three times, but the condition was checked four times. The last check was false, and that's what stopped the loop. At the end count is 4, not 3."),
        tnote: b("প্রশ্ন করুন: ১ থেকে ১০ পর্যন্ত দেখাতে কোন একটা জিনিস বদলাতে হবে? (৩-এর জায়গায় ১০)", "Ask: what single thing changes to show 1 to 10? (10 in place of 3)")},

      {id: "robo", type: "game", game: "robot", tag: b("খেলা", "Game"),
        h: b("রোবটের গোলকধাঁধা", "The robot's maze"),
        how: b("ব্লক দিয়ে প্রোগ্রাম বানাও, তারপর ▶ চালাও। ব্লকের সংখ্যা বাঁধা, তাই যে অংশ বারবার আসে সেটা লুপে ভরো।", "Build a program with blocks, then press ▶ Run. Blocks are limited, so put the part that repeats into a loop."),
        levels: [
          {map: ["S..", "##.", "G.."], dir: 1, max: 4, loop: true, hint: b("পথটা দেখো: এগোও, এগোও, ডানে ঘোরো… এই তিনটা ধাপ কয়বার আসছে? পতাকায় পৌঁছালে রোবট নিজেই থেমে যায়।", "Look at the path: forward, forward, turn right… how many times do these three steps come? The robot stops by itself when it reaches the flag.")},
          {map: ["S###", "..##", "#..#", "##.G"], dir: 2, max: 5, loop: true, hint: b("রোবট নিচের দিকে মুখ করে আছে। সিঁড়ির মতো নামতে হবে: কোন চারটা ধাপ বারবার আসছে?", "The robot faces down. It goes down like a staircase: which four steps keep repeating?")},
          {map: ["S......", "######.", "G......"], dir: 1, max: 8, loop: true, hint: b("ডানে গিয়ে ঘুরে আবার বাঁয়ে ফিরতে হবে। লম্বা দুই সারির জন্য দুটো আলাদা লুপ লাগবে।", "Go right, turn round and come back left. The two long rows need two separate loops.")}
        ],
        tnote: b("প্রতিটা লেভেলের সমাধান আগে বোর্ডে সিউডোকোডে লেখান, যেমন \"৪ বার পুনরাবৃত্তি: এগোও\"। তারপর ব্লক সাজাতে দিন।", "For each level, have students write the solution as pseudocode on the board first, like \"repeat 4 times: forward\". Then let them lay out the blocks.")},

      {id: "bug", type: "choice", tag: b("বাগ খোঁজো", "Find the bug"),
        h: b("যে লুপ থামেই না", "The loop that never stops"),
        p: b("তানিম ১ থেকে ৫ পর্যন্ত দেখানোর সিউডোকোড লিখল: \"শুরু → গণনা = ১ → যতক্ষণ গণনা ≤ ৫, ততক্ষণ: দেখাও গণনা → শেষ\"। খাতায় চালিয়ে দেখল, ১, ১, ১, ১… দেখাতেই থাকছে।",
          "Tanim wrote pseudocode to show 1 to 5: \"Start → count = 1 → while count ≤ 5: show count → End\". When he ran it in his notebook, it kept showing 1, 1, 1, 1…"),
        q: b("ভুলটা কোথায়?", "Where is the mistake?"),
        opts: [
          {t: b("শর্তে ≤ না লিখে < লিখতে হতো", "The condition should use < instead of ≤"), s: 0,
            res: b("< লিখলে ১ থেকে ৪ দেখাত, কিন্তু লুপ তখনো থামত না, কারণ গণনা বদলাচ্ছেই না।", "With < it would aim for 1 to 4, but the loop still wouldn't stop, because count never changes.")},
          {t: b("লুপের ভেতরে \"গণনা = গণনা + ১\" নেই, তাই গণনা চিরকাল ১-ই থাকে", "There's no \"count = count + 1\" inside the loop, so count stays 1 forever"), s: 2,
            res: b("ঠিক ধরেছ। গণনা না বাড়লে শর্ত কখনো মিথ্যা হয় না, আর লুপ অনন্তকাল চলে। একে বলে **অসীম লুপ**। এতে ভালো অ্যালগরিদমের \"সসীমতা\" বৈশিষ্ট্য ভেঙে যায়।",
              "Spot on. If count never grows, the condition never becomes false, and the loop runs forever. That's an **infinite loop**. It breaks the \"finishes\" feature of a good algorithm.")},
          {t: b("\"শুরু\" লেখার দরকার ছিল না", "There was no need to write \"Start\""), s: 0,
            res: b("\"শুরু\" লেখা ঠিকই আছে; এটা বলে কাজ কোথা থেকে শুরু।", "Writing \"Start\" is fine; it shows where the job begins.")}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("সাধারণ ভাষায়, প্রোগ্রামের মতো করে সাজিয়ে লেখা ধাপকে কী বলে?", "What are steps written in everyday language, laid out like a program, called?"),
            o: [b("সিউডোকোড", "Pseudocode"), b("হার্ডওয়্যার", "Hardware"), b("ইউনিকোড", "Unicode"), b("ব্রাউজার", "Browser")], a: 0,
            why: b("সিউডোকোড মানে প্রোগ্রামের খসড়া।", "Pseudocode is a draft of a program.")},
          {q: b("\"পরিমাণমতো লবণ দাও\" ধাপে ভালো অ্যালগরিদমের কোন বৈশিষ্ট্য নেই?", "Which feature of a good algorithm is missing from \"add salt to taste\"?"),
            o: [b("ইনপুট", "Input"), b("স্পষ্টতা", "Clear steps"), b("আউটপুট", "Output"), b("ক্রম", "Order")], a: 1,
            why: b("\"পরিমাণমতো\" মানে একেকজনের কাছে একেক রকম।", "\"To taste\" means something different to everyone.")},
          {q: b("শর্ত দেখে দুই পথের একটা বেছে নিতে কোনটা ব্যবহার হয়?", "What is used to pick one of two paths by checking a condition?"),
            o: [b("যতক্ষণ", "While"), b("দেখাও", "Show"), b("যদি … নইলে", "If … else"), b("শুরু", "Start")], a: 2,
            why: b("যদি-নইলে হলো সিদ্ধান্তের ধাপ।", "If-else is the decision step.")},
          {q: b("\"গণনা = ১; যতক্ষণ গণনা ≤ ৪: দেখাও গণনা, গণনা = গণনা + ১\" চালালে কয়টা সংখ্যা দেখাবে?", "How many numbers does \"count = 1; while count ≤ 4: show count, count = count + 1\" show?"),
            o: [b("৩টি", "3"), b("৪টি", "4"), b("৫টি", "5"), b("অসংখ্য", "Endless")], a: 1,
            why: b("১, ২, ৩, ৪ দেখিয়ে গণনা ৫ হলে থামে।", "It shows 1, 2, 3, 4 and stops when count reaches 5.")},
          {q: b("যে লুপের শর্ত কখনো মিথ্যা হয় না, তাকে কী বলে?", "What is a loop whose condition never becomes false called?"),
            o: [b("অসীম লুপ", "Infinite loop"), b("ছোট লুপ", "Short loop"), b("শর্ত লুপ", "Condition loop"), b("শেষ লুপ", "End loop")], a: 0,
            why: b("এমন লুপ কখনো থামে না।", "Such a loop never stops.")},
          {q: b("দুটো সংখ্যার বড়টা খোঁজার সিউডোকোডে \"ইনপুট নাও\" ধাপ কোথায় বসবে?", "In pseudocode to find the bigger of two numbers, where does \"take input\" go?"),
            o: [b("তুলনার পরে", "After the comparison"), b("শেষে", "At the end"), b("তুলনার আগে", "Before the comparison"), b("লাগবেই না", "It isn't needed")], a: 2,
            why: b("সংখ্যা জানার আগে তুলনা করা যায় না।", "You can't compare numbers before you know them.")}
        ]},

      {id: "cq", type: "cq", h: b("পানির ট্যাংকের মোটর", "The water tank pump"),
        stem: [b("সাকিবদের বাসার ছাদে একটা পানির ট্যাংক আছে। প্রতিদিন কাউকে না কাউকে ছাদে গিয়ে দেখতে হয় ট্যাংক ভরল কি না, তারপর মোটর বন্ধ করতে হয়। প্রায়ই দেরি হয়ে পানি উপচে পড়ে। সাকিব ঠিক করল, এমন একটা স্বয়ংক্রিয় সুইচের অ্যালগরিদম লিখবে যেটা ট্যাংক ভরলে নিজেই মোটর বন্ধ করবে, আর ট্যাংক অর্ধেকের নিচে নামলে আবার চালু করবে।",
          "There's a water tank on the roof of Sakib's building. Every day someone has to go up, check whether the tank is full, and then switch the pump off. Often they're late and the water overflows. Sakib decides to write an algorithm for an automatic switch that turns the pump off by itself when the tank is full, and on again when it drops below half.")],
        parts: [
          {lv: "k", m: 1, q: b("সিউডোকোড কী?", "What is pseudocode?"),
            ans: b("প্রোগ্রাম লেখার আগে সাধারণ ভাষায়, প্রোগ্রামের মতো করে সাজিয়ে লেখা ধাপগুলোকে সিউডোকোড বলে।", "Pseudocode is the steps written in everyday language, laid out like a program, before the program is written.")},
          {lv: "u", m: 2, q: b("সাকিবের অ্যালগরিদমে \"যদি\" ধাপ কেন লাগবে?", "Why does Sakib's algorithm need an \"if\" step?"),
            ans: b("সুইচকে ট্যাংকের অবস্থা দেখে সিদ্ধান্ত নিতে হবে: ভরা হলে মোটর বন্ধ, অর্ধেকের নিচে হলে চালু। শর্ত দেখে পথ বেছে নেওয়ার কাজটা \"যদি-নইলে\" ধাপ দিয়েই হয়।",
              "The switch has to decide from the tank's level: off when full, on when below half. Choosing a path by checking a condition is exactly what an \"if-else\" step does."),
            pts: [b("ট্যাংকের অবস্থা দেখে সিদ্ধান্ত", "A decision based on the tank level"), b("শর্ত অনুযায়ী আলাদা কাজ", "Different actions for each condition")]},
          {lv: "a", m: 3, q: b("ট্যাংক ভরা না হওয়া পর্যন্ত মোটর চালানোর একটা সিউডোকোড লেখো।", "Write pseudocode that runs the pump until the tank is full."),
            ans: b("শুরু → মোটর চালু করো → যতক্ষণ ট্যাংক ভরা নয়, ততক্ষণ: ১ মিনিট অপেক্ষা করো, ট্যাংকের পানি মাপো → মোটর বন্ধ করো → শেষ",
              "Start → switch the pump on → while the tank is not full: wait 1 minute, measure the water → switch the pump off → End"),
            pts: [b("শুরু ও শেষ", "Start and End"), b("\"যতক্ষণ\" দিয়ে পুনরাবৃত্তি", "A repeat with \"while\""), b("লুপ শেষে মোটর বন্ধ", "The pump switches off after the loop")]},
          {lv: "h", m: 4, q: b("সাকিবের অ্যালগরিদমে ভালো অ্যালগরিদমের বৈশিষ্ট্যগুলো আছে কি না বিশ্লেষণ করো। লুপের ভেতরে \"পানি মাপো\" ধাপটা বাদ পড়লে কী হতো?", "Analyse whether Sakib's algorithm has the features of a good algorithm. What would happen if \"measure the water\" were left out of the loop?"),
            ans: [b("ইনপুট হলো ট্যাংকের পানির উচ্চতা, আউটপুট হলো মোটর চালু বা বন্ধ। প্রতিটা ধাপ স্পষ্ট (\"১ মিনিট\", \"ভরা\", \"অর্ধেকের নিচে\"), ধাপগুলো ঠিক ক্রমে, আর ট্যাংক ভরলেই লুপ শেষ হয়। তাই এটা একটা ভালো অ্যালগরিদম।",
                "The input is the water level, and the output is the pump on or off. Every step is clear (\"1 minute\", \"full\", \"below half\"), the steps are in order, and the loop ends once the tank is full. So it's a good algorithm."),
              b("লুপের ভেতরে পানি না মাপলে সুইচ কখনো জানতে পারবে না ট্যাংক ভরেছে। শর্ত সবসময় \"ভরা নয়\" থেকে যাবে, লুপ থামবে না, মোটর চলতেই থাকবে আর পানি উপচে পড়বে। এটা অসীম লুপের উদাহরণ।",
                "Without measuring inside the loop, the switch would never learn the tank is full. The condition would always stay \"not full\", the loop would never stop, the pump would keep running and the water would overflow. That's an infinite loop.")],
            pts: [b("ইনপুট ও আউটপুট চেনা", "Names the input and output"), b("স্পষ্টতা, ক্রম ও সসীমতা যাচাই", "Checks clarity, order and finishing"), b("মাপার ধাপ বাদে লুপ থামে না", "Without measuring the loop never stops"), b("অসীম লুপ চেনা", "Recognises an infinite loop")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
