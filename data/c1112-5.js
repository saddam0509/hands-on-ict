/* Class 11-12 (HSC), Chapter 5: Programming language (C).
   Original teaching text and examples written for this site, following the chapter's learning outcomes. Not copied from the NCTB book.
   C code and program output stay in English; explanations are in Bangla or English. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  function code() { return Array.prototype.slice.call(arguments).join("\n"); }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["1112-5"] = {
    cls: "1112", n: 5, mins: 160,
    title: b("প্রোগ্রামিং ভাষা", "Programming language"),
    blurb: b("ভাষার স্তর আর অনুবাদক থেকে শুরু করে C-তে ডেটা টাইপ, অপারেটর, শর্ত, লুপ, অ্যারে আর ফাংশন। প্রতিটি কোড ধাপে ধাপে চালিয়ে দেখা যায়।", "From language levels and translators to C data types, operators, conditions, loops, arrays and functions. Every program can be stepped through line by line."),
    outcomes: [
      b("প্রোগ্রামিং ভাষার স্তর ও প্রজন্ম ব্যাখ্যা করতে পারবে", "Explain the levels and generations of programming languages"),
      b("কম্পাইলার, ইন্টারপ্রেটার ও অ্যাসেম্বলারের পার্থক্য বলতে পারবে", "Tell compilers, interpreters and assemblers apart"),
      b("অ্যালগরিদম, ফ্লোচার্ট ও সিউডোকোড ব্যবহার করে প্রোগ্রাম পরিকল্পনা করতে পারবে", "Plan a program with an algorithm, flowchart and pseudocode"),
      b("C প্রোগ্রামের গঠন, ডেটা টাইপ, চলক ও অপারেটর ব্যবহার করতে পারবে", "Use C program structure, data types, variables and operators"),
      b("if, else if, switch দিয়ে সিদ্ধান্ত আর for, while, do-while দিয়ে পুনরাবৃত্তি লিখতে পারবে", "Write decisions with if, else if and switch, and repetition with for, while and do-while"),
      b("অ্যারে ও ফাংশন ব্যবহার করে প্রোগ্রাম লিখতে পারবে", "Write programs that use arrays and functions")
    ],
    summary: [
      b("কম্পিউটার বোঝে শুধু মেশিন ভাষা (০ আর ১)। উচ্চস্তরের ভাষায় লেখা প্রোগ্রামকে অনুবাদক দিয়ে মেশিন ভাষায় আনতে হয়।", "A computer only understands machine language (0s and 1s). A program in a high-level language must be translated into it."),
      b("কম্পাইলার পুরো প্রোগ্রাম একবারে অনুবাদ করে; ইন্টারপ্রেটার এক লাইন করে অনুবাদ করে চালায়। C কম্পাইলার ব্যবহার করে।", "A compiler translates the whole program at once; an interpreter translates and runs one line at a time. C uses a compiler."),
      b("প্রতিটি C প্রোগ্রাম main() থেকে শুরু হয়, প্রতিটি স্টেটমেন্ট শেষ হয় সেমিকোলনে (;)।", "Every C program starts at main(), and every statement ends with a semicolon (;)."),
      b("int আর int ভাগ করলে ফলও int: 7 / 2 হয় 3। ভাগশেষ পেতে % ব্যবহার করো।", "int divided by int gives an int: 7 / 2 is 3. Use % for the remainder."),
      b("scanf-এ চলকের আগে & দিতে হয়: scanf(\"%d\", &n);", "scanf needs & before the variable: scanf(\"%d\", &n);"),
      b("do-while অন্তত একবার চলে, কারণ শর্ত পরীক্ষা হয় শেষে।", "do-while always runs at least once, because the condition is checked at the end."),
      b("অ্যারের সূচক শুরু হয় ০ থেকে: int a[5] মানে a[0] থেকে a[4]।", "Array indexes start at 0: int a[5] means a[0] to a[4].")
    ],
    teacher: {
      flow: [
        {m: 15, t: b("প্রথম প্রশ্ন, ভাষার স্তর আর অনুবাদক বাছাই খেলা।", "The first question, language levels and the translator sorting game.")},
        {m: 15, t: b("অ্যালগরিদম, ফ্লোচার্ট, সিউডোকোড; প্রোগ্রাম চালানোর ধাপ সাজানো।", "Algorithms, flowcharts, pseudocode; ordering the steps to run a program.")},
        {m: 30, t: b("C প্রোগ্রামের গঠন, ডেটা টাইপ, printf-scanf। & বাদ পড়ার ভুলটা আলোচনা করুন।", "C program structure, data types, printf and scanf. Discuss the missing & bug.")},
        {m: 25, t: b("অপারেটর আর 7/2 প্রশ্ন; if-else ট্রেস প্রজেক্টরে।", "Operators and the 7/2 question; the if-else trace on the projector.")},
        {m: 35, t: b("লুপ: for আর while ট্রেস। প্রতি ধাপের আগে ক্লাসকে অনুমান করতে বলুন।", "Loops: the for and while traces. Ask the class to predict before each step.")},
        {m: 20, t: b("অ্যারে আর ফাংশন ট্রেস।", "The array and function traces.")},
        {m: 20, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("একটা ভাষা দ্রুত চলে, অন্যটা লিখতে সহজ। কোন কাজে কোনটা বাছবে?", "One language runs faster, another is easier to write. Which would you pick for which job?"),
        b("for আর while দিয়ে একই কাজ করা যায়। তাহলে দুটোই কেন আছে?", "for and while can do the same jobs. So why do both exist?"),
        b("একই কোড বারবার লেখার বদলে ফাংশন লিখলে কী লাভ?", "What do you gain by writing a function instead of repeating the same code?")
      ],
      homework: b("একটা C প্রোগ্রাম লেখো যা ১০ জন শিক্ষার্থীর নম্বর অ্যারেতে নিয়ে গড়, সর্বোচ্চ নম্বর আর কতজন ৩৩-এর কম পেয়েছে তা দেখায়। প্রথমে সিউডোকোড লেখো।", "Write a C program that reads 10 students' marks into an array and shows the average, the highest mark and how many scored below 33. Write the pseudocode first.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("কম্পিউটার কি C বোঝে?", "Does the computer understand C?"),
        p: b("নাফিস প্রথম C প্রোগ্রাম লিখে \"Run\" চাপল। চলার বদলে এল এই বার্তা।", "Nafis wrote his first C program and pressed \"Run\". Instead of running, he got this message."),
        mock: {type: "code", file: "terminal", src: code("hello.c: In function 'main':", "hello.c:4:30: error: expected ';' before 'return'", "    4 |     printf(\"Hello, Dhaka\")", "      |                              ^", "      |                              ;")},
        q: b("প্রোগ্রাম চলার আগেই ভুলটা কে ধরল?", "Who caught the mistake before the program even ran?"),
        opts: [
          {t: b("প্রসেসর নিজেই", "The processor itself"), s: 0,
            res: b("প্রসেসর C পড়তেই পারে না, সে বোঝে শুধু মেশিন কোড। ভুল ধরেছে অন্য কেউ।", "The processor can't read C at all; it only understands machine code. Someone else caught it.")},
          {t: b("অপারেটিং সিস্টেম", "The operating system"), s: 1,
            res: b("অপারেটিং সিস্টেম প্রোগ্রাম চালায়, কিন্তু C-এর ব্যাকরণ যাচাই করে না।", "The operating system runs programs, but it doesn't check C grammar.")},
          {t: b("কম্পাইলার, যে C কোডকে মেশিন কোডে অনুবাদ করে", "The compiler, which translates C into machine code"), s: 2,
            res: b("ঠিক। অনুবাদের আগে কম্পাইলার পুরো কোডের ব্যাকরণ যাচাই করে। লাইন ৪-এর শেষে সেমিকোলন নেই, তাই সে অনুবাদ থামিয়ে দিয়েছে।", "Right. Before translating, the compiler checks the grammar of the whole program. Line 4 has no semicolon at the end, so it stopped.")}
        ]},

      {id: "levels", type: "lesson", tag: b("ভাষার স্তর", "Language levels"),
        h: b("যন্ত্রের ভাষা থেকে মানুষের ভাষা", "From machine language to human language"),
        p: b("যত ওপরের স্তর, তত মানুষের ভাষার কাছাকাছি আর লিখতে সহজ; যত নিচের স্তর, তত যন্ত্রের কাছাকাছি আর দ্রুত।", "The higher the level, the closer to human language and the easier to write; the lower the level, the closer to the machine and the faster."),
        mock: {type: "table", cols: [b("প্রজন্ম", "Generation"), b("ভাষা", "Language"), b("দেখতে কেমন", "Looks like")], rows: [
          [b("১ম", "1st"), b("মেশিন ভাষা", "Machine language"), "10110000 01100001"],
          [b("২য়", "2nd"), b("অ্যাসেম্বলি ভাষা", "Assembly language"), "MOV AL, 61h"],
          [b("৩য়", "3rd"), b("উচ্চস্তরের ভাষা: C, Java, Python", "High-level: C, Java, Python"), "a = 97;"],
          [b("৪র্থ", "4th"), b("অতি উচ্চস্তরের ভাষা: SQL", "Very high-level: SQL"), "SELECT name FROM student;"],
          [b("৫ম", "5th"), b("স্বাভাবিক ভাষা, কৃত্রিম বুদ্ধিমত্তা: Prolog", "Natural language, AI: Prolog"), "parent(rahim, karim)."]
        ]},
        box: {t: b("C-কে অনেকে মধ্যম স্তরের ভাষাও বলেন: লেখা উচ্চস্তরের মতো, কিন্তু মেমোরি আর হার্ডওয়্যারের খুব কাছে কাজ করা যায়। তাই অপারেটিং সিস্টেম আর যন্ত্রের সফটওয়্যার এখনো C-তে লেখা হয়।", "Some call C a middle-level language: it reads like a high-level one, but it can work very close to memory and hardware. That's why operating systems and device software are still written in C.")}},

      {id: "translators", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন অনুবাদক?", "Which translator?"),
        buckets: [b("কম্পাইলার", "Compiler"), b("ইন্টারপ্রেটার", "Interpreter"), b("অ্যাসেম্বলার", "Assembler")],
        items: [
          {t: b("পুরো প্রোগ্রাম একবারে অনুবাদ করে আলাদা চালানোর ফাইল (.exe) তৈরি করে", "Translates the whole program at once and makes a separate runnable file (.exe)"), b: 0},
          {t: b("সব ভুলের তালিকা একসাথে দেখায়", "Lists all the errors together"), b: 0},
          {t: b("এক লাইন অনুবাদ করে চালায়, তারপর পরের লাইন", "Translates and runs one line, then the next"), b: 1},
          {t: b("ভুল পেলেই সেই লাইনে থেমে যায়", "Stops at the line where it finds an error"), b: 1},
          {t: b("MOV, ADD-এর মতো সংক্ষিপ্ত নির্দেশকে মেশিন কোডে রূপ দেয়", "Turns short instructions like MOV and ADD into machine code"), b: 2},
          {t: b("শুধু অ্যাসেম্বলি ভাষার জন্য কাজ করে", "Works only for assembly language"), b: 2}
        ]},

      {id: "design", type: "lesson", tag: b("পরিকল্পনা", "Planning"),
        h: b("কোড লেখার আগে পরিকল্পনা", "Planning before coding"),
        terms: [
          [b("অ্যালগরিদম", "Algorithm"), b("সমাধানের ধাপগুলো সাধারণ ভাষায়, ক্রম অনুযায়ী", "The steps of the solution in plain language, in order")],
          [b("ফ্লোচার্ট", "Flowchart"), b("নির্দিষ্ট চিহ্ন আর তীর দিয়ে আঁকা অ্যালগরিদম: ডিম্বাকৃতি শুরু-শেষ, সামান্তরিক ইনপুট-আউটপুট, আয়ত প্রক্রিয়া, রম্বস সিদ্ধান্ত", "The algorithm drawn with symbols and arrows: oval for start and end, parallelogram for input and output, rectangle for a process, diamond for a decision")],
          [b("সিউডোকোড", "Pseudocode"), b("কোডের মতো করে লেখা, কিন্তু কোনো নির্দিষ্ট ভাষার নিয়ম ছাড়া", "Written like code, but without any particular language's rules")]
        ],
        mock: {type: "code", file: "pseudocode", src: code("BEGIN", "  READ marks", "  IF marks >= 33 THEN", "      PRINT \"Pass\"", "  ELSE", "      PRINT \"Fail\"", "  END IF", "END")},
        p2: b("সিউডোকোড ভাষা-নিরপেক্ষ। একই সিউডোকোড থেকে C, Java বা Python যেকোনোটায় প্রোগ্রাম লেখা যায়।", "Pseudocode doesn't belong to any language. You can write the program in C, Java or Python from the same pseudocode.")},

      {id: "runOrder", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("একটা C প্রোগ্রাম চলার পথ", "How a C program gets to run"),
        steps: [
          b("সমস্যা বিশ্লেষণ আর অ্যালগরিদম লেখা", "Analyse the problem and write the algorithm"),
          b("এডিটরে কোড লিখে hello.c নামে সংরক্ষণ (সোর্স কোড)", "Write the code in an editor and save it as hello.c (source code)"),
          b("কম্পাইল করা: ভুল থাকলে ঠিক করে আবার কম্পাইল", "Compile it; if there are errors, fix them and compile again"),
          b("লিংক করা: লাইব্রেরির কোড জুড়ে চালানোর ফাইল তৈরি", "Link it: add library code and make the runnable file"),
          b("প্রোগ্রাম চালানো আর জানা উত্তর দিয়ে মিলিয়ে দেখা", "Run the program and check it against answers you know")],
        after: b("কম্পাইল সফল হলেও প্রোগ্রাম ভুল উত্তর দিতে পারে। ব্যাকরণের ভুলকে সিনট্যাক্স এরর, আর যুক্তির ভুলকে লজিক্যাল এরর বলে। লজিক্যাল এরর কম্পাইলার ধরতে পারে না।", "A program can compile and still give wrong answers. Grammar mistakes are syntax errors; reasoning mistakes are logical errors. The compiler can't catch logical errors.")},

      {id: "structure", type: "lesson", tag: b("C-এর গঠন", "C structure"),
        h: b("প্রথম C প্রোগ্রাম", "The first C program"),
        mock: {type: "code", file: "hello.c", src: code("#include <stdio.h>      // library for printf and scanf", "", "int main()              // the program starts here", "{", "    printf(\"Hello, Dhaka\\n\");", "    return 0;           // tells the OS it ended well", "}")},
        terms: [
          [b("#include <stdio.h>", "#include <stdio.h>"), b("হেডার ফাইল। ইনপুট-আউটপুটের ফাংশনগুলো এখানে থাকে", "A header file. The input and output functions live here")],
          [b("main()", "main()"), b("প্রতিটি C প্রোগ্রামের শুরুর বিন্দু। একটাই থাকতে হয়", "The starting point of every C program. There must be exactly one")],
          [b("{ }", "{ }"), b("ফাংশনের দেহ বা একটা ব্লকের শুরু ও শেষ", "The start and end of a function body or a block")],
          [b("\\n", "\\n"), b("নতুন লাইন", "A new line")],
          [b(";", ";"), b("প্রতিটি স্টেটমেন্টের শেষ চিহ্ন", "Marks the end of every statement")],
          [b("// মন্তব্য", "// comment"), b("কম্পাইলার এটা উপেক্ষা করে; মানুষের বোঝার জন্য লেখা", "The compiler ignores it; it's written for people")]
        ]},

      {id: "types", type: "lesson", tag: b("ডেটা টাইপ", "Data types"),
        h: b("চলক, ডেটা টাইপ আর ফরম্যাট", "Variables, data types and formats"),
        p: b("C-তে কোনো চলক ব্যবহারের আগে তার ধরন ঘোষণা করতে হয়। ধরন বলে দেয় মেমোরিতে কতটুকু জায়গা লাগবে আর কী ধরনের মান রাখা যাবে।", "In C you must declare a variable's type before using it. The type says how much memory it needs and what kind of value it can hold."),
        mock: {type: "table", cols: [b("টাইপ", "Type"), b("কী রাখে", "Holds"), b("সাধারণত আকার", "Usual size"), b("ফরম্যাট", "Format")], rows: [
          ["int", b("পূর্ণসংখ্যা: 25, -7", "Whole numbers: 25, -7"), b("৪ বাইট", "4 bytes"), "%d"],
          ["float", b("দশমিক সংখ্যা: 3.14", "Decimals: 3.14"), b("৪ বাইট", "4 bytes"), "%f"],
          ["double", b("বেশি নির্ভুল দশমিক", "More precise decimals"), b("৮ বাইট", "8 bytes"), "%lf"],
          ["char", b("একটি অক্ষর: 'A'", "One character: 'A'"), b("১ বাইট", "1 byte"), "%c"]
        ]},
        p2: b("চলকের নাম (আইডেন্টিফায়ার) অক্ষর বা _ দিয়ে শুরু হবে, মাঝে ফাঁকা থাকবে না, আর int, if, while-এর মতো কিওয়ার্ড হবে না। C বড়-ছোট হাতের অক্ষর আলাদা ধরে: Age আর age দুটো আলাদা চলক।", "A variable name (identifier) starts with a letter or _, has no spaces, and can't be a keyword like int, if or while. C is case-sensitive: Age and age are different variables.")},

      {id: "scanf", type: "choice", tag: b("ভুল ধরো", "Find the bug"),
        h: b("প্রোগ্রাম বন্ধ হয়ে গেল", "The program crashed"),
        p: b("তাসনিম বয়স ইনপুট নিতে লিখল এই কোড। কম্পাইল হলো, কিন্তু সংখ্যা দিতেই প্রোগ্রাম হঠাৎ বন্ধ।", "Tasnim wrote this to read an age. It compiled, but as soon as she typed a number the program crashed."),
        mock: {type: "code", file: "age.c", src: code("int age;", "printf(\"Your age: \");", "scanf(\"%d\", age);", "printf(\"Next year: %d\\n\", age + 1);")},
        q: b("ভুলটা কোথায়?", "Where's the bug?"),
        opts: [
          {t: b("%d-এর বদলে %f হবে", "It should be %f instead of %d"), s: 0,
            res: b("বয়স পূর্ণসংখ্যা, তাই int আর %d ঠিকই আছে।", "Age is a whole number, so int and %d are right.")},
          {t: b("printf-এ age + 1 লেখা যায় না", "You can't write age + 1 inside printf"), s: 0,
            res: b("লেখা যায়। printf যেকোনো রাশির মান দেখাতে পারে।", "You can. printf can show the value of any expression.")},
          {t: b("scanf-এ age-এর আগে & নেই; scanf-কে চলকের ঠিকানা দিতে হয়", "scanf has no & before age; scanf needs the variable's address"), s: 2,
            res: b("ঠিক। & মানে \"এই চলকের ঠিকানা\"। scanf(\"%d\", &age); লিখলে scanf জানে মানটা মেমোরির কোথায় রাখতে হবে।", "Right. & means \"the address of this variable\". With scanf(\"%d\", &age); scanf knows where in memory to put the value.")}
        ]},

      {id: "ops", type: "lesson", tag: b("অপারেটর", "Operators"),
        h: b("হিসাব আর তুলনার চিহ্ন", "Signs for calculating and comparing"),
        mock: {type: "table", cols: [b("ধরন", "Kind"), b("অপারেটর", "Operators"), b("উদাহরণ (a = 7, b = 2)", "Example (a = 7, b = 2)")], rows: [
          [b("গাণিতিক", "Arithmetic"), "+  -  *  /  %", "a / b → 3,   a % b → 1"],
          [b("সম্পর্কসূচক", "Relational"), "<  >  <=  >=  ==  !=", "a == b → 0,   a > b → 1"],
          [b("যৌক্তিক", "Logical"), "&&  ||  !", "(a > 5 && b > 5) → 0"],
          [b("অ্যাসাইনমেন্ট", "Assignment"), "=  +=  -=  *=", "a += 3 → a = 10"],
          [b("ইনক্রিমেন্ট/ডিক্রিমেন্ট", "Increment/decrement"), "++  --", "a++ → a = 8"]
        ]},
        box: {t: [b("C-তে সত্য মানে ১, মিথ্যা মানে ০।", "In C, true is 1 and false is 0."), b("= মান রাখে, == তুলনা করে। if (a = 5) লিখলে তুলনা হয় না, a-তে ৫ বসে যায়, আর শর্ত সবসময় সত্য হয়।", "= stores a value, == compares. Writing if (a = 5) doesn't compare: it puts 5 in a, and the condition is always true.")]}},

      {id: "intdiv", type: "choice", tag: b("অনুমান করো", "Predict"),
        h: b("৭ ভাগ ২ কত?", "What's 7 divided by 2?"),
        mock: {type: "code", file: "div.c", src: code("int a = 7, b = 2;", "printf(\"%d\\n\", a / b);")},
        q: b("প্রোগ্রামটি কী দেখাবে?", "What will the program print?"),
        opts: [
          {t: "3.5", s: 0, res: b("গণিতে ঠিক, কিন্তু a আর b দুটোই int। int ভাগ int-এর ফলও int, তাই দশমিক অংশ বাদ যায়।", "Right in maths, but a and b are both int. int divided by int gives an int, so the decimal part is dropped.")},
          {t: "4", s: 0, res: b("C এখানে পূর্ণসংখ্যায় রাউন্ড করে না, দশমিক অংশ কেটে ফেলে।", "C doesn't round here; it cuts off the decimal part.")},
          {t: "3", s: 2, res: b("ঠিক। দশমিক অংশ কেটে 3 থাকে। 3.5 পেতে লিখতে হবে (float)a / b, আর ফরম্যাট %f।", "Right. The decimal part is cut, leaving 3. To get 3.5, write (float)a / b and use %f.")}
        ]},

      {id: "traceIf", type: "trace", tag: b("ধাপে ধাপে", "Step by step"),
        h: b("সিদ্ধান্ত: if, else if, else", "Decisions: if, else if, else"),
        p: b("▶ চেপে এক লাইন করে চালাও। marks = 72 হলে কোন পথে যায় দেখো।", "Press ▶ to run one line at a time. Watch which path marks = 72 takes."),
        file: "grade.c", src: code("int marks = 72;", "if (marks >= 80)", "    printf(\"A+\\n\");", "else if (marks >= 70)", "    printf(\"A\\n\");", "else if (marks >= 60)", "    printf(\"A-\\n\");", "else", "    printf(\"Below A-\\n\");", "printf(\"Done\\n\");"),
        vars: ["marks"],
        steps: [
          {line: 1, vars: {marks: 72}, note: b("marks-এ 72 রাখা হলো", "marks gets 72")},
          {line: 2, vars: {marks: 72}, note: b("72 >= 80? না, মিথ্যা। লাইন ৩ বাদ", "72 >= 80? No, false. Skip line 3")},
          {line: 4, vars: {marks: 72}, note: b("72 >= 70? হ্যাঁ, সত্য", "72 >= 70? Yes, true")},
          {line: 5, vars: {marks: 72}, out: "A"},
          {line: 10, vars: {marks: 72}, note: b("একটা শর্ত মিলে যাওয়ায় বাকি else if আর else বাদ পড়ল", "One condition matched, so the remaining else if and else are skipped"), out: "Done"}
        ],
        after: b("লক্ষ করো, 72 >= 60-ও সত্য, তবু \"A-\" ছাপা হয়নি। else if শৃঙ্খলে প্রথম যে শর্ত সত্য, শুধু সেটাই চলে। তাই বড় সীমা আগে লিখতে হয়।", "Notice that 72 >= 60 is also true, yet \"A-\" wasn't printed. In an else if chain only the first true condition runs. That's why the highest limit goes first."),
        tnote: b("marks = 55 আর 85 হলে কোন লাইনগুলো চলবে, ক্লাসকে বলতে বলুন।", "Ask the class which lines would run for marks = 55 and for 85.")},

      {id: "loops", type: "lesson", tag: b("লুপ", "Loops"),
        h: b("এক কাজ বারবার: তিন রকম লুপ", "Doing a job again and again: three loops"),
        mock: {type: "code", file: "loops.c", src: code("// for: when you know how many times", "for (i = 1; i <= 5; i++)", "    printf(\"%d \", i);           // 1 2 3 4 5", "", "// while: check first, then run", "i = 1;", "while (i <= 5) {", "    printf(\"%d \", i);", "    i++;", "}", "", "// do-while: run first, then check", "i = 10;", "do {", "    printf(\"%d \", i);           // prints 10 once", "    i++;", "} while (i <= 5);")},
        p2: b("for-এর ভেতরে তিনটি অংশ: শুরুর মান; শর্ত; প্রতি ঘোরার পর পরিবর্তন। while-এ শর্ত কখনো মিথ্যা না হলে লুপ চলতেই থাকে, একে অসীম লুপ বলে।", "A for has three parts: the starting value; the condition; the change after each round. If a while condition never becomes false, the loop never stops; that's an infinite loop."),
        box: {t: b("switch দিয়ে একটা চলকের নির্দিষ্ট মান অনুযায়ী আলাদা কাজ করা যায়: case 1: … break;। break না দিলে পরের case-ও চলে যায়।", "switch runs different code for particular values of one variable: case 1: … break;. Leave out break and the next case runs too.")}},

      {id: "traceFor", type: "trace", tag: b("ধাপে ধাপে", "Step by step"),
        h: b("for লুপে যোগফল", "Adding up with a for loop"),
        p: b("১ থেকে ৪ পর্যন্ত সংখ্যার যোগফল। প্রতি ধাপের আগে অনুমান করো, sum কত হবে।", "The sum of 1 to 4. Before each step, guess what sum will be."),
        file: "sum.c", src: code("int i, sum = 0;", "for (i = 1; i <= 4; i++)", "    sum = sum + i;", "printf(\"Sum = %d\\n\", sum);"),
        vars: ["i", "sum"],
        steps: [
          {line: 1, vars: {sum: 0}, note: b("sum-এ 0; i-এর এখনো মান দেওয়া হয়নি", "sum gets 0; i has no value yet")},
          {line: 2, vars: {i: 1, sum: 0}, note: b("i = 1, শর্ত 1 <= 4 সত্য", "i = 1, condition 1 <= 4 is true")},
          {line: 3, vars: {i: 1, sum: 1}, note: "0 + 1"},
          {line: 2, vars: {i: 2, sum: 1}, note: b("i++ → 2, 2 <= 4 সত্য", "i++ → 2, 2 <= 4 is true")},
          {line: 3, vars: {i: 2, sum: 3}, note: "1 + 2"},
          {line: 2, vars: {i: 3, sum: 3}, note: b("i++ → 3, সত্য", "i++ → 3, true")},
          {line: 3, vars: {i: 3, sum: 6}, note: "3 + 3"},
          {line: 2, vars: {i: 4, sum: 6}, note: b("i++ → 4, 4 <= 4 সত্য", "i++ → 4, 4 <= 4 is true")},
          {line: 3, vars: {i: 4, sum: 10}, note: "6 + 4"},
          {line: 2, vars: {i: 5, sum: 10}, note: b("i++ → 5, 5 <= 4 মিথ্যা, লুপ শেষ", "i++ → 5, 5 <= 4 is false, the loop ends")},
          {line: 4, vars: {i: 5, sum: 10}, out: "Sum = 10"}
        ],
        after: b("লুপ শেষে i-এর মান 5, 4 নয়। শর্ত মিথ্যা হওয়ার জন্যই i-কে একবার সীমা পেরোতে হয়েছে।", "After the loop i is 5, not 4. i had to go one past the limit for the condition to become false."),
        tnote: b("প্রশ্ন করুন: i <= 4-এর বদলে i < 4 লিখলে উত্তর কত হতো? (৬)", "Ask: what would the answer be with i < 4 instead of i <= 4? (6)")},

      {id: "arrays", type: "lesson", tag: b("অ্যারে ও ফাংশন", "Arrays and functions"),
        h: b("অনেক মান এক নামে, এক কাজ এক নামে", "Many values under one name, one job under one name"),
        p: b("৫০ জনের নম্বর রাখতে ৫০টা আলাদা চলক না নিয়ে একটা অ্যারে নাও: int marks[50];। প্রতিটি ঘরকে সূচক দিয়ে ডাকা হয়, আর সূচক শুরু হয় ০ থেকে।", "Instead of 50 separate variables for 50 students' marks, use an array: int marks[50];. Each cell is reached by its index, and indexes start at 0."),
        mock: {type: "code", file: "square.c", src: code("#include <stdio.h>", "", "int square(int n)        // a function: takes n, returns n*n", "{", "    return n * n;", "}", "", "int main()", "{", "    int a[3] = {4, 9, 2};", "    printf(\"%d\\n\", a[0]);          // 4", "    printf(\"%d\\n\", square(a[2]));  // 4", "    return 0;", "}")},
        terms: [
          [b("অ্যারে", "Array"), b("একই ধরনের অনেকগুলো মান পাশাপাশি, একই নামে", "Many values of the same type side by side under one name")],
          [b("ফাংশন", "Function"), b("নাম দেওয়া একটা কাজের অংশ, যাকে বারবার ডাকা যায়", "A named piece of work you can call again and again")],
          [b("আর্গুমেন্ট ও রিটার্ন", "Argument and return"), b("ফাংশনে যা পাঠানো হয়, আর ফাংশন যা ফেরত দেয়", "What you send into a function, and what it sends back")],
          [b("লাইব্রেরি ফাংশন", "Library function"), b("আগে থেকে তৈরি: printf(), scanf(), sqrt()", "Ready-made: printf(), scanf(), sqrt()")]
        ]},

      {id: "traceMax", type: "trace", tag: b("ধাপে ধাপে", "Step by step"),
        h: b("অ্যারের সবচেয়ে বড় সংখ্যা", "The largest number in an array"),
        p: b("max শুরুতে প্রথম ঘরের মান নেয়, তারপর বাকিগুলোর সাথে তুলনা করে।", "max starts with the first cell's value, then compares it with the rest."),
        file: "max.c", src: code("int a[4] = {35, 80, 62, 91};", "int i, max = a[0];", "for (i = 1; i < 4; i++)", "    if (a[i] > max)", "        max = a[i];", "printf(\"Max = %d\\n\", max);"),
        vars: ["i", "a[i]", "max"],
        steps: [
          {line: 1, vars: {}, note: b("a[0]=35, a[1]=80, a[2]=62, a[3]=91", "a[0]=35, a[1]=80, a[2]=62, a[3]=91")},
          {line: 2, vars: {max: 35}, note: b("max = a[0] = 35", "max = a[0] = 35")},
          {line: 3, vars: {i: 1, "a[i]": 80, max: 35}, note: b("i = 1", "i = 1")},
          {line: 4, vars: {i: 1, "a[i]": 80, max: 35}, note: b("80 > 35? হ্যাঁ", "80 > 35? Yes")},
          {line: 5, vars: {i: 1, "a[i]": 80, max: 80}, note: b("max বদলে 80", "max becomes 80")},
          {line: 3, vars: {i: 2, "a[i]": 62, max: 80}, note: b("i = 2", "i = 2")},
          {line: 4, vars: {i: 2, "a[i]": 62, max: 80}, note: b("62 > 80? না, লাইন ৫ বাদ", "62 > 80? No, skip line 5")},
          {line: 3, vars: {i: 3, "a[i]": 91, max: 80}, note: b("i = 3", "i = 3")},
          {line: 4, vars: {i: 3, "a[i]": 91, max: 80}, note: b("91 > 80? হ্যাঁ", "91 > 80? Yes")},
          {line: 5, vars: {i: 3, "a[i]": 91, max: 91}, note: b("max বদলে 91", "max becomes 91")},
          {line: 3, vars: {i: 4, max: 91}, note: b("i = 4, 4 < 4 মিথ্যা, লুপ শেষ", "i = 4, 4 < 4 is false, the loop ends")},
          {line: 6, vars: {i: 4, max: 91}, out: "Max = 91"}
        ],
        after: b("লুপ i = 1 থেকে শুরু, কারণ a[0] আগেই max-এ বসানো আছে। শর্ত i < 4, কারণ শেষ ঘর a[3]; a[4] বলে কোনো ঘর নেই।", "The loop starts at i = 1 because a[0] is already in max. The condition is i < 4 because the last cell is a[3]; there is no a[4]."),
        tnote: b("ক্লাসকে জিজ্ঞেস করুন: সবচেয়ে ছোট সংখ্যা পেতে কোন একটা চিহ্ন বদলাতে হবে?", "Ask the class: which one sign would you change to find the smallest number?")},

      {id: "loopSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন কাজে কোন গঠন?", "Which construct fits?"),
        buckets: ["for", "while / do-while", "switch"],
        items: [
          {t: b("১ থেকে ১০০ পর্যন্ত জোড় সংখ্যা ছাপানো", "Print the even numbers from 1 to 100"), b: 0},
          {t: b("৫০ জনের নম্বর অ্যারেতে ইনপুট নেওয়া", "Read 50 students' marks into an array"), b: 0},
          {t: b("ব্যবহারকারী ০ না দেওয়া পর্যন্ত সংখ্যা নিতে থাকা", "Keep reading numbers until the user types 0"), b: 1},
          {t: b("সঠিক পাসওয়ার্ড না দেওয়া পর্যন্ত বারবার জিজ্ঞেস করা, অন্তত একবার", "Keep asking for the password until it's right, at least once"), b: 1},
          {t: b("১ থেকে ৭ নম্বর দিলে সপ্তাহের দিনের নাম দেখানো", "Show the name of the weekday for a number from 1 to 7"), b: 2},
          {t: b("মেনু থেকে ১, ২ বা ৩ বাছাই অনুযায়ী আলাদা কাজ", "Do a different job for menu choice 1, 2 or 3"), b: 2}
        ]},

      {id: "cRace", type: "game", game: "race", secs: 15, tag: b("খেলা", "Game"),
        h: b("C প্রোগ্রামিংয়ের রেস", "C programming race"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে।", "Read each statement and say quickly whether it's true or false. You have three hearts."),
        qs: [
          {t: b("C-তে printf() আউটপুট দেখায়।", "printf() shows output in C."), a: true},
          {t: b("int চলকে দশমিক ভগ্নাংশ রাখা যায়।", "An int variable can hold a decimal fraction."), a: false, why: b("ভগ্নাংশের জন্য float বা double।", "Use float or double for fractions.")},
          {t: b("%d দিয়ে int ছাপা হয়।", "%d prints an int."), a: true},
          {t: b("C-তে অ্যারের প্রথম ইনডেক্স ১।", "The first array index in C is 1."), a: false, why: b("ইনডেক্স শুরু ০ থেকে।", "Indexes start at 0.")},
          {t: b("do-while লুপ অন্তত একবার চলে।", "A do-while loop runs at least once."), a: true},
          {t: b("C-তে = আর == একই কাজ করে।", "In C, = and == do the same thing."), a: false, why: b("= মান বসায়, == তুলনা করে।", "= assigns; == compares.")},
          {t: b("C কেস-সেনসিটিভ, তাই Sum আর sum আলাদা চলক।", "C is case-sensitive, so Sum and sum are different variables."), a: true},
          {t: b("প্রতিটা নির্দেশ সেমিকোলন দিয়ে শেষ হয়।", "Each statement ends with a semicolon."), a: true}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কোন অনুবাদক পুরো প্রোগ্রাম একসাথে অনুবাদ করে?", "Which translator translates the whole program at once?"),
            o: [b("ইন্টারপ্রেটার", "Interpreter"), b("কম্পাইলার", "Compiler"), b("অ্যাসেম্বলার", "Assembler"), b("লিংকার", "Linker")], a: 1, why: b("ইন্টারপ্রেটার এক লাইন করে।", "An interpreter goes line by line.")},
          {q: b("SQL কোন প্রজন্মের ভাষা?", "Which generation is SQL?"),
            o: [b("২য়", "2nd"), b("৩য়", "3rd"), b("৪র্থ", "4th"), b("৫ম", "5th")], a: 2, why: b("কী চাই বললেই হয়, কীভাবে তা বলতে হয় না।", "You say what you want, not how to get it.")},
          {q: b("ফ্লোচার্টে সিদ্ধান্তের চিহ্ন কোনটি?", "Which flowchart symbol is a decision?"),
            o: [b("আয়ত", "Rectangle"), b("সামান্তরিক", "Parallelogram"), b("ডিম্বাকৃতি", "Oval"), b("রম্বস", "Diamond")], a: 3, why: b("রম্বস থেকে হ্যাঁ/না দুই পথ বের হয়।", "Yes and no paths leave the diamond.")},
          {q: b("printf(\"%d\", 17 % 5); কী দেখাবে?", "What does printf(\"%d\", 17 % 5); print?"),
            o: ["3", "2", "3.4", "12"], a: 1, why: b("১৭-কে ৫ দিয়ে ভাগ করলে ভাগশেষ ২।", "17 divided by 5 leaves a remainder of 2.")},
          {q: b("float চলকের মান দেখাতে কোন ফরম্যাট?", "Which format prints a float?"),
            o: ["%d", "%c", "%f", "%s"], a: 2, why: b("f মানে float।", "f stands for float.")},
          {q: b("কোনটি বৈধ চলকের নাম?", "Which is a valid variable name?"),
            o: ["2total", "total_marks", "int", "total marks"], a: 1, why: b("সংখ্যা দিয়ে শুরু, কিওয়ার্ড আর ফাঁকা জায়গা চলবে না।", "No leading digit, keyword or space.")},
          {q: b("int a[10]; অ্যারের শেষ ঘর কোনটি?", "What is the last cell of int a[10];?"),
            o: ["a[10]", "a[9]", "a[1]", "a[11]"], a: 1, why: b("সূচক ০ থেকে ৯।", "Indexes run from 0 to 9.")},
          {q: b("কোন লুপ অন্তত একবার চলবেই?", "Which loop always runs at least once?"),
            o: ["for", "while", "do-while", b("কোনোটিই না", "None")], a: 2, why: b("শর্ত পরীক্ষা হয় শেষে।", "The condition is checked at the end.")},
          {q: b("C ভাষা সম্পর্কে—", "About C:"),
            st: [b("এটি কম্পাইলার ব্যবহার করে", "it uses a compiler"), b("প্রতিটি প্রোগ্রামে main() থাকতে হয়", "every program needs main()"), b("Age আর age একই চলক", "Age and age are the same variable")],
            o: I2, a: 0, why: b("C বড়-ছোট হাতের অক্ষর আলাদা ধরে।", "C is case-sensitive.")},
          {q: b("int x = 5; x += 3; x++; এর পর x-এর মান কত?", "After int x = 5; x += 3; x++; what is x?"),
            o: ["8", "9", "6", "15"], a: 1, why: b("৫ + ৩ = ৮, তারপর ++ দিয়ে ৯।", "5 + 3 = 8, then ++ makes 9.")}
        ],
        tnote: b("কোডের প্রশ্নগুলোতে আগে খাতায় ট্রেস করতে বলুন, তারপর উত্তর।", "For the code questions, have students trace on paper before answering.")},

      {id: "cq", type: "cq", h: b("জুবায়েরের প্রোগ্রাম", "Zubair's program"),
        stem: [b("জুবায়ের নিচের প্রোগ্রামটি লিখেছে। সে এটাকে বদলে ১ থেকে n পর্যন্ত বিজোড় সংখ্যার যোগফল বের করতে চায়, যেখানে n ব্যবহারকারী দেবে।", "Zubair wrote the program below. He wants to change it to find the sum of the odd numbers from 1 to n, where the user gives n.")],
        code: code("#include <stdio.h>", "int main()", "{", "    int i = 1, s = 0;", "    while (i <= 10) {", "        s = s + i;", "        i = i + 3;", "    }", "    printf(\"%d\", s);", "    return 0;", "}"),
        parts: [
          {lv: "k", m: 1, q: b("কম্পাইলার কী?", "What is a compiler?"),
            ans: b("যে অনুবাদক প্রোগ্রাম উচ্চস্তরের ভাষায় লেখা পুরো সোর্স কোড একসাথে মেশিন ভাষায় অনুবাদ করে, তাকে কম্পাইলার বলে।", "A compiler is a translator program that turns the whole source code of a high-level language into machine language at once.")},
          {lv: "u", m: 2, q: b("\"C একটি কেস সেনসিটিভ ভাষা\" ব্যাখ্যা করো।", "Explain \"C is a case-sensitive language\"."),
            ans: b("C বড় হাতের আর ছোট হাতের অক্ষরকে আলাদা ধরে। তাই Sum, sum আর SUM তিনটি আলাদা চলক। আবার কিওয়ার্ডগুলো ছোট হাতে লিখতে হয়: Int বা MAIN লিখলে কম্পাইলার চিনবে না।", "C treats capital and small letters as different. So Sum, sum and SUM are three different variables. Keywords must be in small letters too: the compiler won't recognise Int or MAIN."),
            pts: [b("বড়-ছোট হাতের পার্থক্য", "Capital vs small letters"), b("উদাহরণ", "An example")]},
          {lv: "a", m: 3, q: b("উদ্দীপকের প্রোগ্রামের আউটপুট নির্ণয় করো।", "Work out the output of the program in the stem."),
            ans: b("i যথাক্রমে 1, 4, 7, 10 মান নেয়, প্রতিবার শর্ত i <= 10 সত্য। s = 0+1 = 1, তারপর 1+4 = 5, 5+7 = 12, 12+10 = 22। এরপর i = 13, শর্ত মিথ্যা। তাই আউটপুট 22।", "i takes 1, 4, 7 and 10, and the condition i <= 10 holds each time. s = 0+1 = 1, then 1+4 = 5, 5+7 = 12, 12+10 = 22. Then i = 13 and the condition fails. So the output is 22."),
            pts: [b("i-এর মানগুলো সঠিক", "Correct values of i"), b("s-এর ধাপে ধাপে হিসাব", "Step-by-step values of s"), b("আউটপুট 22", "Output 22")]},
          {lv: "h", m: 4, q: b("জুবায়েরের চাওয়া অনুযায়ী প্রোগ্রামটি পরিবর্তন করো এবং যুক্তি দাও।", "Change the program as Zubair wants, and justify the changes."),
            ans: [b("তিনটি পরিবর্তন লাগবে: n চলক ঘোষণা করে scanf দিয়ে ইনপুট নেওয়া, শর্ত i <= 10-এর বদলে i <= n, আর i = i + 3-এর বদলে i = i + 2। i যেহেতু 1 থেকে শুরু, 2 করে বাড়ালে শুধু বিজোড় সংখ্যাগুলো আসবে।", "Three changes: declare n and read it with scanf, change the condition from i <= 10 to i <= n, and change i = i + 3 to i = i + 2. Since i starts at 1, adding 2 each time visits only the odd numbers."),
              b("পরীক্ষা: n = 7 হলে 1 + 3 + 5 + 7 = 16 আসবে, যা হাতে হিসাবের সাথে মেলে।", "Check: for n = 7 you get 1 + 3 + 5 + 7 = 16, which matches a hand calculation.")],
            code: code("#include <stdio.h>", "int main()", "{", "    int i = 1, s = 0, n;", "    scanf(\"%d\", &n);", "    while (i <= n) {", "        s = s + i;", "        i = i + 2;", "    }", "    printf(\"%d\", s);", "    return 0;", "}"),
            pts: [b("n ইনপুট, & সহ", "Reading n, with &"), b("শর্ত i <= n", "Condition i <= n"), b("i = i + 2 আর তার যুক্তি", "i = i + 2 and why"), b("একটা উদাহরণ দিয়ে যাচাই", "Checks with an example")]}
        ],
        tnote: b("প্রয়োগ অংশটি ট্রেস টেবিল এঁকে করতে বলুন: i আর s-এর দুটি কলাম।", "Have students do the application part with a trace table: two columns, i and s.")},

      {id: "end", type: "end"}
    ]
  };
})();
