/* Class 11-12 (HSC), Chapter 3: Number systems and digital devices.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["1112-3"] = {
    cls: "1112", n: 3, mins: 120,
    title: b("সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস", "Number systems and digital devices"),
    blurb: b("রঙের মান কেন ২৫৫-তে থামে, সুইচ টিপে বাইনারি শেখা, ঋণাত্মক সংখ্যা কম্পিউটার কীভাবে রাখে, আর দুটি গেট দিয়ে যোগ করার যন্ত্র।", "Why colour values stop at 255, learning binary with switches, how a computer stores negative numbers, and a two-gate adding machine."),
    outcomes: [
      b("সংখ্যা পদ্ধতির ভিত্তি ও স্থানিক মান ব্যাখ্যা করতে পারবে", "Explain the base and place value of a number system"),
      b("দশমিক, বাইনারি, অক্টাল ও হেক্সাডেসিমেলের মধ্যে রূপান্তর করতে পারবে", "Convert between decimal, binary, octal and hexadecimal"),
      b("চিহ্নযুক্ত সংখ্যা আর ২-এর পরিপূরক ব্যাখ্যা করতে পারবে", "Explain signed numbers and two's complement"),
      b("BCD, ASCII ও ইউনিকোড কোডের পার্থক্য বলতে পারবে", "Tell BCD, ASCII and Unicode apart"),
      b("বুলিয়ান অ্যালজেব্রার মৌলিক উপপাদ্য আর ডি মরগানের সূত্র প্রয়োগ করতে পারবে", "Apply the basic Boolean laws and De Morgan's theorems"),
      b("লজিক গেটের সত্যক সারণি তৈরি করতে পারবে", "Build truth tables for logic gates"),
      b("অ্যাডার, এনকোডার, ডিকোডার, ফ্লিপ-ফ্লপ, রেজিস্টার ও কাউন্টারের কাজ বর্ণনা করতে পারবে", "Describe adders, encoders, decoders, flip-flops, registers and counters")
    ],
    summary: [
      b("কোনো সংখ্যা পদ্ধতিতে যতগুলো আলাদা অঙ্ক থাকে, সেটাই তার ভিত্তি: দশমিক ১০, বাইনারি ২, অক্টাল ৮, হেক্সাডেসিমেল ১৬।", "A number system's base is how many different digits it uses: decimal 10, binary 2, octal 8, hexadecimal 16."),
      b("স্থানিক মান: প্রতিটি অঙ্ককে তার অবস্থানের ভিত্তির ঘাত দিয়ে গুণ করে যোগ করলে দশমিক মান পাওয়া যায়।", "Place value: multiply each digit by the base raised to its position and add them to get the decimal value."),
      b("দশমিক থেকে বাইনারি: বারবার ২ দিয়ে ভাগ করে ভাগশেষগুলো নিচ থেকে ওপরে পড়ো।", "Decimal to binary: divide by 2 again and again and read the remainders from bottom to top."),
      b("বাইনারি ৩ বিট করে ভাগ করলে অক্টাল, ৪ বিট করে ভাগ করলে হেক্সাডেসিমেল।", "Group binary in 3s for octal and in 4s for hexadecimal."),
      b("২-এর পরিপূরক = সব বিট উল্টে (১-এর পরিপূরক) তার সাথে ১ যোগ। এতে বিয়োগকে যোগ দিয়ে করা যায়।", "Two's complement = flip every bit (one's complement) and add 1. It lets a computer subtract by adding."),
      b("ডি মরগান: (A + B)' = A' · B' এবং (A · B)' = A' + B'।", "De Morgan: (A + B)' = A' · B' and (A · B)' = A' + B'."),
      b("NAND আর NOR সর্বজনীন গেট। হাফ অ্যাডারে যোগফল XOR দিয়ে, হাতে থাকা AND দিয়ে।", "NAND and NOR are universal gates. A half adder uses XOR for the sum and AND for the carry.")
    ],
    teacher: {
      flow: [
        {m: 5, t: b("রঙের মান ২৫৫-এর প্রশ্ন দিয়ে শুরু। কেউ ফটোশপ বা ফোনের এডিটরে দেখেছে কি না জিজ্ঞেস করুন।", "Open with the 255 colour value question. Ask who has seen it in a photo editor.")},
        {m: 20, t: b("সংখ্যা পদ্ধতি, স্থানিক মান আর দশমিক থেকে বাইনারি। বোর্ডে একটা উদাহরণ করুন।", "Number systems, place value and decimal to binary. Work one example on the board.")},
        {m: 15, t: b("বাইনারি সুইচ ল্যাব প্রজেক্টরে। শিক্ষার্থীরা চিৎকার করে বলবে কোন সুইচ চালু হবে।", "Run the binary switches lab on the projector. Students call out which switches to turn on.")},
        {m: 20, t: b("চিহ্নযুক্ত সংখ্যা, ২-এর পরিপূরক আর কোড।", "Signed numbers, two's complement and codes.")},
        {m: 25, t: b("বুলিয়ান অ্যালজেব্রা, লজিক গেট ল্যাব আর বাছাই খেলা।", "Boolean algebra, the logic gates lab and the sorting game.")},
        {m: 10, t: b("ডিজিটাল ডিভাইস: অ্যাডার থেকে কাউন্টার।", "Digital devices: from adders to counters.")},
        {m: 25, t: b("বহুনির্বাচনি প্রশ্ন একসাথে, সৃজনশীল প্রশ্ন ক্লাসে দলে বা বাড়ির কাজ।", "MCQs together; the creative question in groups or as homework.")}
      ],
      discuss: [
        b("মানুষ দশমিক ব্যবহার করে কেন? (আঙুলের সংখ্যা ভাবো।) কম্পিউটার বাইনারি কেন?", "Why do people use decimal? (Think about fingers.) Why do computers use binary?"),
        b("ওয়েবসাইটের রং #FF0000 লেখা থাকে। এটা কোন সংখ্যা পদ্ধতি, আর কোন রং?", "Web colours are written like #FF0000. Which number system is this, and which colour?"),
        b("বাসার সিঁড়ির বাতি নিচ আর ওপর দুই সুইচ থেকেই জ্বালানো-নেভানো যায়। এটা কোন গেটের মতো?", "A stair light can be switched from both the bottom and the top. Which gate is that like?")
      ],
      homework: b("নিজের জন্মতারিখের দিন, মাস আর বছরকে বাইনারি, অক্টাল আর হেক্সাডেসিমেলে রূপান্তর করো। তারপর ৮ বিটে নিজের রোল নম্বরের ২-এর পরিপূরক বের করো।", "Convert the day, month and year of your birthday to binary, octal and hexadecimal. Then find the two's complement of your roll number in 8 bits.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("২৫৫-তে কেন থামে?", "Why does it stop at 255?"),
        p: b("রুমানা ফোনের ছবি সম্পাদনার অ্যাপে রং বদলাচ্ছিল। লাল, সবুজ, নীল প্রতিটির মান ০ থেকে ২৫৫ পর্যন্ত, তার বেশি তোলা যায় না।", "Rumana was changing colours in a photo editing app. Red, green and blue each go from 0 to 255 and no higher."),
        mock: {type: "table", cols: [b("রং", "Colour"), b("সর্বনিম্ন", "Min"), b("সর্বোচ্চ", "Max")], rows: [[b("লাল (R)", "Red (R)"), "0", "255"], [b("সবুজ (G)", "Green (G)"), "0", "255"], [b("নীল (B)", "Blue (B)"), "0", "255"]]},
        q: b("সংখ্যাটা ঠিক ২৫৫ কেন?", "Why exactly 255?"),
        opts: [
          {t: b("অ্যাপ নির্মাতাদের পছন্দের সংখ্যা", "It's a number the app makers liked"), s: 0,
            res: b("পছন্দের ব্যাপার নয়। প্রায় সব অ্যাপ আর ক্যামেরায় একই সীমা, তাই এর পেছনে নিয়ম আছে।", "It's not a choice. Almost every app and camera has the same limit, so there's a rule behind it.")},
          {t: b("মানুষের চোখ ২৫৫টার বেশি রং চেনে না", "The human eye can't see more than 255 shades"), s: 1,
            res: b("চোখ আসলে আরও সূক্ষ্ম পার্থক্য ধরতে পারে। সীমাটা যন্ত্রের মাপ থেকে আসে।", "The eye can actually tell finer differences. The limit comes from how the machine stores it.")},
          {t: b("প্রতিটি রং ৮ বিটে রাখা হয়, আর ৮ বিটে ঠিক ২৫৬টি মান (০ থেকে ২৫৫) রাখা যায়", "Each colour is stored in 8 bits, and 8 bits hold exactly 256 values (0 to 255)"), s: 2,
            res: b("ঠিক। ৮টি বিটের প্রতিটি ০ বা ১, তাই মোট ২⁸ = ২৫৬ রকম। সবচেয়ে বড়টা ১১১১১১১১, মানে ২৫৫। এই অধ্যায় এই হিসাবের।", "Right. Each of 8 bits is 0 or 1, giving 2⁸ = 256 combinations. The largest, 11111111, is 255. This chapter is about exactly that.")}
        ]},

      {id: "systems", type: "lesson", tag: b("সংখ্যা পদ্ধতি", "Number systems"),
        h: b("চার রকম গোনা", "Four ways to count"),
        p: b("কোনো সংখ্যা পদ্ধতিতে মোট যতগুলো আলাদা প্রতীক বা অঙ্ক ব্যবহার হয়, তাকে সেই পদ্ধতির **ভিত্তি** (base) বলে। কোন পদ্ধতির সংখ্যা, তা বোঝাতে নিচে ভিত্তি লেখা হয়, যেমন (১০১)₂।", "The number of different digits a number system uses is its **base**. The base is written as a subscript to show the system, as in (101)₂."),
        mock: {type: "table", cols: [b("পদ্ধতি", "System"), b("ভিত্তি", "Base"), b("অঙ্কগুলো", "Digits")], rows: [
          [b("দশমিক", "Decimal"), "10", "0 1 2 3 4 5 6 7 8 9"],
          [b("বাইনারি", "Binary"), "2", "0 1"],
          [b("অক্টাল", "Octal"), "8", "0 1 2 3 4 5 6 7"],
          [b("হেক্সাডেসিমেল", "Hexadecimal"), "16", "0–9, A B C D E F (A = 10 … F = 15)"]
        ]},
        terms: [
          [b("স্থানিক (পজিশনাল)", "Positional"), b("অঙ্কের মান তার অবস্থানের ওপর নির্ভর করে। ওপরের চারটিই স্থানিক", "A digit's value depends on its position. All four above are positional")],
          [b("অস্থানিক", "Non-positional"), b("অবস্থান মান বদলায় না, যেমন রোমান সংখ্যা: III, V, X", "Position doesn't change the value, as in Roman numerals: III, V, X")],
          [b("বিট ও বাইট", "Bit and byte"), b("বাইনারির একটি অঙ্ক বিট (Binary digit)। ৮ বিটে ১ বাইট", "One binary digit is a bit; 8 bits make a byte")]
        ],
        box: {t: b("কম্পিউটার বাইনারি ব্যবহার করে, কারণ বৈদ্যুতিক বর্তনীতে দুটি অবস্থা (বিদ্যুৎ আছে / নেই) নির্ভুলভাবে আলাদা করা সবচেয়ে সহজ।", "Computers use binary because two states, current on or off, are the easiest for a circuit to tell apart reliably.")}},

      {id: "place", type: "lesson", tag: b("স্থানিক মান", "Place value"),
        h: b("যেকোনো ভিত্তি থেকে দশমিকে", "From any base to decimal"),
        p: b("ডান দিকের প্রথম অঙ্কের অবস্থান ০, তারপর ১, ২, ৩ …। প্রতিটি অঙ্ককে ভিত্তির সেই ঘাত দিয়ে গুণ করে সব যোগ করো।", "The rightmost digit is position 0, then 1, 2, 3 … Multiply each digit by the base to that power and add them all."),
        mock: {type: "code", src: "(1011)₂ = 1×2³ + 0×2² + 1×2¹ + 1×2⁰\n       = 8 + 0 + 2 + 1 = (11)₁₀\n\n(17)₈  = 1×8¹ + 7×8⁰ = 8 + 7 = (15)₁₀\n\n(2E)₁₆ = 2×16¹ + 14×16⁰ = 32 + 14 = (46)₁₀\n\n(0.101)₂ = 1×2⁻¹ + 0×2⁻² + 1×2⁻³\n         = 0.5 + 0 + 0.125 = (0.625)₁₀"},
        box: {t: b("ভগ্নাংশের দিকে দশমিক বিন্দুর পর অবস্থান −১, −২, −৩ …।", "After the point, positions are −1, −2, −3 …")}},

      {id: "d2b", type: "lesson", tag: b("রূপান্তর", "Conversion"),
        h: b("দশমিক থেকে বাইনারি", "Decimal to binary"),
        p: b("সংখ্যাটাকে বারবার ২ দিয়ে ভাগ করো, যতক্ষণ না ভাগফল ০ হয়। ভাগশেষগুলো **নিচ থেকে ওপরে** পড়লেই বাইনারি। নিচে (৪৫)₁₀:", "Divide by 2 again and again until the quotient is 0. Read the remainders **from bottom to top** and you have the binary. Here is (45)₁₀:"),
        mock: {type: "table", cols: [b("ভাগ", "Divide"), b("ভাগফল", "Quotient"), b("ভাগশেষ", "Remainder")], rows: [
          ["45 ÷ 2", "22", "1"], ["22 ÷ 2", "11", "0"], ["11 ÷ 2", "5", "1"], ["5 ÷ 2", "2", "1"], ["2 ÷ 2", "1", "0"], ["1 ÷ 2", "0", "1"]]},
        p2: b("নিচ থেকে ওপরে: (৪৫)₁₀ = (101101)₂। অক্টাল বা হেক্সাডেসিমেলে নিতে একইভাবে ৮ বা ১৬ দিয়ে ভাগ করো, অথবা বাইনারিকে ৩ বা ৪ বিট করে ভাগ করো।", "Bottom to top: (45)₁₀ = (101101)₂. For octal or hexadecimal, divide by 8 or 16 the same way, or group the binary into 3 or 4 bits."),
        pts: [
          b("ভগ্নাংশ অংশ: বারবার ২ দিয়ে **গুণ** করো, পূর্ণ অংশগুলো ওপর থেকে নিচে পড়ো। (০.৬২৫)₁₀ = (0.101)₂", "Fraction part: **multiply** by 2 repeatedly and read the whole-number parts from top to bottom. (0.625)₁₀ = (0.101)₂"),
          b("(101101)₂ → 101 101 → (55)₈ ; 0010 1101 → (2D)₁₆", "(101101)₂ → 101 101 → (55)₈ ; 0010 1101 → (2D)₁₆")
        ]},

      {id: "binLab", type: "lab", lab: "binary", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("বাইনারি সুইচ", "Binary switches"),
        tnote: b("প্রজেক্টরে চালান। ২০০ বানাতে কোন সুইচ লাগবে, আগে খাতায় হিসাব করতে দিন, তারপর মিলিয়ে দেখুন।", "Run it on the projector. Let students work out on paper which switches make 200, then check.")},

      {id: "order13", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("(১৩)₁₀ কে বাইনারিতে", "(13)₁₀ to binary"),
        p: b("ধাপগুলো ঠিক ক্রমে সাজাও।", "Put the steps in order."),
        steps: [
          b("১৩ ÷ ২ = ৬, ভাগশেষ ১", "13 ÷ 2 = 6, remainder 1"),
          b("৬ ÷ ২ = ৩, ভাগশেষ ০", "6 ÷ 2 = 3, remainder 0"),
          b("৩ ÷ ২ = ১, ভাগশেষ ১", "3 ÷ 2 = 1, remainder 1"),
          b("১ ÷ ২ = ০, ভাগশেষ ১", "1 ÷ 2 = 0, remainder 1"),
          b("ভাগশেষ নিচ থেকে ওপরে পড়া: ১১০১", "Read the remainders bottom to top: 1101")],
        after: b("যাচাই: ৮ + ৪ + ০ + ১ = ১৩। উল্টো দিকে হিসাব করে মিলিয়ে নেওয়াটা পরীক্ষায় ভুল ধরার সহজ উপায়।", "Check: 8 + 4 + 0 + 1 = 13. Converting back is an easy way to catch mistakes in an exam.")},

      {id: "signed", type: "lesson", tag: b("চিহ্নযুক্ত সংখ্যা", "Signed numbers"),
        h: b("ঋণাত্মক সংখ্যা কম্পিউটার কীভাবে রাখে", "How a computer stores negative numbers"),
        p: b("কম্পিউটারে \"−\" চিহ্ন বসানোর জায়গা নেই, আছে শুধু ০ আর ১। তাই সবচেয়ে বাঁয়ের বিটকে **চিহ্ন বিট** ধরা হয়: ০ মানে ধনাত্মক, ১ মানে ঋণাত্মক।", "A computer has no place for a \"−\" sign, only 0s and 1s. So the leftmost bit is the **sign bit**: 0 means positive, 1 means negative."),
        mock: {type: "code", src: "+5 (8 bit)            = 0000 0101\n1's complement (flip)  = 1111 1010\n+1                     =         1\n2's complement (−5)    = 1111 1011\n\nCheck: 7 + (−5)\n  0000 0111\n+ 1111 1011\n= 1 0000 0010  → drop the extra carry → 0000 0010 = 2 ✓"},
        terms: [
          [b("১-এর পরিপূরক", "One's complement"), b("প্রতিটি বিট উল্টে দেওয়া: ০ হয় ১, ১ হয় ০", "Flip every bit: 0 becomes 1 and 1 becomes 0")],
          [b("২-এর পরিপূরক", "Two's complement"), b("১-এর পরিপূরকের সাথে ১ যোগ। আধুনিক কম্পিউটার ঋণাত্মক সংখ্যা এভাবেই রাখে", "One's complement plus 1. Modern computers store negative numbers this way")]
        ],
        box: {t: b("২-এর পরিপূরকের বড় সুবিধা: বিয়োগের জন্য আলাদা বর্তনী লাগে না। ৭ − ৫ মানে ৭ + (−৫), শুধু যোগ করলেই হয়।", "The big advantage of two's complement: no separate circuit for subtraction. 7 − 5 is just 7 + (−5).")}},

      {id: "codes", type: "lesson", tag: b("কোড", "Codes"),
        h: b("অক্ষরও যখন সংখ্যা", "When letters are numbers too"),
        p: b("কম্পিউটার শুধু সংখ্যা বোঝে। তাই প্রতিটি অক্ষর, অঙ্ক আর চিহ্নকে একটা নির্দিষ্ট সংখ্যা দেওয়া হয়। এই নিয়মকে **কোড** বলে।", "Computers understand only numbers, so every letter, digit and symbol is given a fixed number. That rule is a **code**."),
        mock: {type: "table", cols: [b("কোড", "Code"), b("বিট", "Bits"), b("উদাহরণ", "Example")], rows: [
          ["BCD", b("প্রতি দশমিক অঙ্কে ৪", "4 per decimal digit"), "(59)₁₀ → 0101 1001"],
          ["ASCII", b("৭ (বর্ধিত রূপে ৮)", "7 (8 when extended)"), "A = 65 = 01000001, a = 97"],
          [b("ইউনিকোড", "Unicode"), b("১৬ বা তার বেশি", "16 or more"), b("ক = U+0995, পৃথিবীর প্রায় সব লিপি", "ক = U+0995; almost every script in the world")]
        ]},
        box: {t: b("ASCII-তে মোটে ১২৮টি (বর্ধিত রূপে ২৫৬টি) জায়গা, বাংলার জায়গা নেই। ইউনিকোড এসেছে বলেই আজ ফোনে বাংলা লেখা সবখানে ঠিকঠাক দেখায়।", "ASCII has only 128 slots (256 extended), with no room for Bangla. Unicode is why Bangla text now shows correctly everywhere.")}},

      {id: "bool", type: "lesson", tag: b("বুলিয়ান অ্যালজেব্রা", "Boolean algebra"),
        h: b("সত্য-মিথ্যার গণিত", "The maths of true and false"),
        p: b("জর্জ বুল যুক্তিকে গণিতের রূপ দিয়েছিলেন। বুলিয়ান অ্যালজেব্রায় চলক কেবল ০ (মিথ্যা) বা ১ (সত্য) হতে পারে, আর মূল প্রক্রিয়া তিনটি: AND (·), OR (+), NOT (')।", "George Boole turned logic into maths. In Boolean algebra a variable is only 0 (false) or 1 (true), and there are three basic operations: AND (·), OR (+) and NOT (')."),
        mock: {type: "code", src: "A + 0 = A        A · 1 = A\nA + 1 = 1        A · 0 = 0\nA + A = A        A · A = A\nA + A' = 1       A · A' = 0\n(A')' = A\n\nDe Morgan:\n(A + B)' = A' · B'\n(A · B)' = A' + B'"},
        box: {t: b("ডি মরগান মনে রাখার কৌশল: দাগ (') ভাঙো, চিহ্ন বদলাও। + হয় ·, আর · হয় +।", "A trick for De Morgan: break the bar and change the sign. + becomes · and · becomes +.")},
        tnote: b("ডি মরগানের প্রথম সূত্র সত্যক সারণি দিয়ে বোর্ডে প্রমাণ করুন। দ্বিতীয়টা শিক্ষার্থীরা নিজেরা করবে।", "Prove De Morgan's first theorem with a truth table on the board. Students prove the second themselves.")},

      {id: "gatesL", type: "lesson", tag: b("লজিক গেট", "Logic gates"),
        h: b("বর্তনীর সিদ্ধান্ত নেওয়ার যন্ত্র", "The decision makers of a circuit"),
        p: b("লজিক গেট হলো এমন ডিজিটাল বর্তনী, যা এক বা একাধিক ইনপুট নিয়ে বুলিয়ান নিয়ম মেনে একটি আউটপুট দেয়।", "A logic gate is a digital circuit that takes one or more inputs and gives one output following a Boolean rule."),
        terms: [
          [b("মৌলিক গেট", "Basic gates"), b("AND, OR, NOT। বাকি সব গেট এদের মিলিয়ে তৈরি", "AND, OR, NOT. Every other gate is built from these")],
          [b("সর্বজনীন গেট", "Universal gates"), b("NAND, NOR। শুধু এদের যেকোনো একটি দিয়েই সব গেট বানানো যায়", "NAND, NOR. Either one alone can build every other gate")],
          [b("বিশেষ গেট", "Special gates"), b("XOR: ইনপুট আলাদা হলে ১। XNOR: ইনপুট একই হলে ১", "XOR: 1 when inputs differ. XNOR: 1 when inputs are the same")]
        ],
        pts: [
          b("AND: সব ইনপুট ১ হলেই কেবল আউটপুট ১", "AND: output is 1 only when every input is 1"),
          b("OR: অন্তত একটি ইনপুট ১ হলেই আউটপুট ১", "OR: output is 1 when at least one input is 1"),
          b("NOT: ইনপুট উল্টে দেয়", "NOT: flips the input")
        ]},

      {id: "gateLab", type: "lab", lab: "gates", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("লজিক গেট নিয়ে খেলো", "Play with logic gates"),
        tnote: b("প্রতিটি দলকে একটা করে গেট দিন। তারা সারণি ভরে বোর্ডে লিখবে, বাকিরা ল্যাবে মিলিয়ে দেখবে।", "Give each group one gate. They fill its table and write it on the board, and the others check it in the lab.")},

      {id: "gateSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন ঘটনা কোন গেট?", "Which gate is it?"),
        buckets: ["AND", "OR", "XOR"],
        items: [
          {t: b("মেশিন চলবে কেবল যখন দুই হাতের দুটি বোতামই চাপা থাকে (নিরাপত্তার জন্য)", "A machine runs only while both hand buttons are pressed (for safety)"), b: 0},
          {t: b("ব্যাংকের ভল্ট খুলবে কেবল দুজন কর্মকর্তার দুটি চাবি একসাথে ঘুরালে", "A bank vault opens only when two officers turn their keys together"), b: 0},
          {t: b("সামনের বা পেছনের যেকোনো দরজার বোতাম চাপলেই কলিং বেল বাজে", "The doorbell rings when the front or the back button is pressed"), b: 1},
          {t: b("কোনো একটা জানালা খোলা থাকলেই চোর-ঘণ্টা বাজে", "The burglar alarm sounds if any window is open"), b: 1},
          {t: b("সিঁড়ির বাতি: নিচ বা ওপরের যেকোনো সুইচ বদলালেই বাতির অবস্থা বদলায়", "Stair light: flipping either the bottom or top switch changes the light"), b: 2, why: b("দুই সুইচ একই অবস্থায় থাকলে বাতি নেভা, আলাদা হলে জ্বলে। এটাই XOR।", "Both switches the same means off; different means on. That's XOR.")},
          {t: b("দুটি বিট যোগের যোগফল (হাতে থাকা বাদে)", "The sum bit when adding two bits (ignoring the carry)"), b: 2}
        ]},

      {id: "devices", type: "lesson", tag: b("ডিজিটাল ডিভাইস", "Digital devices"),
        h: b("গেট মিলিয়ে বড় যন্ত্র", "Bigger devices built from gates"),
        terms: [
          [b("হাফ অ্যাডার", "Half adder"), b("দুটি বিট যোগ করে: S = A ⊕ B, C = A · B", "Adds two bits: S = A ⊕ B, C = A · B")],
          [b("ফুল অ্যাডার", "Full adder"), b("তিনটি বিট যোগ করে (দুটি বিট আর আগের হাতে থাকা)। দুটি হাফ অ্যাডার ও একটি OR গেটে তৈরি", "Adds three bits (two bits and the previous carry). Built from two half adders and an OR gate")],
          [b("এনকোডার", "Encoder"), b("অনেক ইনপুটের একটিকে বাইনারি কোডে রূপান্তর করে, যেমন কি-বোর্ডের চাপা চাবি থেকে কোড", "Turns one of many inputs into a binary code, like a pressed key into its code")],
          [b("ডিকোডার", "Decoder"), b("এনকোডারের উল্টো: বাইনারি কোড থেকে একটি নির্দিষ্ট আউটপুট চালু করে, যেমন ক্যালকুলেটরের সংখ্যা দেখানো", "The reverse: turns a binary code into one active output, as in a calculator display")],
          [b("ফ্লিপ-ফ্লপ", "Flip-flop"), b("এক বিট মনে রাখতে পারে এমন বর্তনী। মেমোরির মৌলিক একক", "A circuit that remembers one bit; the basic unit of memory")],
          [b("রেজিস্টার", "Register"), b("কয়েকটি ফ্লিপ-ফ্লপ মিলে কয়েক বিট একসাথে ধরে রাখে, যেমন ৮ বিট রেজিস্টার", "Several flip-flops holding several bits together, such as an 8-bit register")],
          [b("কাউন্টার", "Counter"), b("প্রতিটি ঘড়ির স্পন্দনে (ক্লক পালস) এক করে গোনে। ডিজিটাল ঘড়ি আর টাইমারে থাকে", "Counts up one on every clock pulse; found in digital clocks and timers")]
        ]},

      {id: "numRace", type: "game", game: "race", secs: 15, tag: b("খেলা", "Game"),
        h: b("সংখ্যা আর গেটের রেস", "Numbers and gates race"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে।", "Read each statement and say quickly whether it's true or false. You have three hearts."),
        qs: [
          {t: b("(1010)₂ = (10)₁₀", "(1010)₂ = (10)₁₀"), a: true},
          {t: b("হেক্সাডেসিমেলে F মানে ১৫।", "F means 15 in hexadecimal."), a: true},
          {t: b("অক্টাল পদ্ধতিতে 8 একটা অঙ্ক।", "8 is a digit in octal."), a: false, why: b("অক্টালের অঙ্ক ০ থেকে ৭।", "Octal digits run from 0 to 7.")},
          {t: b("AND গেটে সব ইনপুট ১ হলে তবেই আউটপুট ১।", "An AND gate outputs 1 only when every input is 1."), a: true},
          {t: b("NOT গেটের দুটো ইনপুট থাকে।", "A NOT gate has two inputs."), a: false, why: b("NOT গেটের ইনপুট একটা।", "A NOT gate has one input.")},
          {t: b("NAND আর NOR গেটকে সার্বজনীন গেট বলে।", "NAND and NOR are called universal gates."), a: true},
          {t: b("(11)₂ + (1)₂ = (100)₂", "(11)₂ + (1)₂ = (100)₂"), a: true},
          {t: b("ইউনিকোড দিয়ে বাংলা লেখা যায় না।", "Bangla can't be written with Unicode."), a: false, why: b("ইউনিকোডে বাংলাসহ পৃথিবীর প্রায় সব লিপি আছে।", "Unicode covers nearly every script, Bangla included.")}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("হেক্সাডেসিমেল সংখ্যা পদ্ধতির ভিত্তি কত?", "What is the base of the hexadecimal system?"),
            o: [b("২", "2"), b("৮", "8"), b("১০", "10"), b("১৬", "16")], a: 3, why: b("০ থেকে ৯ আর A থেকে F মিলে ১৬টি অঙ্ক।", "0 to 9 plus A to F make 16 digits.")},
          {q: b("(1011)₂ এর দশমিক মান কত?", "What is (1011)₂ in decimal?"),
            o: [b("১১", "11"), b("১৩", "13"), b("৯", "9"), b("১০১১", "1011")], a: 0, why: b("৮ + ০ + ২ + ১ = ১১।", "8 + 0 + 2 + 1 = 11.")},
          {q: b("৮ বিটে সবচেয়ে বড় কোন ধনাত্মক পূর্ণসংখ্যা (চিহ্ন ছাড়া) রাখা যায়?", "The largest unsigned whole number in 8 bits is:"),
            o: [b("১২৭", "127"), b("২৫৫", "255"), b("২৫৬", "256"), b("৫১২", "512")], a: 1, why: b("২⁸ − ১ = ২৫৫।", "2⁸ − 1 = 255.")},
          {q: b("(17)₈ এর দশমিক মান কত?", "What is (17)₈ in decimal?"),
            o: [b("১৭", "17"), b("১৪", "14"), b("১৫", "15"), b("৭", "7")], a: 2, why: b("১×৮ + ৭ = ১৫।", "1×8 + 7 = 15.")},
          {q: b("(F)₁₆ এর বাইনারি রূপ কোনটি?", "What is (F)₁₆ in binary?"),
            o: ["1111", "1110", "1010", "0111"], a: 0, why: b("F = ১৫ = ৮+৪+২+১।", "F = 15 = 8+4+2+1.")},
          {q: b("৮ বিটে +৫ = 00000101 হলে −৫ এর ২-এর পরিপূরক রূপ কোনটি?", "If +5 is 00000101 in 8 bits, what is −5 in two's complement?"),
            o: ["10000101", "11111010", "11111011", "00000110"], a: 2, why: b("উল্টে ১১১১১০১০, তারপর ১ যোগ করে ১১১১১০১১।", "Flip to 11111010, then add 1 to get 11111011.")},
          {q: b("কোনটি সর্বজনীন গেট?", "Which is a universal gate?"),
            o: ["XOR", "NAND", "AND", "NOT"], a: 1, why: b("NAND আর NOR দিয়ে সব গেট বানানো যায়।", "Every gate can be built from NAND or NOR.")},
          {q: b("A + A' = কত?", "A + A' equals:"),
            o: ["A", "0", "1", "A'"], a: 2, why: b("A বা তার উল্টো, যেকোনো একটা সবসময় ১।", "Either A or its opposite is always 1.")},
          {q: b("XOR গেট সম্পর্কে—", "About the XOR gate:"),
            st: [b("ইনপুট দুটি আলাদা হলে আউটপুট ১", "output is 1 when the two inputs differ"), b("হাফ অ্যাডারের যোগফল এটি দিয়ে পাওয়া যায়", "it gives the sum in a half adder"), b("এটি একটি সর্বজনীন গেট", "it is a universal gate")],
            o: I2, a: 0, why: b("সর্বজনীন গেট শুধু NAND ও NOR, তাই iii ভুল।", "Only NAND and NOR are universal, so iii is wrong.")},
          {q: b("ডি মরগানের সূত্র অনুযায়ী—", "By De Morgan's theorems:"),
            st: ["(A + B)' = A' · B'", "(A · B)' = A' + B'", "(A + B)' = A' + B'"],
            o: I2, a: 0, why: b("দাগ ভাঙলে চিহ্ন বদলায়। iii-তে চিহ্ন বদলায়নি।", "Breaking the bar changes the sign; in iii it didn't change.")}
        ],
        tnote: b("২, ৪, ৫ ও ৬ নম্বরের হিসাব খাতায় করিয়ে তবে উত্তর মেলান।", "Have students work questions 2, 4, 5 and 6 on paper before checking.")},

      {id: "cq", type: "cq", h: b("তানিমের হিসাব আর বর্তনী", "Tanim's numbers and circuit"),
        stem: [b("তানিমের রোল নম্বর (৫৭)₁₀ আর তার বন্ধুর ল্যাপটপের মডেল নম্বরের শেষে লেখা (2E)₁₆। শিক্ষক বোর্ডে একটা বর্তনী আঁকলেন, যেখানে A ও B ইনপুট প্রথমে একটি OR গেটে যায়, তারপর তার আউটপুট একটি NOT গেটে। আউটপুট Y।",
          "Tanim's roll number is (57)₁₀, and his friend's laptop model number ends in (2E)₁₆. The teacher drew a circuit where inputs A and B go into an OR gate, and its output goes into a NOT gate. The output is Y.")],
        parts: [
          {lv: "k", m: 1, q: b("সংখ্যা পদ্ধতির ভিত্তি কী?", "What is the base of a number system?"),
            ans: b("কোনো সংখ্যা পদ্ধতিতে ব্যবহৃত মোট আলাদা অঙ্কের সংখ্যাকে তার ভিত্তি বলে।", "The base is the total number of different digits a number system uses.")},
          {lv: "u", m: 2, q: b("কম্পিউটারে বাইনারি পদ্ধতি ব্যবহার করা হয় কেন? ব্যাখ্যা করো।", "Why do computers use the binary system? Explain."),
            ans: b("কম্পিউটারের বর্তনী বিদ্যুৎ প্রবাহের দুটি অবস্থা, চালু ও বন্ধ, নির্ভুলভাবে আলাদা করতে পারে। বাইনারিতে অঙ্ক মাত্র দুটি, ১ ও ০, যা এই দুই অবস্থার সাথে সরাসরি মেলে। তাই বর্তনী সরল, দ্রুত আর ভুল কম হয়।", "A computer's circuits reliably tell apart two states of current, on and off. Binary has just two digits, 1 and 0, which match those states directly. So the circuits are simple and fast, with few errors."),
            pts: [b("বর্তনীর দুই অবস্থা", "Two circuit states"), b("দুই অঙ্কের সাথে মিল ও সুবিধা", "Match with two digits, and the benefit")]},
          {lv: "a", m: 3, q: b("তানিমের রোল নম্বর বাইনারি ও অক্টালে এবং বন্ধুর মডেল নম্বর দশমিকে রূপান্তর করো।", "Convert Tanim's roll number to binary and octal, and the friend's model number to decimal."),
            ans: [b("৫৭ কে বারবার ২ দিয়ে ভাগ: ভাগশেষ ১, ০, ০, ১, ১, ১। নিচ থেকে ওপরে: (৫৭)₁₀ = (111001)₂।", "Divide 57 by 2 repeatedly: remainders 1, 0, 0, 1, 1, 1. Bottom to top: (57)₁₀ = (111001)₂."),
              b("৩ বিট করে ভাগ: 111 001 = (71)₈।", "Groups of 3: 111 001 = (71)₈."),
              b("(2E)₁₆ = 2×16¹ + 14×16⁰ = 32 + 14 = (46)₁₀।", "(2E)₁₆ = 2×16¹ + 14×16⁰ = 32 + 14 = (46)₁₀.")],
            pts: [b("সঠিক বাইনারি", "Correct binary"), b("সঠিক অক্টাল", "Correct octal"), b("সঠিক দশমিক", "Correct decimal")]},
          {lv: "h", m: 4, q: b("শিক্ষকের আঁকা বর্তনীর আউটপুট Y = A' · B' এর সমান, সত্যক সারণির সাহায্যে প্রমাণ করো। বর্তনীটি কোন একক গেটের সমতুল্য, বিশ্লেষণ করো।", "Prove with a truth table that the teacher's circuit output Y equals A' · B'. Analyse which single gate it is equivalent to."),
            ans: [b("বর্তনীর আউটপুট Y = (A + B)'। সত্যক সারণি (A, B, A+B, (A+B)', A', B', A'·B'): ০০ → ০, ১, ১, ১, ১ | ০১ → ১, ০, ১, ০, ০ | ১০ → ১, ০, ০, ১, ০ | ১১ → ১, ০, ০, ০, ০।", "The circuit gives Y = (A + B)'. Truth table (A, B, A+B, (A+B)', A', B', A'·B'): 00 → 0, 1, 1, 1, 1 | 01 → 1, 0, 1, 0, 0 | 10 → 1, 0, 0, 1, 0 | 11 → 1, 0, 0, 0, 0."),
              b("(A + B)' আর A' · B' কলাম চারটি সারিতেই মিলে যায়, তাই Y = A' · B' প্রমাণিত (এটাই ডি মরগানের প্রথম সূত্র)। OR-এর পর NOT মানে NOR গেট। তাই বর্তনীটি একটি NOR গেটের সমান, যা একটি সর্বজনীন গেট।", "The (A + B)' and A' · B' columns match in all four rows, so Y = A' · B' (De Morgan's first theorem). OR followed by NOT is a NOR gate, so the circuit equals one NOR gate, which is a universal gate.")],
            pts: [b("Y = (A + B)' নির্ণয়", "Finds Y = (A + B)'"), b("সঠিক সত্যক সারণি", "Correct truth table"), b("কলাম মিলিয়ে প্রমাণ", "Proof by matching columns"), b("NOR গেট শনাক্ত ও সিদ্ধান্ত", "Identifies NOR, conclusion")]}
        ],
        tnote: b("সৃজনশীল প্রশ্নের নম্বর বিভাজন: জ্ঞান ১, অনুধাবন ২, প্রয়োগ ৩, উচ্চতর দক্ষতা ৪। উচ্চতর দক্ষতার সারণিটা শিক্ষার্থীরা লজিক গেট ল্যাবে মিলিয়ে নিতে পারে।", "Marks: knowledge 1, understanding 2, application 3, higher skills 4. Students can check the higher-skills table in the logic gates lab.")},

      {id: "end", type: "end"}
    ]
  };
})();
