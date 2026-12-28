/* Class 8, Chapter 6 (new in the 2027 book): Solving problems through programming.
   Built from news reports of the 2027 book's plan (everyday problem steps, algorithms, flowcharts, pseudocode, and the same
   program in C and Python). Original teaching text written for this site, not copied from the NCTB book.
   Check against the printed book once NCTB posts it. Code and program output stay in English. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  function code() { return Array.prototype.slice.call(arguments).join("\n"); }

  window.ICT.chapters["8-6"] = {
    cls: "8", n: 6, mins: 100,
    title: b("প্রোগ্রামিংয়ের মাধ্যমে সমস্যা সমাধান", "Solving problems through programming"),
    blurb: b("দৈনন্দিন সমস্যা সমাধানের ধাপ, অ্যালগরিদম থেকে ফ্লোচার্ট আর সিউডোকোড, তারপর একই সমাধান সি আর পাইথনে। শেষে নিজে পাইথনে প্রথম প্রোগ্রাম চালানো।",
      "The steps for solving everyday problems, from an algorithm to a flowchart and pseudocode, then the same solution in C and Python. Finally, running your own first Python program."),
    outcomes: [
      b("সমস্যা সমাধানের ধাপগুলো ক্রম অনুযায়ী বলতে পারবে", "List the steps of solving a problem in order"),
      b("ফ্লোচার্টের চিহ্নগুলো চিনে সহজ ফ্লোচার্ট আঁকতে পারবে", "Recognise flowchart symbols and draw a simple flowchart"),
      b("অ্যালগরিদমকে সিউডোকোডে লিখতে পারবে", "Write an algorithm as pseudocode"),
      b("একই সমাধান সি আর পাইথনে কেমন দেখায়, তুলনা করতে পারবে", "Compare how the same solution looks in C and in Python"),
      b("পাইথনে ইনপুট নিয়ে শর্ত দেখে ফল দেখানোর প্রোগ্রাম লিখতে পারবে", "Write a Python program that takes input, checks a condition and shows a result")
    ],
    summary: [
      b("সমস্যা সমাধানের ধাপ: সমস্যা বোঝা, অ্যালগরিদম লেখা, ফ্লোচার্ট বা সিউডোকোড, প্রোগ্রাম লেখা, আর পরীক্ষা করে ভুল ঠিক করা।", "Problem-solving steps: understand the problem, write an algorithm, draw a flowchart or write pseudocode, write the program, then test it and fix mistakes."),
      b("ফ্লোচার্টে ডিম্বাকার = শুরু/শেষ, সামান্তরিক = ইনপুট/আউটপুট, আয়তক্ষেত্র = কাজ, রম্বস = সিদ্ধান্ত, তীর = প্রবাহ।", "In a flowchart: oval = start/end, parallelogram = input/output, rectangle = process, diamond = decision, arrow = flow."),
      b("সিউডোকোড সাধারণ ভাষায় লেখা প্রোগ্রামের খসড়া; একে যেকোনো প্রোগ্রামিং ভাষায় রূপ দেওয়া যায়।", "Pseudocode is a draft of a program in everyday language; it can be turned into any programming language."),
      b("সি-তে চলকের ধরন আগে বলে দিতে হয় আর প্রতিটা নির্দেশের শেষে সেমিকোলন (;) লাগে; পাইথনে লেখা ছোট, আর ভেতরের লাইন ডানে সরিয়ে (ইনডেন্ট) ব্লক বোঝানো হয়।", "In C you declare each variable's type and end every statement with a semicolon (;); Python is shorter and uses indentation to show blocks.")
    ],
    teacher: {
      flow: [
        {m: 6, t: b("শুরুর প্রশ্ন: তিন বন্ধুর রান। বোর্ডে তিনটা সংখ্যা লিখে জিজ্ঞেস করুন, মাথায় কীভাবে সবচেয়ে বড়টা খুঁজলে, ধাপে ধাপে বলো।", "Opening question: three friends' runs. Write three numbers on the board and ask how they found the biggest in their head, step by step.")},
        {m: 10, t: b("সমস্যা সমাধানের পাঁচ ধাপ আর ধাপ মেলানো।", "The five problem-solving steps and the ordering game.")},
        {m: 14, t: b("ফ্লোচার্টের চিহ্ন; বোর্ডে চিহ্নগুলো এঁকে নাম বলান। তারপর জোড়া মেলানো আর জোড়-বিজোড়ের সিউডোকোড ধাপে ধাপে।", "Flowchart symbols; draw them on the board and have students name them. Then the matching game and stepping through the even-or-odd pseudocode.")},
        {m: 15, t: b("একই সমাধান সি আর পাইথনে। প্রজেক্টরে দুটো কোড পাশাপাশি রেখে মিল-অমিল খুঁজতে বলুন। তারপর কোন লাইন কোন ভাষার, বাছাই খেলা।", "The same solution in C and Python. Put both on the projector side by side and ask for similarities and differences. Then the which-language sorting game.")},
        {m: 15, t: b("পাইথনে পাস-ফেলের প্রোগ্রাম। কম্পিউটার কম থাকলে জোড়ায় কাজ করান; একজন টাইপ করবে, অন্যজন সিউডোকোড দেখে বলবে।", "The pass-or-fail program in Python. If there are few computers, work in pairs: one types, the other reads out the pseudocode.")},
        {m: 8, t: b("প্রোগ্রামিংয়ের রেস, দলে দলে।", "The programming race, in teams.")},
        {m: 32, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে। প্রতিটা দল নিজের ফ্লোচার্ট বোর্ডে আঁকবে।", "MCQs together; the creative question in groups. Each group draws its flowchart on the board.")}
      ],
      discuss: [
        b("ফ্লোচার্ট আর সিউডোকোড, দুটোই অ্যালগরিদম দেখায়। কোনটা কখন বেশি কাজের?", "Both flowcharts and pseudocode show an algorithm. When is each more useful?"),
        b("প্রোগ্রাম চললেই কি ঠিক? কোন কোন ইনপুট দিয়ে পরীক্ষা করলে ভুল ধরা পড়বে?", "If a program runs, is it correct? Which inputs would you test with to catch mistakes?"),
        b("সি আর পাইথনের মধ্যে কোনটা শুরুতে শেখা সহজ মনে হলো, কেন?", "Which seemed easier to start with, C or Python, and why?")
      ],
      homework: b("একটা দোকানে ৫০০ টাকার বেশি কেনাকাটায় ১০% ছাড়। মোট দাম ইনপুট নিয়ে পরিশোধের টাকা বের করার ফ্লোচার্ট আঁকো আর সিউডোকোড লেখো। পারলে পাইথনেও লিখে দেখো।",
        "A shop gives 10% off on purchases over 500 taka. Draw a flowchart and write pseudocode that takes the total price and works out what to pay. If you can, write it in Python too.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("কে সবচেয়ে বেশি রান করল?", "Who scored the most runs?"),
        p: b("স্কুলের ক্রিকেট ম্যাচে তিন বন্ধু রনি, তুষার আর সামি ব্যাট করেছে। খেলাধুলার শিক্ষক চান একটা প্রোগ্রাম, যেটা তিনজনের রান নিয়ে সবচেয়ে বেশি রান করা জনকে খুঁজে দেবে।", "In the school cricket match, three friends, Rony, Tushar and Sami, batted. The sports teacher wants a program that takes the three scores and finds who made the most runs."),
        q: b("প্রোগ্রাম লেখার আগে প্রথম কাজ কী?", "What's the first thing to do before writing the program?"),
        opts: [
          {t: b("সাথে সাথে কম্পিউটারে কোড লেখা শুরু করা", "Start typing code on the computer straight away"), s: 0,
            res: b("সমস্যা না বুঝে কোড লিখলে প্রায়ই ভুল প্রোগ্রাম হয়, পরে পুরোটা আবার লিখতে হয়।", "Coding before understanding the problem often gives a wrong program that has to be rewritten.")},
          {t: b("সমস্যাটা বোঝা: ইনপুট কী (তিনটা রান), আউটপুট কী (সবচেয়ে বেশি রান), তারপর ধাপগুলো লেখা", "Understand the problem: what's the input (three scores), what's the output (the highest), then write the steps"), s: 2,
            res: b("ঠিক। আগে সমস্যা বুঝে অ্যালগরিদম, তারপর ফ্লোচার্ট বা সিউডোকোড, শেষে প্রোগ্রাম। আজ এই পুরো পথটা হাঁটবে, আর শেষে নিজে পাইথনে একটা প্রোগ্রাম চালাবে।", "Right. Understand the problem, write the algorithm, then a flowchart or pseudocode, and the program last. Today you'll walk this whole path and finish by running a Python program yourself.")},
          {t: b("কোন প্রোগ্রামিং ভাষা সবচেয়ে কঠিন, খুঁজে বের করা", "Find out which programming language is hardest"), s: 0,
            res: b("ভাষা পরে বাছলেও চলে। একই সমাধান যেকোনো ভাষায় লেখা যায়।", "The language can be picked later. The same solution can be written in any language.")}
        ]},

      {id: "steps", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("সমস্যা থেকে প্রোগ্রাম: পাঁচ ধাপ", "From problem to program: five steps"),
        steps: [
          b("সমস্যা বোঝা: ইনপুট আর আউটপুট ঠিক করা", "Understand the problem: decide the input and output"),
          b("অ্যালগরিদম লেখা: ধাপগুলো ক্রমানুসারে সাজানো", "Write the algorithm: list the steps in order"),
          b("ফ্লোচার্ট আঁকা বা সিউডোকোড লেখা", "Draw a flowchart or write pseudocode"),
          b("কোনো প্রোগ্রামিং ভাষায় প্রোগ্রাম লেখা", "Write the program in a programming language"),
          b("নানা ইনপুট দিয়ে চালিয়ে পরীক্ষা করা আর ভুল ঠিক করা", "Run it with different inputs and fix mistakes")],
        after: b("শেষ ধাপে ভুল পেলে আগের যেকোনো ধাপে ফিরে যেতে হতে পারে। ভুল খোঁজা আর ঠিক করাকে বলে ডিবাগিং।", "If the last step finds a mistake, you may need to go back to any earlier step. Finding and fixing mistakes is called debugging.")},

      {id: "flow", type: "lesson", tag: b("ফ্লোচার্ট", "Flowchart"),
        h: b("অ্যালগরিদমের ছবি: ফ্লোচার্ট", "A picture of an algorithm: the flowchart"),
        p: b("ফ্লোচার্ট হলো নির্দিষ্ট আকারের চিহ্ন আর তীর দিয়ে আঁকা অ্যালগরিদম। এক নজরে দেখা যায় কাজ কোথা থেকে শুরু, কোথায় সিদ্ধান্ত, আর পথ কোথায় ভাগ হয়।", "A flowchart is an algorithm drawn with standard shapes and arrows. At a glance you see where the job starts, where decisions are and where the path splits."),
        mock: {type: "table", cols: [b("আকার", "Shape"), b("নাম", "Name"), b("কাজ", "Use")], rows: [
          [b("ডিম্বাকার", "Oval"), b("টার্মিনাল", "Terminal"), b("শুরু বা শেষ", "Start or end")],
          [b("সামান্তরিক", "Parallelogram"), b("ইনপুট/আউটপুট", "Input/output"), b("তথ্য নেওয়া বা দেখানো", "Take in or show data")],
          [b("আয়তক্ষেত্র", "Rectangle"), b("প্রসেস", "Process"), b("হিসাব বা কাজ", "A calculation or action")],
          [b("রম্বস", "Diamond"), b("সিদ্ধান্ত", "Decision"), b("হ্যাঁ/না প্রশ্ন, দুই দিকে পথ", "A yes/no question with two paths")],
          [b("তীর", "Arrow"), b("প্রবাহ রেখা", "Flow line"), b("পরের ধাপ দেখায়", "Points to the next step")]]},
        fig: "flowLargest",
        p2: b("ওপরের ফ্লোচার্টটা তিনটা সংখ্যার মধ্যে বড়টা খোঁজে, ঠিক রনি-তুষার-সামির সমস্যার মতো। (সহজ রাখতে এখানে সব আকার আয়তক্ষেত্রে আঁকা; খাতায় টেবিলের আকারগুলো ব্যবহার করবে।)", "The flowchart above finds the largest of three numbers, just like the cricket problem. (To keep it simple, all shapes are drawn as rectangles here; in your notebook, use the shapes in the table.)")},

      {id: "shapeMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("ফ্লোচার্টের চিহ্ন: জোড়া মেলাও", "Flowchart symbols: match the pairs"),
        how: b("প্রতিটা আকারের সাথে তার কাজ মেলাও।", "Match each shape to its job."),
        pairs: [
          [b("ডিম্বাকার", "Oval"), b("শুরু বা শেষ", "Start or end")],
          [b("সামান্তরিক", "Parallelogram"), b("ইনপুট নাও বা ফল দেখাও", "Take input or show a result")],
          [b("আয়তক্ষেত্র", "Rectangle"), b("যোগফল = ক + খ", "sum = a + b")],
          [b("রম্বস", "Diamond"), b("নম্বর ≥ ৩৩?", "marks ≥ 33?")],
          [b("তীর", "Arrow"), b("কোন ধাপের পর কোনটা", "Which step comes next")]
        ],
        tnote: b("খেলার পর বোর্ডে চিহ্নগুলো এঁকে নাম ছাড়াই দেখান; শিক্ষার্থীরা আকার দেখে বলবে কোনটা কী।", "After the game, draw the shapes on the board without names; students say what each one is from its shape.")},

      {id: "traceEven", type: "trace", tag: b("ধাপে ধাপে", "Step by step"),
        h: b("জোড় না বিজোড়: সিউডোকোড", "Even or odd: pseudocode"),
        p: b("কোনো সংখ্যাকে ২ দিয়ে ভাগ করলে ভাগশেষ ০ হলে সংখ্যাটা জোড়। ▶ চেপে দেখো ৭ কোন পথে যায়।", "A number is even if dividing by 2 leaves remainder 0. Press ▶ to see which path 7 takes."),
        file: "জোড়-বিজোড়", src: code("শুরু", "ইনপুট নাও: n", "ভাগশেষ = n কে ২ দিয়ে ভাগ করার ভাগশেষ", "যদি ভাগশেষ = ০ হয়, তাহলে", "    দেখাও \"জোড়\"", "নইলে", "    দেখাও \"বিজোড়\"", "শেষ"),
        vars: ["n", "ভাগশেষ"],
        steps: [
          {line: 1, vars: {}, note: b("কাজ শুরু", "The job starts")},
          {line: 2, vars: {n: 7}, note: b("n-এ ৭ নেওয়া হলো", "n gets 7")},
          {line: 3, vars: {n: 7, "ভাগশেষ": 1}, note: b("৭ ÷ ২ = ৩, ভাগশেষ ১", "7 ÷ 2 = 3, remainder 1")},
          {line: 4, vars: {n: 7, "ভাগশেষ": 1}, note: b("ভাগশেষ ০? না, মিথ্যা। লাইন ৫ বাদ", "Remainder 0? No, false. Skip line 5")},
          {line: 7, vars: {n: 7, "ভাগশেষ": 1}, out: "বিজোড়"},
          {line: 8, vars: {n: 7, "ভাগশেষ": 1}, note: b("কাজ শেষ", "The job ends")}
        ],
        after: b("ফ্লোচার্টে লাইন ৪ হতো একটা রম্বস: \"ভাগশেষ = ০?\" থেকে \"হ্যাঁ\" তীর যেত \"জোড়\" দেখানোর দিকে, \"না\" তীর যেত \"বিজোড়\"-এর দিকে।", "In a flowchart, line 4 would be a diamond: \"remainder = 0?\", with a \"yes\" arrow to showing \"even\" and a \"no\" arrow to \"odd\"."),
        tnote: b("ক্লাসকে এই সিউডোকোডের ফ্লোচার্ট খাতায় আঁকতে দিন, তারপর একজনকে বোর্ডে আঁকতে বলুন।", "Have the class draw this pseudocode as a flowchart in their notebooks, then ask one student to draw it on the board.")},

      {id: "langs", type: "lesson", tag: b("সি ও পাইথন", "C and Python"),
        h: b("একই সমাধান, দুই ভাষায়", "One solution, two languages"),
        p: b("সিউডোকোড তৈরি হলে সেটাকে যেকোনো প্রোগ্রামিং ভাষায় লেখা যায়। নিচে জোড়-বিজোড়ের একই সমাধান আগে **সি** আর পরে **পাইথনে**। মিলিয়ে দেখো, ধাপগুলো একই, শুধু লেখার নিয়ম আলাদা।",
          "Once the pseudocode is ready, it can be written in any programming language. Below is the same even-or-odd solution, first in **C** and then in **Python**. Compare them: the steps are the same, only the writing rules differ."),
        mock: {type: "code", file: "even.c  |  even.py", src: code("/* C */", "#include <stdio.h>", "int main()", "{", "    int n;", "    scanf(\"%d\", &n);", "    if (n % 2 == 0)", "        printf(\"Even\\n\");", "    else", "        printf(\"Odd\\n\");", "    return 0;", "}", "", "# Python", "n = int(input())", "if n % 2 == 0:", "    print(\"Even\")", "else:", "    print(\"Odd\")")},
        pts: [
          b("সি-তে চলকের ধরন আগে বলতে হয় (`int n;`), পাইথনে লাগে না।", "In C you declare the variable's type first (`int n;`); Python doesn't need it."),
          b("সি-তে প্রতিটা নির্দেশের শেষে সেমিকোলন `;`, পাইথনে নেই।", "C ends each statement with a semicolon `;`; Python doesn't."),
          b("সি-তে ইনপুট `scanf()`, আউটপুট `printf()`; পাইথনে `input()` আর `print()`।", "C uses `scanf()` for input and `printf()` for output; Python uses `input()` and `print()`."),
          b("পাইথনে `if`-এর শেষে কোলন `:` আর ভেতরের লাইন চার ঘর ডানে; এই ইনডেন্টই ব্লক বোঝায়।", "In Python, `if` ends with a colon `:` and the lines inside move four spaces right; that indentation marks the block.")
        ],
        box: {t: b("সি-তে ১১ লাইন, পাইথনে একই কাজ ৫ লাইনে। তাই অনেকে পাইথন দিয়ে শুরু করে। পরের স্ক্রিনে এমন একটা প্রোগ্রাম তুমি নিজে লিখে চালাবে।", "Eleven lines in C, the same job in five lines of Python. That's why many people start with Python. On the next screens you'll write and run a program like this yourself.")}},

      {id: "langSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন লাইন কোন ভাষার?", "Which language is each line from?"),
        buckets: [b("সি", "C"), b("পাইথন", "Python")],
        items: [
          {t: "#include <stdio.h>", b: 0},
          {t: "printf(\"Hello\\n\");", b: 0},
          {t: "int marks;", b: 0},
          {t: "scanf(\"%d\", &n);", b: 0},
          {t: "print(\"Hello\")", b: 1},
          {t: "n = int(input())", b: 1},
          {t: "if n > 5:", b: 1},
          {t: "else:", b: 1}
        ]},

      {id: "passFail", type: "code", tag: b("হাতে-কলমে", "Hands on"),
        h: b("পাইথনে পাস না ফেল", "Pass or fail in Python"),
        task: b("একটা নম্বর ইনপুট নাও। নম্বর ৩৩ বা তার বেশি হলে `Pass`, নইলে `Fail` দেখাও। তারপর **চালাও** আর **যাচাই করো** চাপো।", "Take a mark as input. Show `Pass` if it's 33 or more, otherwise `Fail`. Then press **Run** and **Check**."),
        starter: code('marks = int(input("Marks: "))', "if marks >= 33:", '    print("Pass")', ""),
        inputs: ["45"],
        tests: [{in: ["45"], want: ["Pass"], not: ["Fail"]}, {in: ["20"], want: ["Fail"], not: ["Pass"]}, {in: ["33"], want: ["Pass"], not: ["Fail"]}], must: ["if", "else"],
        hint: b("ফেলের পথটা বাকি আছে। `else:` লিখে তার নিচে চার ঘর ডানে `print(\"Fail\")` দাও।", "The fail path is missing. Write `else:` and, four spaces in below it, `print(\"Fail\")`."),
        solution: code('marks = int(input("Marks: "))', "if marks >= 33:", '    print("Pass")', "else:", '    print("Fail")'),
        box: {t: b("ঠিক ৩৩ দিয়েও পরীক্ষা করো। `>=` না লিখে `>` লিখলে ৩৩ পাওয়া শিক্ষার্থী ফেল দেখাত। ঠিক সীমার মান দিয়ে পরীক্ষা করা ভালো প্রোগ্রামারের অভ্যাস।", "Test with exactly 33 too. With `>` instead of `>=`, a student with 33 would show as failing. Testing right at the limit is a good programmer's habit.")},
        tnote: b("পাইথন প্রথমবার চালু হতে ধীর ইন্টারনেটে কিছুটা সময় নিতে পারে। ক্লাসের আগে একবার এই স্ক্রিনটা খুলে রাখুন।", "Python can take a while to start the first time on slow internet. Open this screen once before class.")},

      {id: "bigger", type: "code", tag: b("হাতে-কলমে", "Hands on"),
        h: b("দুজনের মধ্যে বেশি রান", "The higher of two scores"),
        task: b("রনি আর তুষারের রান ইনপুট নাও। যার রান বেশি, `Top:` লিখে তার রান দেখাও। সমান হলেও একটা রান দেখাবে।", "Take Rony's and Tushar's scores. Show `Top:` followed by the higher score. If they're equal, show either one."),
        starter: code('a = int(input("Rony: "))', 'b = int(input("Tushar: "))', ""),
        inputs: ["34", "51"],
        tests: [{in: ["34", "51"], want: ["Top", "51"]}, {in: ["60", "12"], want: ["Top", "60"]}, {in: ["25", "25"], want: ["Top", "25"]}], must: ["if"],
        hint: b("`if a >= b:` হলে a দেখাও, `else:` হলে b।", "If `a >= b:` show a, `else:` show b."),
        solution: code('a = int(input("Rony: "))', 'b = int(input("Tushar: "))', "if a >= b:", '    print("Top:", a)', "else:", '    print("Top:", b)')},

      {id: "progRace", type: "game", game: "race", secs: 12, tag: b("খেলা", "Game"),
        h: b("প্রোগ্রামিংয়ের রেস: ঠিক না ভুল?", "Programming race: true or false?"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে।", "Read each statement and say quickly whether it's true or false. You have three hearts."),
        qs: [
          {t: b("ফ্লোচার্টে সিদ্ধান্তের জন্য রম্বস ব্যবহার হয়।", "A diamond is used for decisions in a flowchart."), a: true},
          {t: b("সিউডোকোড সরাসরি কম্পিউটারে চলে।", "Pseudocode runs directly on a computer."), a: false, why: b("এটা মানুষের জন্য খসড়া।", "It's a draft for people.")},
          {t: b("পাইথনে প্রতিটা লাইনের শেষে সেমিকোলন লাগে।", "Python needs a semicolon at the end of every line."), a: false, why: b("সেমিকোলন লাগে সি-তে।", "That's C.")},
          {t: b("৭ % ২-এর মান ১।", "7 % 2 is 1."), a: true},
          {t: b("প্রোগ্রাম লেখার আগে সমস্যা বোঝা দরকার।", "You should understand the problem before writing the program."), a: true},
          {t: b("ফ্লোচার্টে শুরু আর শেষ লেখা হয় সামান্তরিকে।", "Start and end go in a parallelogram."), a: false, why: b("শুরু-শেষ ডিম্বাকারে।", "Start and end go in an oval.")},
          {t: b("সি-তে আউটপুট দেখাতে printf() ব্যবহার হয়।", "C uses printf() to show output."), a: true},
          {t: b("প্রোগ্রাম একবার চললেই সেটা নিশ্চিত ঠিক।", "If a program runs once, it's definitely correct."), a: false, why: b("নানা ইনপুট দিয়ে পরীক্ষা করতে হয়।", "You must test it with different inputs.")}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("ফ্লোচার্টে ইনপুট বা আউটপুট বোঝাতে কোন আকার ব্যবহার হয়?", "Which shape shows input or output in a flowchart?"),
            o: [b("ডিম্বাকার", "Oval"), b("সামান্তরিক", "Parallelogram"), b("রম্বস", "Diamond"), b("বৃত্ত", "Circle")], a: 1,
            why: b("সামান্তরিক মানে তথ্য নেওয়া বা দেখানো।", "A parallelogram means taking in or showing data.")},
          {q: b("সমস্যা সমাধানের প্রথম ধাপ কোনটি?", "What's the first step in solving a problem?"),
            o: [b("প্রোগ্রাম লেখা", "Write the program"), b("পরীক্ষা করা", "Test it"), b("সমস্যা বোঝা", "Understand the problem"), b("ফ্লোচার্ট আঁকা", "Draw a flowchart")], a: 2,
            why: b("ইনপুট-আউটপুট না বুঝলে বাকি ধাপ ভুল হয়।", "Without knowing the input and output, the rest goes wrong.")},
          {q: b("সি ভাষায় প্রতিটি নির্দেশের শেষে কী বসে?", "What goes at the end of each statement in C?"),
            o: [b("কোলন (:)", "Colon (:)"), b("কমা (,)", "Comma (,)"), b("সেমিকোলন (;)", "Semicolon (;)"), b("কিছুই না", "Nothing")], a: 2,
            why: b("সি-তে নির্দেশ শেষ হয় ; দিয়ে।", "C statements end with ;.")},
          {q: b("পাইথনে ব্যবহারকারীর কাছ থেকে তথ্য নিতে কোনটি ব্যবহার হয়?", "What does Python use to take information from the user?"),
            o: [b("print()", "print()"), b("input()", "input()"), b("scanf()", "scanf()"), b("printf()", "printf()")], a: 1,
            why: b("input() লেখা নেয়, print() দেখায়।", "input() takes text; print() shows it.")},
          {q: b("ভুল খুঁজে প্রোগ্রাম ঠিক করাকে কী বলে?", "What is finding and fixing mistakes in a program called?"),
            o: [b("ডিবাগিং", "Debugging"), b("টাইপিং", "Typing"), b("কম্পাইলিং", "Compiling"), b("ডাউনলোড", "Downloading")], a: 0,
            why: b("প্রোগ্রামের ভুলকে বাগ বলে।", "A mistake in a program is a bug.")}
        ]},

      {id: "cq", type: "cq", h: b("বিদ্যুৎ বিলের হিসাব", "Working out the electricity bill"),
        stem: [b("নাদিয়ার বাবা প্রতি মাসে বিদ্যুৎ বিল হাতে হিসাব করেন। ধরো, ১০০ ইউনিট পর্যন্ত প্রতি ইউনিট ৫ টাকা, আর ১০০-র বেশি হলে পুরো বিলেই প্রতি ইউনিট ৭ টাকা। নাদিয়া ঠিক করল, একটা প্রোগ্রাম লিখবে যেটা ইউনিট ইনপুট নিয়ে বিলের টাকা দেখাবে। সে আগে খাতায় ফ্লোচার্ট আর সিউডোকোড লিখল, তারপর পাইথনে প্রোগ্রাম।",
          "Nadia's father works out the electricity bill by hand every month. Suppose each unit costs 5 taka up to 100 units, and if it's over 100, the whole bill is 7 taka a unit. Nadia decides to write a program that takes the units and shows the bill. She first writes a flowchart and pseudocode in her notebook, then the Python program.")],
        parts: [
          {lv: "k", m: 1, q: b("ফ্লোচার্ট কী?", "What is a flowchart?"),
            ans: b("নির্দিষ্ট আকারের চিহ্ন আর তীর দিয়ে আঁকা অ্যালগরিদমের ছবিকে ফ্লোচার্ট বলে।", "A flowchart is an algorithm drawn as a picture with standard shapes and arrows.")},
          {lv: "u", m: 2, q: b("প্রোগ্রাম লেখার আগে নাদিয়ার ফ্লোচার্ট আর সিউডোকোড লেখার কারণ ব্যাখ্যা করো।", "Explain why Nadia wrote a flowchart and pseudocode before the program."),
            ans: b("ফ্লোচার্ট আর সিউডোকোডে ধাপগুলো আগে পরিষ্কার হয়, কোথায় সিদ্ধান্ত লাগবে তা দেখা যায়, আর ভুল প্রোগ্রাম লেখার আগেই ধরা পড়ে। পরে যেকোনো ভাষায় সহজে প্রোগ্রাম লেখা যায়।",
              "They make the steps clear first, show where a decision is needed, and catch mistakes before any code is written. The program can then be written easily in any language."),
            pts: [b("ধাপ পরিষ্কার হয়", "The steps become clear"), b("ভুল আগে ধরা পড়ে", "Mistakes are caught early")]},
          {lv: "a", m: 3, q: b("নাদিয়ার সমস্যার একটা সিউডোকোড লেখো।", "Write pseudocode for Nadia's problem."),
            ans: b("শুরু → ইনপুট নাও: ইউনিট → যদি ইউনিট ≤ ১০০ হয়, তাহলে বিল = ইউনিট × ৫ → নইলে বিল = ইউনিট × ৭ → দেখাও বিল → শেষ",
              "Start → take input: units → if units ≤ 100, then bill = units × 5 → else bill = units × 7 → show bill → End"),
            pts: [b("ইনপুট ও আউটপুট", "Input and output"), b("যদি-নইলে দিয়ে সিদ্ধান্ত", "A decision with if-else"), b("দুই পথের সঠিক হিসাব", "The right sum on each path")]},
          {lv: "h", m: 4, q: b("নাদিয়ার প্রোগ্রাম ঠিক আছে কি না যাচাই করতে কোন কোন ইউনিট দিয়ে পরীক্ষা করা উচিত? কারণসহ বিশ্লেষণ করো।", "Which unit values should Nadia test with to check her program? Analyse with reasons."),
            ans: [b("অন্তত তিন রকম মান দিয়ে পরীক্ষা করা উচিত: সীমার নিচে (যেমন ৫০ → ২৫০ টাকা), ঠিক সীমায় (১০০ → ৫০০ টাকা), আর সীমার ওপরে (১২০ → ৮৪০ টাকা)। প্রতিটার উত্তর আগে খাতায় হিসাব করে প্রোগ্রামের সাথে মেলাতে হবে।",
                "She should test at least three kinds of value: below the limit (e.g. 50 → 250 taka), exactly at the limit (100 → 500 taka) and above it (120 → 840 taka). She should work out each answer in her notebook first and compare it with the program."),
              b("ঠিক ১০০ দিয়ে পরীক্ষা সবচেয়ে জরুরি, কারণ সেখানে ≤ আর <-এর পার্থক্য ধরা পড়ে। ভুল করে < লিখলে ১০০ ইউনিটে ৭০০ টাকা দেখাবে। এভাবে সীমার মান দিয়ে পরীক্ষা করে ভুল ধরাকেই ডিবাগিংয়ের ভালো অভ্যাস বলা যায়।",
                "Testing exactly 100 matters most, because that's where ≤ and < differ. If she wrote < by mistake, 100 units would show 700 taka. Testing at the limits like this is a good debugging habit.")],
            pts: [b("সীমার নিচে, সীমায়, ওপরে", "Below, at and above the limit"), b("আগে হাতে হিসাব করে মেলানো", "Work it out by hand to compare"), b("≤ আর <-এর পার্থক্য", "The difference between ≤ and <"), b("ডিবাগিংয়ের অভ্যাস", "The debugging habit")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
