/* Class 9-10, Chapter 6: Solving problems with programming (Python).
   2027 additions (database tables, fields, records, primary key, a first query) built from news reports of the book's plan; check against the printed book once NCTB posts it.
   Original teaching text and exercises written for this site, following the chapter's topics. Not copied from the NCTB book.
   Code and program output stay in English; explanations are in Bangla or English. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  function code() { return Array.prototype.slice.call(arguments).join("\n"); }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["910-6"] = {
    cls: "910", n: 6, mins: 130,
    title: b("প্রোগ্রামিংয়ের মাধ্যমে সমস্যার সমাধান", "Solving problems with programming"),
    blurb: b("অ্যালগরিদম আর ফ্লোচার্ট থেকে শুরু করে ব্রাউজারেই আসল পাইথন কোড লেখা, চালানো আর ভুল ধরা।", "From algorithms and flowcharts to writing, running and debugging real Python right in the browser."),
    outcomes: [
      b("সমস্যা সমাধানের ধাপগুলো বলতে পারবে", "Name the steps of solving a problem"),
      b("অ্যালগরিদম ও ফ্লোচার্ট তৈরি করতে পারবে", "Build an algorithm and a flowchart"),
      b("প্রোগ্রামিং ভাষার স্তর ও অনুবাদক প্রোগ্রাম ব্যাখ্যা করতে পারবে", "Explain the levels of programming languages and translator programs"),
      b("পাইথনে ইনপুট, আউটপুট, চলক ও অপারেটর ব্যবহার করতে পারবে", "Use input, output, variables and operators in Python"),
      b("if, elif, else দিয়ে সিদ্ধান্ত নেওয়ার প্রোগ্রাম লিখতে পারবে", "Write programs that make decisions with if, elif and else"),
      b("for ও while লুপ দিয়ে পুনরাবৃত্তির প্রোগ্রাম লিখতে পারবে", "Write programs that repeat with for and while loops"),
      b("ডেটাবেজের ফিল্ড, রেকর্ড আর প্রাইমারি কি চিনতে পারবে", "Identify fields, records and the primary key in a database"),
      b("শর্ত দিয়ে রেকর্ড খোঁজার সহজ প্রোগ্রাম লিখতে পারবে", "Write a simple program that finds records by a condition")
    ],
    summary: [
      b("সমস্যা বোঝো, ভাগ করো, উপায় বাছো, অ্যালগরিদম লেখো, তারপর কোড আর পরীক্ষা।", "Understand the problem, break it down, pick a method, write the algorithm, then code and test."),
      b("`input()` সবসময় লেখা (string) দেয়। সংখ্যা চাইলে `int()` বা `float()` লাগবে।", "`input()` always gives text (a string). Use `int()` or `float()` to get a number."),
      b("`%` ভাগশেষ দেয়: `n % 2 == 0` হলে সংখ্যাটা জোড়।", "`%` gives the remainder: if `n % 2 == 0`, the number is even."),
      b("`if` এর ভেতরের লাইন চার ঘর ডানে (ইনডেন্ট) সরাতে হয়। পাইথনে ইনডেন্ট মানেই ব্লক।", "Lines inside an `if` are indented by four spaces. In Python, indentation is the block."),
      b("`for` জানা সংখ্যকবার ঘোরে; `while` শর্ত সত্য থাকা পর্যন্ত ঘোরে, তাই শর্ত একসময় মিথ্যা হতেই হবে।", "`for` repeats a known number of times; `while` repeats while a condition is true, so the condition must become false at some point."),
      b("ডেটাবেজে তথ্য থাকে সারণিতে; কলাম হলো ফিল্ড, সারি হলো রেকর্ড, আর যে ফিল্ডের মান প্রতিটা রেকর্ডে আলাদা তা প্রাইমারি কি।", "A database keeps data in tables; columns are fields, rows are records, and a field with a different value in every record is the primary key.")
    ],
    teacher: {
      flow: [
        {m: 15, t: b("সমস্যা সমাধানের ধাপ, অ্যালগরিদম সাজানো খেলা আর ফ্লোচার্ট। বোর্ডে একসাথে একটা ফ্লোচার্ট আঁকুন।", "Problem-solving steps, the algorithm ordering game and flowcharts. Draw one flowchart together on the board.")},
        {m: 10, t: b("প্রোগ্রামিং ভাষার স্তর ও অনুবাদক।", "Levels of programming language and translators.")},
        {m: 25, t: b("প্রথম পাইথন প্রোগ্রাম, চলক, input() আর int()। \"৫০১০০\" ভুলটা প্রজেক্টরে চালিয়ে দেখান।", "First Python program, variables, input() and int(). Run the \"50100\" bug live on the projector.")},
        {m: 25, t: b("অপারেটর, if/elif/else, জোড়-বিজোড় আর বড় সংখ্যা।", "Operators, if/elif/else, odd-even and the largest number.")},
        {m: 30, t: b("লুপ: ট্রেসার ধাপে ধাপে চালিয়ে দেখান, তারপর নামতা আর while-এর ভুল।", "Loops: step through the tracer, then the times table and the while bug.")},
        {m: 15, t: b("ডেটাবেজ: ক্লাসের চারজনের তথ্য দিয়ে বোর্ডে সারণি বানান, ফিল্ড আর রেকর্ড দেখান, প্রাইমারি কি নিয়ে ভোট নিন। শেষে পাইথনে ৮০-র ওপরে নম্বরের কোয়েরি।", "Databases: build a table on the board with four students' details, point out fields and records, and vote on the primary key. Finish with the over-80 query in Python.")},
        {m: 10, t: b("বহুনির্বাচনি প্রশ্ন, সৃজনশীল প্রশ্ন বাড়ির কাজ।", "MCQs; the creative question as homework.")}
      ],
      discuss: [
        b("সকালে স্কুলে আসার কাজটাকে একটা অ্যালগরিদম হিসেবে লেখো। কোথায় সিদ্ধান্ত (if) আর কোথায় পুনরাবৃত্তি (loop) আছে?", "Write getting to school in the morning as an algorithm. Where are the decisions (if) and the repeats (loops)?"),
        b("কম্পিউটার কেন \"৫০\" আর \"১০০\" জোড়া দিয়ে \"৫০১০০\" বানাল? মানুষ হলে কী করত?", "Why did the computer join \"50\" and \"100\" into \"50100\"? What would a person have done?"),
        b("কোন কাজে for আর কোন কাজে while ভালো? দুটো করে উদাহরণ দাও।", "When is for better and when is while better? Give two examples of each.")
      ],
      homework: b("একটা প্রোগ্রাম লেখো যা শিক্ষার্থীর নম্বর নিয়ে গ্রেড দেখায় (৮০+ A+, ৭০+ A, ৬০+ A-, ৫০+ B, ৪০+ C, ৩৩+ D, নইলে F)। সাথে সৃজনশীল প্রশ্নটি।", "Write a program that takes a student's marks and shows the grade (80+ A+, 70+ A, 60+ A-, 50+ B, 40+ C, 33+ D, else F). Also do the creative question.")
    },
    screens: [
      {id: "solve", type: "lesson", tag: b("সমস্যা সমাধান", "Problem solving"),
        h: b("কম্পিউটার নিজে ভাবে না, ভাবতে হয় তোমাকে", "The computer doesn't think. You do."),
        p: b("কম্পিউটার খুব দ্রুত, কিন্তু একদম আক্ষরিক। তুমি যা বলবে ঠিক তা-ই করবে, যা বলবে না তা করবে না। তাই কোড লেখার আগে সমস্যাটা পরিষ্কার করে ভাবতে হয়।", "A computer is very fast but completely literal. It does exactly what you say and nothing you don't. So before writing code you have to think the problem through clearly."),
        fig: "solveSteps",
        p2: b("উদাহরণ: \"ক্লাসের ৪০ জনের গড় নম্বর বের করো।\" বোঝা: ইনপুট ৪০টা নম্বর, আউটপুট একটা গড়। বিশ্লেষণ: যোগফল ÷ ৪০। তারপর ধাপগুলো লেখো, কোড করো, আর কয়েকটা জানা উত্তর দিয়ে মিলিয়ে দেখো।", "Example: \"Find the average mark of 40 students.\" Understand: the input is 40 marks, the output is one average. Analyse: sum ÷ 40. Then write the steps, code them and check with a few answers you already know."),
        box: {t: b("**অ্যালগরিদম** হলো কোনো সমস্যা সমাধানের ধাপগুলোর সুনির্দিষ্ট, সসীম তালিকা। রান্নার রেসিপিও এক ধরনের অ্যালগরিদম।", "An **algorithm** is a precise, finite list of steps that solves a problem. A cooking recipe is a kind of algorithm too.")}},

      {id: "algo", type: "order", tag: b("সাজানোর খেলা", "Ordering game"),
        h: b("অ্যালগরিদমটা সাজাও", "Put the algorithm in order"),
        p: b("তিনটি সংখ্যার গড় বের করার ধাপগুলো এলোমেলো হয়ে গেছে।", "The steps for finding the average of three numbers got mixed up."),
        steps: [b("শুরু", "Start"), b("তিনটি সংখ্যা a, b, c ইনপুট নাও", "Input three numbers a, b, c"), b("যোগফল = a + b + c", "sum = a + b + c"), b("গড় = যোগফল ÷ ৩", "average = sum ÷ 3"), b("গড় দেখাও", "Show the average"), b("শেষ", "End")],
        after: b("ভাবো: ধাপ ৩ আর ৪ উল্টে দিলে কী হতো? যোগফল জানার আগেই ভাগ করা যায় না। অ্যালগরিদমে ক্রম গুরুত্বপূর্ণ।", "Think: what if steps 3 and 4 were swapped? You can't divide before you know the sum. Order matters in an algorithm.")},

      {id: "flow", type: "lesson", tag: b("ফ্লোচার্ট", "Flowchart"),
        h: b("অ্যালগরিদমের ছবি", "A picture of an algorithm"),
        p: b("ফ্লোচার্ট হলো নির্দিষ্ট চিহ্ন আর তীর দিয়ে আঁকা অ্যালগরিদম। এক নজরে দেখা যায় কোথায় সিদ্ধান্ত, কোথায় পথ ভাগ হয়।", "A flowchart is an algorithm drawn with standard symbols and arrows. You can see at a glance where decisions are and where the path splits."),
        mock: {type: "table", cols: [b("চিহ্ন", "Symbol"), b("আকার", "Shape"), b("কাজ", "Use")], rows: [
          [b("টার্মিনাল", "Terminal"), b("ডিম্বাকার", "Oval"), b("শুরু বা শেষ", "Start or end")],
          [b("ইনপুট/আউটপুট", "Input/output"), b("সামান্তরিক", "Parallelogram"), b("তথ্য নেওয়া বা দেখানো", "Take in or show data")],
          [b("প্রসেস", "Process"), b("আয়তক্ষেত্র", "Rectangle"), b("হিসাব বা কাজ", "A calculation or action")],
          [b("সিদ্ধান্ত", "Decision"), b("রম্বস", "Diamond"), b("হ্যাঁ/না প্রশ্ন", "A yes/no question")],
          [b("প্রবাহ রেখা", "Flow line"), b("তীর", "Arrow"), b("পরের ধাপ দেখায়", "Points to the next step")]]},
        fig: "flowLargest",
        p2: b("ওপরের ফ্লোচার্টটি তিনটি সংখ্যার মধ্যে বড়টি খোঁজে। পরে তুমি এটাই পাইথনে লিখবে। (সহজ রাখতে এখানে সব আকার আয়তক্ষেত্রে আঁকা হয়েছে; খাতায় ওপরের টেবিলের আকারগুলো ব্যবহার করবে।)", "The flowchart above finds the largest of three numbers. Later you'll write it in Python. (To keep it simple, all shapes are drawn as rectangles here; in your notebook, use the shapes in the table.)")},

      {id: "langs", type: "lesson", tag: b("প্রোগ্রামিং ভাষা", "Programming languages"),
        h: b("কম্পিউটার কোন ভাষা বোঝে?", "Which language does a computer understand?"),
        terms: [
          [b("মেশিন ভাষা", "Machine language"), b("শুধু ০ আর ১। কম্পিউটার সরাসরি বোঝে, কিন্তু মানুষের পক্ষে লেখা খুব কঠিন।", "Only 0s and 1s. The computer understands it directly, but it's very hard for people to write.")],
          [b("অ্যাসেম্বলি ভাষা", "Assembly language"), b("০-১ এর বদলে ছোট সংকেত শব্দ, যেমন `ADD`, `MOV`। অ্যাসেম্বলার দিয়ে মেশিন ভাষায় রূপান্তর হয়।", "Short code words like `ADD` and `MOV` instead of 0s and 1s. An assembler converts it to machine language.")],
          [b("উচ্চস্তরের ভাষা", "High-level language"), b("ইংরেজির কাছাকাছি, যেমন পাইথন, সি, জাভা। শেখা ও লেখা সহজ, তবে অনুবাদক লাগে।", "Close to English, such as Python, C and Java. Easy to learn and write, but it needs a translator.")]
        ],
        fig: "translators",
        box: {t: b("পাইথন সাধারণত **ইন্টারপ্রেটার** দিয়ে চলে: এক লাইন অনুবাদ করে চালায়, তারপর পরেরটা। তাই ভুল থাকলে ঠিক কোন লাইনে, তা সাথে সাথে বলে দেয়।", "Python usually runs with an **interpreter**: it translates and runs one line, then the next. So when there's a mistake, it tells you right away which line.")}},

      {id: "first", type: "lesson", tag: b("প্রথম প্রোগ্রাম", "First program"),
        h: b("print(): কম্পিউটারের মুখে কথা ফোটাও", "print(): make the computer talk"),
        mock: {type: "code", file: "hello.py", src: code('print("Hello, Bangladesh!")', 'print("I am learning Python.")', "print(10 + 5)")},
        pts: [
          b("উদ্ধৃতি চিহ্নের ভেতরের লেখা **হুবহু** দেখায়।", "Text inside quotes is shown **exactly** as written."),
          b("উদ্ধৃতি ছাড়া `10 + 5` লিখলে আগে হিসাব হয়, তারপর **15** দেখায়।", "Without quotes, `10 + 5` is calculated first, so it shows **15**."),
          b("প্রতিটি `print()` নতুন লাইনে লেখে।", "Each `print()` writes on a new line.")
        ],
        tnote: b("পাইথন প্রথমবার চালু হতে ধীর ইন্টারনেটে কিছুটা সময় নিতে পারে। ক্লাসের আগে একবার এই অধ্যায়ের কোড স্ক্রিন খুলে রাখলে পাইথন ডিভাইসে জমা থাকবে।", "Python can take a while to start the first time on slow internet. Open a code screen in this chapter once before class so Python is stored on the device.")},

      {id: "hello", type: "code", tag: b("হাতে-কলমে", "Hands on"), noInput: true,
        h: b("তোমার প্রথম কোড", "Your first code"),
        task: b("প্রথম লাইনে ঠিক `Hello, Bangladesh!` দেখাও, তার পরের লাইনে তোমার নাম। তারপর **চালাও** আর **যাচাই করো** চাপো।", "Show exactly `Hello, Bangladesh!` on the first line and your name on the next. Then press **Run** and **Check**."),
        starter: code('print("Hello")', ""),
        tests: [{in: [], want: ["Hello, Bangladesh!"]}], must: ["print"],
        hint: b("কমা আর বিস্ময়চিহ্নসহ হুবহু লিখতে হবে। নামের জন্য আরেকটা `print(\"...\")` লাইন যোগ করো।", "Copy it exactly, with the comma and exclamation mark. Add another `print(\"...\")` line for your name."),
        solution: code('print("Hello, Bangladesh!")', 'print("Nusrat")'),
        box: {t: b("অভিনন্দন, তুমি এখন প্রোগ্রামার! ভুল হলে ভয় নেই: প্রতিটি প্রোগ্রামার দিনে অনেকবার এরর দেখে।", "Congratulations, you're a programmer now! Don't fear mistakes: every programmer sees errors many times a day.")}},

      {id: "vars", type: "lesson", tag: b("চলক ও ইনপুট", "Variables and input"),
        h: b("চলক হলো নাম লেখা বাক্স", "A variable is a labelled box"),
        p: b("চলক (variable) একটা নাম, যার ভেতরে মান রাখা যায়। `age = 15` মানে \"age নামের বাক্সে 15 রাখো\"। এখানে `=` মানে \"সমান\" না, মানে \"রাখো\"।", "A variable is a name that holds a value. `age = 15` means \"put 15 in the box called age\". Here `=` doesn't mean \"equals\", it means \"store\"."),
        mock: {type: "code", file: "input.py", src: code('name = input("Your name: ")', 'age = int(input("Your age: "))', 'print("Hello", name)', 'print("Next year you will be", age + 1)')},
        pts: [
          b("`input()` ব্যবহারকারীর কাছ থেকে লেখা নেয়, আর সবসময় **লেখা (string)** হিসেবেই দেয়, সংখ্যা লিখলেও।", "`input()` takes text from the user and always gives it back as **text (a string)**, even if they type a number."),
          b("`int()` লেখাকে পূর্ণসংখ্যায় বদলায়, `float()` দশমিক সংখ্যায়।", "`int()` turns text into a whole number, `float()` into a decimal number."),
          b("চলকের নাম অক্ষর বা _ দিয়ে শুরু হবে, ফাঁকা জায়গা থাকবে না: `total_marks` চলবে, `total marks` চলবে না।", "Variable names start with a letter or _ and have no spaces: `total_marks` works, `total marks` doesn't.")
        ],
        box: {t: b("এই সাইটে `input()` এর উত্তরগুলো কোডের নিচের **ইনপুট** বাক্সে আগে থেকে লিখে রাখতে হয়, প্রতি লাইনে একটা।", "On this site you type the answers for `input()` in advance in the **Inputs** box under the code, one per line.")}},

      {id: "sum", type: "code", tag: b("ভুল ধরো", "Find the bug"),
        h: b("৫০ + ১০০ = ৫০১০০?", "50 + 100 = 50100?"),
        task: b("এই প্রোগ্রাম দুটো সংখ্যার যোগফল দেখানোর কথা। আগে যেমন আছে তেমন **চালাও** আর দেখো কী হয়। তারপর ভুলটা ঠিক করে **যাচাই করো**।", "This program is meant to show the sum of two numbers. **Run** it as it is first and see what happens. Then fix it and **Check**."),
        starter: code('a = input("A: ")', 'b = input("B: ")', 'print("Sum", a + b)'),
        inputs: ["50", "100"],
        tests: [{in: ["50", "100"], want: ["Sum", "150"]}, {in: ["7", "8"], want: ["Sum", "15"], not: ["78"]}], must: ["int("],
        hint: b("`input()` লেখা দেয়, আর দুটো লেখা `+` করলে জোড়া লাগে: \"50\" + \"100\" = \"50100\"। সংখ্যায় বদলাতে কী লাগে?", "`input()` gives text, and `+` on two pieces of text joins them: \"50\" + \"100\" = \"50100\". What turns text into a number?"),
        solution: code('a = int(input("A: "))', 'b = int(input("B: "))', 'print("Sum", a + b)'),
        solNote: b("`int()` দিয়ে দুটো ইনপুটকেই পূর্ণসংখ্যায় বদলাতে হবে। তাহলে `+` যোগ করে।", "Wrap both inputs in `int()` to make them whole numbers. Then `+` adds them."),
        box: {t: b("এই ভুলটা সবচেয়ে বেশি হয়। মনে রাখো: `input()` → লেখা, `int(input())` → সংখ্যা।", "This is the most common mistake of all. Remember: `input()` → text, `int(input())` → number.")},
        tnote: b("প্রথমে ভুল সংস্করণটা প্রজেক্টরে চালিয়ে ক্লাসকে কারণ অনুমান করতে দিন, তারপর ঠিক করুন।", "Run the buggy version on the projector first and let the class guess why, then fix it.")},

      {id: "ops", type: "lesson", tag: b("অপারেটর", "Operators"),
        h: b("হিসাব আর তুলনার চিহ্ন", "Signs for calculating and comparing"),
        mock: {type: "table", cols: [b("অপারেটর", "Operator"), b("কাজ", "Meaning"), b("উদাহরণ", "Example"), b("ফল", "Result")], rows: [
          ["`+`  `-`  `*`", b("যোগ, বিয়োগ, গুণ", "add, subtract, multiply"), "`7 * 3`", "`21`"],
          ["`/`", b("ভাগ (দশমিকসহ)", "divide (with decimals)"), "`7 / 2`", "`3.5`"],
          ["`//`", b("ভাগফলের পূর্ণ অংশ", "whole-number division"), "`7 // 2`", "`3`"],
          ["`%`", b("ভাগশেষ", "remainder"), "`7 % 2`", "`1`"],
          ["`**`", b("ঘাত", "power"), "`2 ** 3`", "`8`"],
          ["`==`  `!=`", b("সমান কি না, অসমান কি না", "equal, not equal"), "`5 == 5`", "`True`"],
          ["`>`  `<`  `>=`  `<=`", b("বড়, ছোট, বড় বা সমান, ছোট বা সমান", "greater, less, greater or equal, less or equal"), "`3 > 8`", "`False`"]]},
        box: {t: b("`=` মান রাখে, `==` তুলনা করে। `if x = 5:` লিখলে এরর হবে; লিখতে হবে `if x == 5:`।", "`=` stores, `==` compares. `if x = 5:` is an error; write `if x == 5:`.")}},

      {id: "c2f", type: "code", tag: b("হাতে-কলমে", "Hands on"),
        h: b("সেলসিয়াস থেকে ফারেনহাইট", "Celsius to Fahrenheit"),
        task: b("একটা তাপমাত্রা সেলসিয়াসে ইনপুট নাও আর ফারেনহাইটে দেখাও। সূত্র: F = C × 9 ÷ 5 + 32। জ্বর মাপতে কাজে লাগবে!", "Take a temperature in Celsius and show it in Fahrenheit. Formula: F = C × 9 ÷ 5 + 32. Handy for checking a fever!"),
        starter: code('c = float(input("Celsius: "))', "f = ", 'print("Fahrenheit:", f)'),
        inputs: ["37"],
        tests: [{in: ["100"], want: ["Fahrenheit", "212"]}, {in: ["37"], want: ["Fahrenheit", "98.6"]}, {in: ["0"], want: ["Fahrenheit", "32"]}],
        hint: b("দ্বিতীয় লাইনটা পূর্ণ করো: `f = c * 9 / 5 + 32`", "Complete the second line: `f = c * 9 / 5 + 32`"),
        solution: code('c = float(input("Celsius: "))', "f = c * 9 / 5 + 32", 'print("Fahrenheit:", f)')},

      {id: "ifs", type: "lesson", tag: b("সিদ্ধান্ত", "Decisions"),
        h: b("if, elif, else: প্রোগ্রাম যখন বেছে নেয়", "if, elif, else: when a program chooses"),
        mock: {type: "code", file: "grade.py", src: code('marks = int(input("Marks: "))', "if marks >= 80:", '    print("A+")', "elif marks >= 33:", '    print("Pass")', "else:", '    print("Fail")')},
        pts: [
          b("`if` এর শর্ত সত্য হলে তার নিচের ইনডেন্ট করা লাইন চলে।", "If the `if` condition is true, its indented lines run."),
          b("না হলে `elif` (else if) এর শর্ত দেখে, ক্রমানুসারে।", "If not, it checks the `elif` (else if) conditions in order."),
          b("কোনোটাই সত্য না হলে `else` চলে। মাত্র একটা ব্লকই চলে।", "If none is true, `else` runs. Only one block ever runs."),
          b("শর্তের শেষে কোলন `:` লাগে, আর ভেতরের লাইন **চার ঘর** ডানে।", "Each condition ends with a colon `:`, and the lines inside move **four spaces** right.")
        ],
        box: {t: b("ক্রম খেয়াল করো: ৯০ নম্বর `>= 33` ও সত্য, কিন্তু আগে `>= 80` মিলে যায়, তাই শুধু A+ দেখায়।", "Watch the order: 90 is also `>= 33`, but `>= 80` matches first, so only A+ is shown.")}},

      {id: "oddeven", type: "code", tag: b("হাতে-কলমে", "Hands on"),
        h: b("জোড় না বিজোড়?", "Even or odd?"),
        task: b("একটা পূর্ণসংখ্যা ইনপুট নাও। জোড় হলে `Even`, বিজোড় হলে `Odd` দেখাও।", "Take a whole number. Show `Even` if it's even and `Odd` if it's odd."),
        starter: code('n = int(input("Number: "))', "if ", "", ""),
        inputs: ["7"],
        tests: [{in: ["10"], want: ["Even"], not: ["Odd"]}, {in: ["7"], want: ["Odd"], not: ["Even"]}, {in: ["0"], want: ["Even"], not: ["Odd"]}], must: ["if", "%"],
        hint: b("কোনো সংখ্যাকে ২ দিয়ে ভাগ করলে ভাগশেষ ০ হলে সংখ্যাটা জোড়। ভাগশেষের অপারেটর `%`।", "A number is even when dividing by 2 leaves remainder 0. The remainder operator is `%`."),
        solution: code('n = int(input("Number: "))', "if n % 2 == 0:", '    print("Even")', "else:", '    print("Odd")')},

      {id: "largest", type: "code", tag: b("হাতে-কলমে", "Hands on"),
        h: b("তিনটির মধ্যে বড়", "The largest of three"),
        task: b("ফ্লোচার্টের প্রোগ্রামটা এবার নিজে লেখো: তিনটি সংখ্যা ইনপুট নিয়ে `Largest:` এবং সবচেয়ে বড় সংখ্যাটি দেখাও। `max()` ছাড়া, `if` দিয়ে করো।", "Now write the flowchart's program yourself: take three numbers and show `Largest:` and the biggest one. Do it with `if`, not `max()`."),
        starter: code('a = int(input("a: "))', 'b = int(input("b: "))', 'c = int(input("c: "))', ""),
        inputs: ["3", "9", "5"],
        tests: [{in: ["3", "9", "5"], want: ["Largest", "9"]}, {in: ["9", "3", "5"], want: ["Largest", "9"]}, {in: ["2", "4", "8"], want: ["Largest", "8"]}, {in: ["5", "5", "1"], want: ["Largest", "5"]}], must: ["if"],
        hint: b("ফ্লোচার্ট অনুসরণ করো: `if a >= b and a >= c:` হলে a বড়, `elif b >= c:` হলে b, নইলে c।", "Follow the flowchart: `if a >= b and a >= c:` then a, `elif b >= c:` then b, else c."),
        solution: code('a = int(input("a: "))', 'b = int(input("b: "))', 'c = int(input("c: "))', "if a >= b and a >= c:", '    print("Largest:", a)', "elif b >= c:", '    print("Largest:", b)', "else:", '    print("Largest:", c)'),
        solNote: b("`>=` ব্যবহার করায় দুটো সংখ্যা সমান হলেও (৫, ৫, ১) ঠিক উত্তর আসে। চতুর্থ পরীক্ষাটা ঠিক এটাই দেখে।", "Using `>=` gives the right answer even when two numbers are equal (5, 5, 1). The fourth test checks exactly that.")},

      {id: "loops", type: "lesson", tag: b("লুপ", "Loops"),
        h: b("একই কাজ বারবার: for আর while", "Doing it again and again: for and while"),
        mock: {type: "code", file: "loops.py", src: code("for i in range(1, 6):", "    print(i)", "", "n = 5", "while n > 0:", "    print(n)", "    n = n - 1")},
        terms: [
          ["`for`", b("জানা সংখ্যকবার ঘোরে। `range(1, 6)` দেয় 1, 2, 3, 4, 5 (শেষ সংখ্যা 6 বাদ)।", "Repeats a known number of times. `range(1, 6)` gives 1, 2, 3, 4, 5 (the end, 6, is left out).")],
          ["`while`", b("শর্ত সত্য থাকা পর্যন্ত ঘোরে। ভেতরে এমন কিছু থাকতে হবে যা শর্তকে একসময় মিথ্যা করে, নইলে লুপ কখনো থামবে না।", "Repeats while a condition is true. Something inside must eventually make it false, or the loop never stops.")],
          ["`break`", b("লুপ তখনই থামিয়ে বেরিয়ে যায়।", "Leaves the loop right away.")],
          ["`continue`", b("এবারের বাকি লাইনগুলো বাদ দিয়ে লুপের পরের বারে চলে যায়।", "Skips the rest of this round and goes to the next.")],
          ["`pass`", b("কিছুই করে না। ব্লক খালি রাখতে জায়গা ধরে রাখে।", "Does nothing. It holds a place where a block must not be empty.")]
        ]},

      {id: "robo", type: "game", game: "robot", tag: b("খেলা", "Game"),
        h: b("লুপ দিয়ে রোবট চালাও", "Drive the robot with loops"),
        how: b("ব্লক দিয়ে প্রোগ্রাম বানাও, তারপর ▶ চালাও। ব্লকের সংখ্যা বাঁধা, তাই যে অংশ বারবার আসে সেটা লুপে ভরো, ঠিক পাইথনের for লুপের মতো।", "Build a program with blocks, then press ▶ Run. Blocks are limited, so put the repeating part in a loop, just like a Python for loop."),
        levels: [
          {map: ["S.###", "#..##", "##..#", "###.G"], dir: 1, max: 5, loop: true, hint: b("সিঁড়ির মতো পথ। এগোও, ডানে ঘোরো, এগোও, বাঁয়ে ঘোরো… এই চারটা ধাপ বারবার আসছে।", "A staircase path. Forward, turn right, forward, turn left… these four steps keep repeating.")},
          {map: ["S...", "###.", "###.", "G..."], dir: 1, max: 5, loop: true, hint: b("তিন ঘর এগিয়ে ডানে ঘোরা, এটাই পুরো পথের একক। লুপে ঘোরাটাও রাখো।", "Three steps forward then a right turn is the unit of the whole path. Keep the turn inside the loop.")},
          {map: ["S.....", "#####.", "......", ".#####", "G....."], dir: 1, max: 11, loop: true, hint: b("দুটো লম্বা সারির জন্য দুটো লুপ লাগবে। মাঝের বাঁকগুলো আলাদা ব্লকে।", "The two long rows need two loops. The bends in between are separate blocks.")}
        ],
        tnote: b("প্রতিটা লেভেলের সমাধান আগে পাইথনের মতো লেখান, যেমন `for i in range(3):` তার নিচে ধাপগুলো। তারপর ব্লক সাজাতে দিন।", "Have students write each solution Python-style first, like `for i in range(3):` with the steps beneath. Then let them lay out the blocks.")},

      {id: "trace", type: "trace", tag: b("ধাপে ধাপে", "Step by step"),
        h: b("লুপের ভেতরে কী ঘটে?", "What happens inside a loop?"),
        p: b("▶ চেপে এক লাইন করে চালাও। হলুদ লাইনটা এখন চলছে। চলকের মান কীভাবে বদলায় দেখো।", "Press ▶ to run one line at a time. The highlighted line is running now. Watch how the variables change."),
        file: "total.py", src: code("total = 0", "for i in range(1, 4):", "    total = total + i", "    print(i, total)", 'print("Done", total)'),
        vars: ["i", "total"],
        steps: [
          {line: 1, vars: {total: 0}, note: b("total এ 0 রাখা হলো", "total gets 0")},
          {line: 2, vars: {i: 1, total: 0}, note: b("প্রথমবার: i = 1", "First round: i = 1")},
          {line: 3, vars: {i: 1, total: 1}, note: "0 + 1"},
          {line: 4, vars: {i: 1, total: 1}, out: "1 1"},
          {line: 2, vars: {i: 2, total: 1}, note: b("দ্বিতীয়বার: i = 2", "Second round: i = 2")},
          {line: 3, vars: {i: 2, total: 3}, note: "1 + 2"},
          {line: 4, vars: {i: 2, total: 3}, out: "2 3"},
          {line: 2, vars: {i: 3, total: 3}, note: b("তৃতীয়বার: i = 3", "Third round: i = 3")},
          {line: 3, vars: {i: 3, total: 6}, note: "3 + 3"},
          {line: 4, vars: {i: 3, total: 6}, out: "3 6"},
          {line: 2, vars: {i: 3, total: 6}, note: b("range(1, 4) শেষ, লুপ থামল", "range(1, 4) is used up, the loop ends")},
          {line: 5, vars: {i: 3, total: 6}, out: "Done 6"}
        ],
        after: b("লক্ষ করো: লাইন ২ আর ৩-৪ তিনবার চলল, কিন্তু লাইন ১ আর ৫ মাত্র একবার। কারণ শুধু ইনডেন্ট করা লাইনগুলোই লুপের ভেতরে।", "Notice: lines 2 and 3-4 ran three times, but lines 1 and 5 only once. Only the indented lines are inside the loop."),
        tnote: b("প্রতিটি ধাপের আগে ক্লাসকে জিজ্ঞেস করুন: পরের লাইনে total কত হবে?", "Before each step, ask the class: what will total be after the next line?")},

      {id: "table", type: "code", tag: b("হাতে-কলমে", "Hands on"),
        h: b("নামতা বানাও", "Make a times table"),
        task: b("একটা সংখ্যা n ইনপুট নিয়ে তার ১ থেকে ১০ পর্যন্ত নামতা দেখাও, এভাবে: `5 x 1 = 5`", "Take a number n and show its times table from 1 to 10, like this: `5 x 1 = 5`"),
        starter: code('n = int(input("n: "))', "for i in range(1, 11):", "    "),
        inputs: ["5"],
        tests: [{in: ["5"], want: ["5 x 1 = 5", "5 x 2 = 10", "5 x 10 = 50"]}, {in: ["7"], want: ["7 x 1 = 7", "7 x 9 = 63", "7 x 10 = 70"], not: ["7 x 11"]}], must: ["for"],
        hint: b("লুপের ভেতরে লেখো: `print(n, \"x\", i, \"=\", n * i)`। print কমা দিয়ে আলাদা জিনিসের মাঝে নিজেই ফাঁকা দেয়।", "Inside the loop write: `print(n, \"x\", i, \"=\", n * i)`. print puts a space between items separated by commas."),
        solution: code('n = int(input("n: "))', "for i in range(1, 11):", '    print(n, "x", i, "=", n * i)')},

      {id: "whilebug", type: "code", tag: b("ভুল ধরো", "Find the bug"),
        h: b("যে লুপ কখনো থামে না", "The loop that never stops"),
        task: b("এটা ১ থেকে n পর্যন্ত যোগফল দেখানোর কথা, কিন্তু **চালাও** চাপলে আটকে যায়। কয়েক সেকেন্ড পর সাইট নিজেই থামিয়ে দেবে। কেন আটকায় খুঁজে ঠিক করো।", "This should show the sum from 1 to n, but when you press **Run** it gets stuck. After a few seconds the site stops it for you. Find out why and fix it."),
        starter: code('n = int(input("n: "))', "i = 1", "total = 0", "while i <= n:", "    total = total + i", 'print("Sum:", total)'),
        starterLoops: true,
        inputs: ["10"],
        tests: [{in: ["10"], want: ["Sum", "55"]}, {in: ["100"], want: ["Sum", "5050"]}], must: ["while"],
        hint: b("লুপের ভেতরে `i` কি কখনো বাড়ছে? না বাড়লে `i <= n` চিরকাল সত্য থাকে।", "Does `i` ever grow inside the loop? If not, `i <= n` stays true forever."),
        solution: code('n = int(input("n: "))', "i = 1", "total = 0", "while i <= n:", "    total = total + i", "    i = i + 1", 'print("Sum:", total)'),
        box: {t: b("while লেখার পর নিজেকে জিজ্ঞেস করো: শর্তটা কীভাবে একসময় মিথ্যা হবে?", "After writing a while loop, ask yourself: how will the condition become false?")}},

      {id: "db", type: "lesson", tag: b("ডেটাবেজ", "Databases"),
        h: b("হাজার শিক্ষার্থীর তথ্য কোথায় থাকে?", "Where do a thousand students' details live?"),
        p: b("স্কুলের ফলাফল, হাসপাতালের রোগীর তালিকা বা জাতীয় পরিচয়পত্রের তথ্য সাজিয়ে রাখা হয় **ডেটাবেজে**, যাতে দরকারি তথ্য সেকেন্ডে খুঁজে পাওয়া, যোগ করা বা বদলানো যায়। ডেটাবেজের তথ্য থাকে সারণিতে (টেবিল)।",
          "School results, hospital patient lists and national ID details are kept in a **database**, so the right information can be found, added or changed in seconds. A database keeps its data in tables."),
        mock: {type: "table", cols: [b("রোল", "Roll"), b("নাম", "Name"), b("শ্রেণি", "Class"), b("নম্বর", "Marks")], rows: [
          [b("১", "1"), b("মিতু", "Mitu"), b("নবম", "9"), b("৮৫", "85")],
          [b("২", "2"), b("রাফি", "Rafi"), b("নবম", "9"), b("৬২", "62")],
          [b("৩", "3"), b("নাদিয়া", "Nadia"), b("নবম", "9"), b("৯১", "91")],
          [b("৪", "4"), b("তানভীর", "Tanvir"), b("নবম", "9"), b("৭৪", "74")]]},
        terms: [
          [b("ফিল্ড", "Field"), b("একটা কলাম, একই ধরনের তথ্য: যেমন নাম বা নম্বর।", "A column holding one kind of data, like name or marks.")],
          [b("রেকর্ড", "Record"), b("একটা সারি, একজনের সব তথ্য একসাথে: যেমন রোল ৩, নাদিয়া, নবম, ৯১।", "A row with all of one person's data together, like roll 3, Nadia, Class 9, 91.")],
          [b("প্রাইমারি কি", "Primary key"), b("যে ফিল্ডের মান প্রতিটা রেকর্ডে আলাদা, তাই একে দিয়ে নির্দিষ্ট রেকর্ড চেনা যায়: যেমন রোল।", "A field whose value is different in every record, so it picks out exactly one record, like roll.")],
          [b("কোয়েরি", "Query"), b("ডেটাবেজের কাছে প্রশ্ন: যেমন \"৮০-র বেশি নম্বর কারা পেয়েছে?\"", "A question put to the database, like \"Who scored more than 80?\"")]
        ],
        box: {t: b("একই নামের দুজন থাকতে পারে, কিন্তু একই রোল দুজনের হয় না। তাই নাম প্রাইমারি কি হিসেবে ভালো না। এমএস অ্যাক্সেস, গুগল শিটস বা মাইএসকিউএল দিয়ে ডেটাবেজ বানানো যায়।", "Two people can share a name, but not a roll number. That's why a name makes a poor primary key. Databases can be built with MS Access, Google Sheets or MySQL.")}},

      {id: "dbSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("ফিল্ড, নাকি রেকর্ড?", "Field or record?"),
        buckets: [b("ফিল্ড (কলাম)", "Field (column)"), b("রেকর্ড (সারি)", "Record (row)")],
        items: [
          {t: b("নাম", "Name"), b: 0},
          {t: b("জন্মতারিখ", "Date of birth"), b: 0},
          {t: b("মোবাইল নম্বর", "Mobile number"), b: 0},
          {t: b("রোল ২, রাফি, নবম, ৬২", "Roll 2, Rafi, Class 9, 62"), b: 1},
          {t: b("একজন রোগীর নাম, বয়স আর রক্তের গ্রুপ একসাথে", "One patient's name, age and blood group together"), b: 1},
          {t: b("একটা বইয়ের নাম, লেখক আর প্রকাশের সাল", "One book's title, author and year"), b: 1}
        ]},

      {id: "keyChoice", type: "choice", tag: b("কোনটা বাছবে?", "Which would you pick?"),
        h: b("কোন ফিল্ডকে প্রাইমারি কি বানাবে?", "Which field should be the primary key?"),
        p: b("স্কুলের লাইব্রেরির সদস্যদের জন্য ডেটাবেজ হচ্ছে। ফিল্ডগুলো: নাম, শ্রেণি, সদস্য নম্বর, মোবাইল নম্বর।", "A database is being made for the school library's members. The fields are: name, class, member number, mobile number."),
        q: b("কোনটা প্রাইমারি কি হওয়া উচিত?", "Which should be the primary key?"),
        opts: [
          {t: b("নাম", "Name"), s: 0, res: b("একই নামের একাধিক শিক্ষার্থী থাকতে পারে, তখন কোন রেকর্ড কার, বোঝা যাবে না।", "Several students can share a name, and then you can't tell whose record is whose.")},
          {t: b("সদস্য নম্বর", "Member number"), s: 2, res: b("ঠিক। প্রতিটা সদস্যকে আলাদা নম্বর দেওয়া হয়, আর তা বদলায় না। প্রাইমারি কি-তে মান আলাদা আর স্থির থাকা দরকার।", "Right. Each member gets a different number that doesn't change. A primary key needs values that are unique and stable.")},
          {t: b("মোবাইল নম্বর", "Mobile number"), s: 1, res: b("প্রায় আলাদা, কিন্তু ভাইবোন একই নম্বর দিতে পারে, আর নম্বর বদলায়ও। তাই নিরাপদ না।", "Nearly unique, but siblings may give the same number, and numbers change. So it isn't safe.")},
          {t: b("শ্রেণি", "Class"), s: 0, res: b("একই শ্রেণিতে অনেকে পড়ে; এটা দিয়ে একজনকে আলাদা করা যায় না।", "Many students share a class; it can't pick out one person.")}
        ]},

      {id: "dbCode", type: "code", tag: b("হাতে-কলমে", "Hands on"), noInput: true,
        h: b("পাইথনে রেকর্ড থেকে খোঁজা", "Searching records in Python"),
        task: b("নিচে চারজনের রেকর্ড পাইথনে রাখা। প্রতিটা রেকর্ড একটা ডিকশনারি, যেখানে ফিল্ডের নাম দিয়ে মান পাওয়া যায়, যেমন `s[\"marks\"]`। এখন প্রোগ্রাম সবার নাম দেখাচ্ছে। বদলে দাও, যাতে শুধু **৮০ বা তার বেশি** নম্বর পাওয়াদের নাম দেখায়। এটাই একটা ছোট কোয়েরি।",
          "Below, four records are stored in Python. Each record is a dictionary, where a field's name gets its value, like `s[\"marks\"]`. Right now the program shows every name. Change it to show only those with **80 or more** marks. That's a small query."),
        starter: code("students = [", '    {"roll": 1, "name": "Mitu", "marks": 85},', '    {"roll": 2, "name": "Rafi", "marks": 62},', '    {"roll": 3, "name": "Nadia", "marks": 91},', '    {"roll": 4, "name": "Tanvir", "marks": 74},', "]", "", "for s in students:", '    print(s["name"])', ""),
        tests: [{in: [], want: ["Mitu", "Nadia"], not: ["Rafi", "Tanvir"]}], must: ["if", "for"],
        hint: b("`print`-এর আগে একটা শর্ত বসাও: `if s[\"marks\"] >= 80:` আর `print` লাইনটা আরও চার ঘর ডানে সরাও।", "Put a condition before `print`: `if s[\"marks\"] >= 80:`, and move the `print` line four more spaces right."),
        solution: code("students = [", '    {"roll": 1, "name": "Mitu", "marks": 85},', '    {"roll": 2, "name": "Rafi", "marks": 62},', '    {"roll": 3, "name": "Nadia", "marks": 91},', '    {"roll": 4, "name": "Tanvir", "marks": 74},', "]", "", "for s in students:", '    if s["marks"] >= 80:', '        print(s["name"])'),
        box: {t: b("আসল ডেটাবেজে এই প্রশ্ন লেখা হয় এসকিউএল ভাষায়: `SELECT name FROM students WHERE marks >= 80;` ভাবনাটা একই: কোন ফিল্ড চাই, কোন সারণি থেকে, কোন শর্তে।", "In a real database this question is written in SQL: `SELECT name FROM students WHERE marks >= 80;` The idea is the same: which field, from which table, under which condition.")}},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("ডেটাবেজের সারণিতে একজনের সব তথ্য নিয়ে একটা সারিকে কী বলে?", "In a database table, what is a row holding all of one person's data called?"),
            o: [b("ফিল্ড", "Field"), b("রেকর্ড", "Record"), b("কোয়েরি", "Query"), b("ফাইল", "File")], a: 1,
            why: b("কলাম হলো ফিল্ড, সারি হলো রেকর্ড।", "Columns are fields; rows are records.")},
          {q: b("প্রাইমারি কি হিসেবে কোনটি সবচেয়ে উপযুক্ত?", "Which makes the best primary key?"),
            o: [b("শিক্ষার্থীর নাম", "Student's name"), b("পিতার নাম", "Father's name"), b("রোল নম্বর", "Roll number"), b("গ্রামের নাম", "Village name")], a: 2,
            why: b("রোল প্রতিজনের আলাদা।", "Each student's roll is different.")},
          {q: b("ফ্লোচার্টে সিদ্ধান্ত বোঝাতে কোন চিহ্ন ব্যবহার হয়?", "Which flowchart symbol shows a decision?"),
            o: [b("আয়তক্ষেত্র", "Rectangle"), b("রম্বস", "Diamond"), b("ডিম্বাকার", "Oval"), b("সামান্তরিক", "Parallelogram")], a: 1, why: b("রম্বস হ্যাঁ/না প্রশ্নের জন্য।", "The diamond is for yes/no questions.")},
          {q: b("যে অনুবাদক পুরো প্রোগ্রাম একবারে মেশিন ভাষায় রূপান্তর করে—", "The translator that converts a whole program to machine language at once is a:"),
            o: [b("ইন্টারপ্রেটার", "Interpreter"), b("অ্যাসেম্বলার", "Assembler"), b("কম্পাইলার", "Compiler"), b("এডিটর", "Editor")], a: 2, why: b("ইন্টারপ্রেটার লাইন ধরে চালায়; কম্পাইলার পুরোটা একবারে।", "An interpreter goes line by line; a compiler does it all at once.")},
          {q: b("নিচের কোডের আউটপুট কী?", "What does this code print?"), code: code('a = "5"', 'b = "3"', "print(a + b)"),
            o: ["`8`", "`53`", "`5 3`", b("এরর", "Error")], a: 1, why: b("দুটোই লেখা (string), তাই + জোড়া লাগায়।", "Both are text (strings), so + joins them.")},
          {q: b("`17 % 5` এর মান কত?", "What is `17 % 5`?"), o: ["`3`", "`3.4`", "`2`", "`12`"], a: 2, why: b("১৭ ÷ ৫ = ৩, ভাগশেষ ২।", "17 ÷ 5 = 3, remainder 2.")},
          {q: b("`range(2, 6)` কোন সংখ্যাগুলো দেয়?", "Which numbers does `range(2, 6)` give?"),
            o: ["2, 3, 4, 5, 6", "2, 3, 4, 5", "3, 4, 5, 6", "2, 6"], a: 1, why: b("শেষ সংখ্যা বাদ যায়।", "The end number is left out.")},
          {q: b("নিচের কোডটি কতবার Hi দেখাবে?", "How many times does this code print Hi?"), code: code("for i in range(5):", "    if i == 3:", "        break", '    print("Hi")'),
            o: ["5", "4", "3", "2"], a: 2, why: b("i = 0, 1, 2 তে Hi দেখায়; i = 3 এ break লুপ থামায়।", "Hi prints for i = 0, 1, 2; at i = 3, break stops the loop.")},
          {q: b("পাইথন সম্পর্কে—", "About Python:"),
            st: [b("এটি একটি উচ্চস্তরের ভাষা", "it is a high-level language"), b("ইনডেন্ট দিয়ে ব্লক বোঝানো হয়", "indentation marks a block"), b("`input()` সবসময় পূর্ণসংখ্যা দেয়", "`input()` always gives a whole number")],
            o: I2, a: 0, why: b("`input()` লেখা (string) দেয়, তাই iii ভুল।", "`input()` gives text (a string), so iii is wrong.")},
          {q: b("একটি while লুপ কখনো না থামলে কারণ হতে পারে—", "A while loop that never stops may be because:"),
            st: [b("শর্ত কখনো মিথ্যা হয় না", "the condition never becomes false"), b("লুপের ভেতরে চলক বাড়ানো হয়নি", "the variable is never changed inside the loop"), b("লুপে print নেই", "there is no print in the loop")],
            o: I2, a: 0, why: b("print থাকা না থাকায় লুপ থামা নির্ভর করে না।", "Whether a loop stops doesn't depend on print.")}
        ]},

      {id: "cq", type: "cq", h: b("রিমার বিদ্যুৎ বিল", "Rima's electricity bill"),
        stem: [b("রিমা একটি প্রোগ্রাম লিখছে যা মাসে খরচ হওয়া বিদ্যুতের ইউনিট নিয়ে বিল হিসাব করবে। প্রথম ১০০ ইউনিট পর্যন্ত প্রতি ইউনিট ৫ টাকা, তার বেশি হলে পুরো বিল প্রতি ইউনিট ৭ টাকা। তার লেখা কোডটি নিচে দেওয়া হলো, কিন্তু ১২০ ইনপুট দিলে বিলের বদলে দ্বিতীয় লাইনে এই এরর আসে: TypeError: '<=' not supported between instances of 'str' and 'int'",
          "Rima is writing a program that takes the units of electricity used in a month and calculates the bill. Up to 100 units cost 5 taka per unit; above that, the whole bill is 7 taka per unit. Her code is below, but with an input of 120, instead of a bill she gets this error on line 2: TypeError: '<=' not supported between instances of 'str' and 'int'")],
        code: code('units = input("Units: ")', "if units <= 100:", "    bill = units * 5", "else:", "    bill = units * 7", 'print("Bill:", bill)'),
        parts: [
          {lv: "k", m: 1, q: b("চলক কী?", "What is a variable?"), ans: b("চলক হলো একটা নাম, যার মধ্যে প্রোগ্রাম চলার সময় কোনো মান রাখা ও বদলানো যায়।", "A variable is a name that holds a value which can be stored and changed while the program runs.")},
          {lv: "u", m: 2, q: b("উদ্দীপকের কোডে `else` অংশটির কাজ ব্যাখ্যা করো।", "Explain what the `else` part does in the code."),
            ans: b("`if` এর শর্ত `units <= 100` মিথ্যা হলে, অর্থাৎ ইউনিট ১০০-র বেশি হলে, `else` ব্লক চলে এবং প্রতি ইউনিট ৭ টাকা হারে বিল হিসাব করে। দুটো ব্লকের মধ্যে একটাই চলে।", "When the `if` condition `units <= 100` is false, meaning more than 100 units, the `else` block runs and charges 7 taka per unit. Only one of the two blocks runs.")},
          {lv: "a", m: 3, q: b("রিমার প্রোগ্রামের ভুলটি শনাক্ত করে সংশোধিত কোড লেখো।", "Identify the bug in Rima's program and write the corrected code."),
            ans: b("`input()` লেখা (string) দেয়। লাইন ২-এ লেখা \"120\" কে সংখ্যা 100-এর সাথে `<=` দিয়ে তুলনা করা যায় না, তাই TypeError হয়। সমাধান: ইনপুটকে `int()` দিয়ে সংখ্যায় বদলানো। সংশোধিত কোড:", "`input()` gives text (a string). On line 2, the text \"120\" can't be compared with the number 100 using `<=`, so Python raises a TypeError. The fix: turn the input into a number with `int()`. Corrected code:"),
            code: code('units = int(input("Units: "))', "if units <= 100:", "    bill = units * 5", "else:", "    bill = units * 7", 'print("Bill:", bill)'),
            pts: [b("ভুল শনাক্ত: input লেখা দেয়", "Bug found: input gives text"), b("int() দিয়ে রূপান্তর", "Convert with int()"), b("পূর্ণ সংশোধিত কোড", "Full corrected code")]},
          {lv: "h", m: 4, q: b("বিদ্যুৎ অফিস চায় একসাথে ৫টি বাসার বিল হিসাব হোক, আর শেষে মোট বিলও দেখানো হোক। রিমার প্রোগ্রাম কীভাবে পরিবর্তন করবে? যুক্তিসহ কোড লেখো।", "The power office wants bills for 5 homes at once, plus the total at the end. How would you change Rima's program? Write the code with reasons."),
            ans: b("একই কাজ ৫ বার করতে হবে, সংখ্যা জানা, তাই `for` লুপ সবচেয়ে উপযুক্ত। লুপের আগে `total = 0` রাখব, প্রতিবার একেকটা বিল `total` এ যোগ হবে, আর লুপ শেষে মোট দেখাব।", "The same job runs 5 times and the count is known, so a `for` loop fits best. Set `total = 0` before the loop, add each bill to `total` in every round, and show the total after the loop."),
            code: code("total = 0", "for home in range(1, 6):", '    units = int(input("Units: "))', "    if units <= 100:", "        bill = units * 5", "    else:", "        bill = units * 7", '    print("Home", home, "bill:", bill)', "    total = total + bill", 'print("Total:", total)'),
            pts: [b("for লুপ বাছাইয়ের যুক্তি", "Why a for loop"), b("লুপের আগে total = 0", "total = 0 before the loop"), b("লুপের ভেতরে int(input()) ও if-else", "int(input()) and if-else inside the loop"), b("শেষে মোট দেখানো", "Show the total at the end")]}
        ],
        tnote: b("ঘ অংশের সমাধান শিক্ষার্থীরা বাসায় লিখে পরের ক্লাসে এই সাইটের যেকোনো কোড স্ক্রিনে চালিয়ে মিলিয়ে নিতে পারে।", "Students can write part ঘ at home and check it by running it in any code screen on this site in the next class.")},

      {id: "end", type: "end"}
    ]
  };
})();
