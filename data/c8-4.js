/* Class 8, Chapter 4: Using spreadsheets.
   2027 additions (choosing charts, Google Sheets) built from news reports of the book's plan; check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["8-4"] = {
    cls: "8", n: 4, mins: 100,
    title: b("স্প্রেডশিটের ব্যবহার", "Using spreadsheets"),
    blurb: b("সারি, কলাম আর ঘরের খাতা, ঘরের ঠিকানা, সূত্র দিয়ে নিজে নিজে হিসাব, যোগফল-গড়-সর্বোচ্চ, সাজানো, তথ্য থেকে চার্ট, আর গুগল শিটসে সবাই মিলে কাজ।", "A grid of rows, columns and cells, cell addresses, sums that work themselves out with formulas, totals, averages and highest values, sorting, charts from data, and working together in Google Sheets."),
    outcomes: [
      b("স্প্রেডশিটের সারি, কলাম ও ঘর চিনতে পারবে", "Recognise rows, columns and cells"),
      b("ঘরের ঠিকানা লিখতে পারবে", "Write cell addresses"),
      b("যোগ, বিয়োগ, গুণ, ভাগের সূত্র লিখতে পারবে", "Write formulas to add, subtract, multiply and divide"),
      b("SUM, AVERAGE, MAX ও MIN ফাংশন ব্যবহার করতে পারবে", "Use the SUM, AVERAGE, MAX and MIN functions"),
      b("তথ্য সাজাতে ও চার্ট বানাতে পারবে", "Sort data and make charts"),
      b("তথ্যের ধরন দেখে মানানসই চার্ট বেছে নিতে আর গুগল শিটসে কাজ করতে পারবে", "Choose a chart that suits the data, and work in Google Sheets")
    ],
    summary: [
      b("স্প্রেডশিট হলো সারি আর কলামের ঘরে তথ্য রেখে হিসাব করার সফটওয়্যার, যেমন এক্সেল, লিব্রেঅফিস ক্যাল্ক বা গুগল শিটস।", "A spreadsheet is software that keeps data in a grid of rows and columns and does calculations, such as Excel, LibreOffice Calc or Google Sheets."),
      b("কলামের নাম অক্ষরে (A, B, C), সারির নাম সংখ্যায় (১, ২, ৩)। ঘরের ঠিকানা কলাম আর সারি মিলিয়ে, যেমন B3।", "Columns are named with letters (A, B, C) and rows with numbers (1, 2, 3). A cell's address combines them, such as B3."),
      b("সূত্র শুরু হয় = দিয়ে, যেমন =B2+C2। সংখ্যা বদলালে ফলও নিজে থেকে বদলায়।", "Formulas start with =, such as =B2+C2. Change a number and the answer updates by itself."),
      b("ফাংশন: SUM (যোগফল), AVERAGE (গড়), MAX (সর্বোচ্চ), MIN (সর্বনিম্ন)। পরিসর লেখা হয় B2:D2।", "Functions: SUM (total), AVERAGE (mean), MAX (highest), MIN (lowest). A range is written like B2:D2."),
      b("সর্ট দিয়ে তথ্য ছোট থেকে বড় বা বড় থেকে ছোট সাজানো যায়।", "Sort arranges data from smallest to largest or largest to smallest."),
      b("কলাম চার্টে তুলনা, পাই চার্টে ভাগ, লাইন চার্টে সময়ের সাথে পরিবর্তন ভালো বোঝা যায়।", "Column charts compare, pie charts show shares, line charts show change over time."),
      b("তুলনায় কলাম, ভাগে পাই, সময়ের পরিবর্তনে লাইন চার্ট। গুগল শিটস অনলাইনে চলে, নিজে সেভ হয়, আর শেয়ার করে একসাথে কাজ করা যায়।", "Columns for comparing, pie for shares, lines for change over time. Google Sheets runs online, saves itself and can be shared for group work.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: ক্যান্টিনের হিসাবের খাতা।", "First question: the canteen's account book.")},
        {m: 12, t: b("সারি, কলাম, ঘর আর ঠিকানা; সিদ্ধান্তের প্রশ্ন।", "Rows, columns, cells and addresses; the decision question.")},
        {m: 10, t: b("সূত্র আর ফাংশন; বাছাই খেলা।", "Formulas and functions; the sorting game.")},
        {m: 20, t: b("স্প্রেডশিট ল্যাব প্রজেক্টরে, একেকজন একেকটা সূত্র লিখুক।", "Spreadsheet lab on the projector, a different student for each formula.")},
        {m: 8, t: b("সাজানো আর চার্ট।", "Sorting and charts.")},
        {m: 12, t: b("চার্ট বাছাইয়ের জোড়া মেলানো, তারপর গুগল শিটস। সম্ভব হলে প্রজেক্টরে একটা শিট খুলে ক্লাসের টিফিন খরচের হিসাব আর চার্ট বানিয়ে দেখান।", "The chart matching game, then Google Sheets. If possible, open a sheet on the projector and build the class tiffin budget and a chart.")},
        {m: 30, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("ক্যালকুলেটরে যোগ না করে স্প্রেডশিটে সূত্র লিখলে কী সুবিধা?", "What's the advantage of a formula over adding with a calculator?"),
        b("ক্লাসের শিক্ষার্থীদের উচ্চতা দেখাতে কোন চার্ট ভালো?", "Which chart would best show the heights of students in your class?"),
        b("বাসার মাসিক খরচ স্প্রেডশিটে রাখলে কী লাভ?", "How could a family benefit from keeping monthly spending in a spreadsheet?")
      ],
      homework: b("এক সপ্তাহ প্রতিদিন কত মিনিট পড়লে, তার একটা টেবিল খাতায় বানাও (কলাম A-তে দিন, B-তে মিনিট)। সপ্তাহের মোট আর গড় বের করার জন্য কোন সূত্র লিখবে, তা লেখো।", "Make a table in your notebook of how many minutes you studied each day for a week (column A days, column B minutes). Write the formulas you'd use for the weekly total and average.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ক্যান্টিনের হিসাব", "The canteen accounts"),
        p: b("স্কুল ক্যান্টিনের মামা প্রতিদিন খাতায় কোন খাবার কয়টা বিক্রি হলো লেখেন, আর মাসের শেষে ক্যালকুলেটরে সব যোগ করেন। একটা সংখ্যা ভুল হলে আবার শুরু থেকে যোগ করতে হয়।", "The school canteen keeper writes in a notebook how many of each snack sold each day, then adds everything on a calculator at the end of the month. One wrong number means adding it all again from the start."),
        q: b("কীভাবে তাঁর কাজ সহজ হতে পারে?", "How could his work be easier?"),
        opts: [
          {t: b("আরও বড় একটা খাতা কেনা", "Buy a bigger notebook"), s: 0,
            res: b("জায়গা বাড়বে, কিন্তু হিসাব করার কষ্ট কমবে না।", "More room, but the adding is just as hard.")},
          {t: b("প্রতিদিনের যোগ প্রতিদিনই করে রাখা", "Add it up every day"), s: 1,
            res: b("একটু সুবিধা হবে, কিন্তু ভুল হলে আবার হাতে হিসাব করতে হবে।", "That helps a little, but a mistake still means redoing it by hand.")},
          {t: b("স্প্রেডশিটে তথ্য রেখে সূত্র দিয়ে যোগ করানো", "Keep the data in a spreadsheet and let formulas add it up"), s: 2,
            res: b("ঠিক। স্প্রেডশিটে একবার সূত্র লিখলে কম্পিউটার নিজেই হিসাব করে। কোনো সংখ্যা বদলালে মোটও সাথে সাথে বদলে যায়। আজ এটাই শিখবে।", "Right. Write a formula once and the computer does the maths. Change a number and the total updates instantly. That's today's lesson.")}
        ]},

      {id: "grid", type: "lesson", tag: b("স্প্রেডশিট", "Spreadsheets"),
        h: b("সারি, কলাম আর ঘর", "Rows, columns and cells"),
        p: b("স্প্রেডশিট দেখতে ছক কাটা খাতার মতো। ওপর থেকে নিচে যায় কলাম, নাম A, B, C। বাঁ থেকে ডানে যায় সারি, নাম ১, ২, ৩। কলাম আর সারি যেখানে মেলে, সেটা একটা ঘর (সেল)। পুরো ফাইলকে ওয়ার্কবুক আর প্রতিটা পাতাকে ওয়ার্কশিট বলে।", "A spreadsheet looks like squared paper. Columns run top to bottom, named A, B, C. Rows run left to right, numbered 1, 2, 3. Where a column meets a row is a cell. The whole file is a workbook, and each page is a worksheet."),
        mock: {type: "table", cols: ["", "A", "B", "C"], rows: [
          ["1", b("খাবার", "Snack"), b("রবি", "Sun"), b("সোম", "Mon")],
          ["2", b("শিঙাড়া", "Shingara"), "40", "35"],
          ["3", b("সমুচা", "Samosa"), "25", "30"],
          ["4", b("কলা", "Banana"), "15", "20"]
        ]},
        box: {t: b("ঘরের ঠিকানা: আগে কলামের অক্ষর, পরে সারির সংখ্যা। ওপরের ছকে সোমবারের সমুচা আছে C3 ঘরে।", "A cell address is the column letter, then the row number. In the grid above, Monday's samosas are in C3.")}},

      {id: "addr", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("কোন ঘরে?", "Which cell?"),
        p: b("ওপরের ছকে রবিবারের শিঙাড়ার সংখ্যা ৪০। এটা কোন ঘরে আছে?", "In the grid above, Sunday's shingara count is 40. Which cell is it in?"),
        q: b("ঠিকানাটা বেছে নাও।", "Pick the address."),
        opts: [
          {t: "2B", s: 1, res: b("ঘর ঠিক, কিন্তু লেখার ক্রম উল্টো। আগে কলামের অক্ষর, পরে সারির সংখ্যা।", "Right cell, wrong order. Column letter first, then row number.")},
          {t: "B2", s: 2, res: b("ঠিক। কলাম B, সারি ২, তাই B2।", "Right. Column B, row 2, so B2.")},
          {t: "C2", s: 0, res: b("C কলামে সোমবার। রবিবার B কলামে।", "Column C is Monday. Sunday is column B.")}
        ]},

      {id: "formula", type: "lesson", tag: b("সূত্র", "Formulas"),
        h: b("কম্পিউটারকে হিসাব করতে বলা", "Telling the computer to calculate"),
        p: b("ঘরে = লিখে শুরু করলে সেটা সূত্র হয়ে যায়। ঘরের ঠিকানা দিয়ে সূত্র লিখলে সংখ্যা বদলালেও ফল ঠিক থাকে।", "Starting a cell with = makes it a formula. Use cell addresses in formulas so the answer stays right when the numbers change."),
        mock: {type: "table", cols: [b("কাজ", "Operation"), b("চিহ্ন", "Sign"), b("উদাহরণ", "Example")], rows: [
          [b("যোগ", "Add"), "+", "=B2+C2"],
          [b("বিয়োগ", "Subtract"), "-", "=B2-C2"],
          [b("গুণ", "Multiply"), "*", "=B2*10"],
          [b("ভাগ", "Divide"), "/", "=B2/2"]
        ]},
        terms: [
          ["SUM", b("যোগফল: =SUM(B2:B4) মানে B2 থেকে B4 পর্যন্ত সব যোগ", "Total: =SUM(B2:B4) adds everything from B2 to B4")],
          ["AVERAGE", b("গড়: =AVERAGE(B2:C2)", "Mean: =AVERAGE(B2:C2)")],
          ["MAX", b("সবচেয়ে বড় সংখ্যা: =MAX(B2:B4)", "Largest: =MAX(B2:B4)")],
          ["MIN", b("সবচেয়ে ছোট সংখ্যা: =MIN(B2:B4)", "Smallest: =MIN(B2:B4)")]
        ],
        tnote: b("কোলন (:) চিহ্নটাকে \"থেকে ... পর্যন্ত\" বলে পড়তে শেখান: B2:B4 মানে B2 থেকে B4 পর্যন্ত।", "Teach students to read the colon as \"from ... to\": B2:B4 means from B2 to B4.")},

      {id: "fnSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন ফাংশন লাগবে?", "Which function?"),
        buckets: ["SUM", "AVERAGE", "MAX", "MIN"],
        items: [
          {t: b("সপ্তাহে মোট কত শিঙাড়া বিক্রি হলো", "How many shingaras sold in the whole week"), b: 0},
          {t: b("ক্লাসে সবচেয়ে বেশি নম্বর", "The top mark in the class"), b: 2},
          {t: b("প্রতিদিন গড়ে কত টাকা আয়", "Average takings per day"), b: 1},
          {t: b("সবচেয়ে কম বিক্রির দিন", "The day with the lowest sales"), b: 3},
          {t: b("পরিবারের মাসের মোট খরচ", "The family's total spending for the month"), b: 0},
          {t: b("শিক্ষার্থীদের গড় উচ্চতা", "Students' average height"), b: 1},
          {t: b("সবচেয়ে ঠান্ডা দিনের তাপমাত্রা", "The temperature on the coldest day"), b: 3}
        ]},

      {id: "sheetLab", type: "lab", lab: "sheet", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("নম্বরের খাতা সূত্রে চালাও", "Run the mark sheet on formulas"),
        tnote: b("IF ফাংশনটা নতুন। প্রথমে মুখে বলুন: \"যদি গড় ৩৩ বা বেশি হয়, তাহলে পাস, না হলে ফেল।\" তারপর সূত্রটা লিখতে দিন।", "IF is new. Say it aloud first: \"If the average is 33 or more, then Pass, otherwise Fail.\" Then let them write the formula.")},

      {id: "chart", type: "lesson", tag: b("সাজানো ও চার্ট", "Sorting and charts"),
        h: b("তথ্যকে ছবিতে দেখা", "Seeing data as a picture"),
        p: b("সর্ট (Sort) দিয়ে তালিকা ছোট থেকে বড় (A→Z) বা বড় থেকে ছোট (Z→A) সাজানো যায়, যেমন ক্লাসের মেধাতালিকা। আর চার্ট দিয়ে সংখ্যাকে ছবিতে দেখা যায়, তাই এক নজরে তুলনা করা সহজ হয়।", "Sort arranges a list from smallest to largest (A→Z) or largest to smallest (Z→A), like a class merit list. Charts turn numbers into pictures, so comparing is easy at a glance."),
        terms: [
          [b("কলাম চার্ট", "Column chart"), b("কয়েকটা জিনিস পাশাপাশি তুলনা: কোন খাবার বেশি বিক্রি।", "Comparing items side by side: which snack sells most.")],
          [b("পাই চার্ট", "Pie chart"), b("পুরোটার কত ভাগ কার: মাসের খরচের কত ভাগ খাবারে।", "Shares of a whole: what part of monthly spending goes on food.")],
          [b("লাইন চার্ট", "Line chart"), b("সময়ের সাথে বাড়া-কমা: সারা বছরের তাপমাত্রা।", "Rising and falling over time: temperature across the year.")]
        ],
        box: {t: b("চার্ট বানাতে তথ্যের ঘরগুলো বাছাই করে ইনসার্ট মেনু থেকে চার্ট বেছে নাও। তথ্য বদলালে চার্টও নিজে বদলায়।", "To make a chart, select the data cells and choose Chart from the Insert menu. Change the data and the chart updates too.")}},

      {id: "chartMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("কোন তথ্যের জন্য কোন চার্ট?", "Which chart for which data?"),
        how: b("বাঁ দিকের তথ্যের সাথে সবচেয়ে মানানসই চার্ট বা সূত্র মেলাও।", "Match each piece of data to the chart or formula that suits it best."),
        pairs: [
          [b("পাঁচ বন্ধুর গণিতের নম্বর পাশাপাশি তুলনা", "Comparing five friends' maths marks"), b("কলাম চার্ট", "Column chart")],
          [b("বারো মাসে বৃষ্টির পরিমাণ কেমন বাড়ল-কমল", "How rainfall rose and fell over twelve months"), b("লাইন চার্ট", "Line chart")],
          [b("মাসের হাতখরচের কত ভাগ কোন খাতে", "What share of pocket money goes where"), b("পাই চার্ট", "Pie chart")],
          [b("ক্লাসের সবার মোট নম্বর", "The total of everyone's marks"), b("=SUM()", "=SUM()")],
          [b("ক্লাসের গড় নম্বর", "The class average"), b("=AVERAGE()", "=AVERAGE()")],
          [b("সবচেয়ে বেশি নম্বর", "The highest mark"), b("=MAX()", "=MAX()")]
        ],
        tnote: b("খেলার পর বোর্ডে তিনটা প্রশ্ন লিখুন: \"সারা সপ্তাহে টিফিনে কত খরচ?\", \"কোন দিন সবচেয়ে বেশি?\", \"খরচ কীভাবে বাড়ল?\"। প্রতিটার জন্য কোন সূত্র বা চার্ট, শিক্ষার্থীরা বলবে।", "After the game, write three questions on the board: \"How much was spent on tiffin this week?\", \"Which day was highest?\", \"How did spending change?\". Students say which formula or chart fits each.")},

      {id: "gsheets", type: "lesson", tag: b("গুগল শিটস", "Google Sheets"),
        h: b("অনলাইনে স্প্রেডশিট, সবাই মিলে", "Spreadsheets online, together"),
        p: b("কম্পিউটারে এক্সেল না থাকলেও চলে। **গুগল শিটস** (sheets.google.com) ইন্টারনেটে চলে, বিনা মূল্যে, শুধু একটা গুগল অ্যাকাউন্ট লাগে। এক্সেলের মতো একই সারি, কলাম আর ঘর, আর =SUM, =AVERAGE, =MAX-এর মতো সূত্রও একইভাবে লেখা যায়।",
          "You don't need Excel on the computer. **Google Sheets** (sheets.google.com) runs on the internet, free, with just a Google account. It has the same rows, columns and cells as Excel, and formulas like =SUM, =AVERAGE and =MAX are written the same way."),
        pts: [
          b("**নিজে সেভ:** লেখার সাথে সাথে গুগল ড্রাইভে জমা হয়।", "**Saves itself:** your work is stored in Google Drive as you type."),
          b("**শেয়ার:** \"Share\" চেপে দলের সদস্যদের যোগ করলে সবাই একই শিটে একসাথে কাজ করতে পারে।", "**Share:** press \"Share\" and add your group, and everyone can work in the same sheet at once."),
          b("**চার্ট:** ঘর বাছাই করে Insert → Chart চাপলে চার্ট তৈরি হয়।", "**Charts:** select the cells and press Insert → Chart."),
          b("**এক্সেলে নেওয়া:** File → Download থেকে এক্সেলের ফাইল (.xlsx) হিসেবে নামানো যায়।", "**Into Excel:** File → Download saves it as an Excel file (.xlsx).")
        ],
        box: {t: b("ক্লাসের প্রজেক্টে খরচের হিসাব বা জরিপের ফল এক শিটে রাখলে সবাই সবসময় শেষ সংস্করণটাই দেখে; কারও কাছে পুরোনো ফাইল থেকে যায় না।", "Keeping a class project's budget or survey results in one shared sheet means everyone always sees the latest version; no one is stuck with an old file.")}},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("সারা বছরের তাপমাত্রা কীভাবে বদলেছে দেখাতে কোন চার্ট সবচেয়ে ভালো?", "Which chart best shows how temperature changed through the year?"),
            o: [b("পাই চার্ট", "Pie chart"), b("লাইন চার্ট", "Line chart"), b("কোনো চার্ট লাগে না", "No chart is needed"), b("টেবিল", "A table")], a: 1,
            why: b("সময়ের সাথে বাড়া-কমা দেখায় লাইন চার্ট।", "A line chart shows rises and falls over time.")},
          {q: b("গুগল শিটসের একটা সুবিধা কোনটি?", "Which is an advantage of Google Sheets?"),
            o: [b("সূত্র লেখা যায় না", "You can't write formulas"), b("কিনতে অনেক টাকা লাগে", "It costs a lot"), b("শেয়ার করে কয়েকজন একসাথে কাজ করা যায়", "Several people can work on it together"), b("শুধু একটা কম্পিউটারে খোলে", "It opens on one computer only")], a: 2,
            why: b("অনলাইনে থাকায় শেয়ার করা আর একসাথে কাজ করা যায়।", "Being online, it can be shared and worked on together.")},
          {q: b("স্প্রেডশিটে কলাম আর সারি যেখানে মেলে, তাকে কী বলে?", "In a spreadsheet, what is the meeting point of a column and a row called?"),
            o: [b("ঘর বা সেল", "A cell"), b("চার্ট", "A chart"), b("ওয়ার্কবুক", "A workbook"), b("সূত্র", "A formula")], a: 0,
            why: b("প্রতিটা ঘরের একটা ঠিকানা আছে।", "Every cell has an address.")},
          {q: b("কলাম D আর সারি ৫-এর ঘরের ঠিকানা কোনটি?", "What is the address of the cell in column D, row 5?"),
            o: ["5D", "D5", "DD5", "5-D"], a: 1,
            why: b("আগে অক্ষর, পরে সংখ্যা।", "Letter first, then number.")},
          {q: b("স্প্রেডশিটে সূত্র কোন চিহ্ন দিয়ে শুরু হয়?", "What sign does a formula start with?"),
            o: ["+", "#", "=", "@"], a: 2,
            why: b("= না দিলে লেখা হিসেবে থেকে যায়।", "Without =, it stays as text.")},
          {q: b("B2 থেকে B9 পর্যন্ত সংখ্যার গড় বের করার সূত্র কোনটি?", "Which formula gives the average of B2 to B9?"),
            o: ["=SUM(B2:B9)", "=MAX(B2:B9)", "=MIN(B2:B9)", "=AVERAGE(B2:B9)"], a: 3,
            why: b("AVERAGE মানে গড়।", "AVERAGE means mean.")},
          {q: b("স্প্রেডশিটে গুণের চিহ্ন কোনটি?", "What is the multiplication sign in a spreadsheet?"),
            o: ["x", "*", "/", "^"], a: 1,
            why: b("তারকা চিহ্ন।", "The asterisk.")},
          {q: b("সময়ের সাথে পরিবর্তন দেখাতে কোন চার্ট ভালো?", "Which chart best shows change over time?"),
            o: [b("লাইন চার্ট", "Line chart"), b("পাই চার্ট", "Pie chart"), b("কোনোটিই না", "None"), b("টেবিল", "A table")], a: 0,
            why: b("রেখা ওঠানামা দেখায়।", "The line shows rises and falls.")},
          {q: b("স্প্রেডশিট সফটওয়্যারের উদাহরণ—", "Examples of spreadsheet software:"),
            st: [b("মাইক্রোসফট এক্সেল", "Microsoft Excel"), b("গুগল শিটস", "Google Sheets"), b("লিব্রেঅফিস ক্যাল্ক", "LibreOffice Calc")],
            o: I2, a: 3, why: b("তিনটিই স্প্রেডশিট সফটওয়্যার।", "All three are spreadsheet software.")},
          {q: b("=SUM(A1:A3) সূত্রে A1=৫, A2=১০, A3=১৫ হলে ফল কত?", "If A1=5, A2=10 and A3=15, what does =SUM(A1:A3) give?"),
            o: [b("১৫", "15"), b("২৫", "25"), b("৩০", "30"), b("১০", "10")], a: 2,
            why: b("৫ + ১০ + ১৫ = ৩০।", "5 + 10 + 15 = 30.")}
        ]},

      {id: "cq", type: "cq", h: b("পারভীনের মুদি দোকান", "Parveen's grocery"),
        stem: [b("পারভীন বেগমের মুদি দোকানের এক সপ্তাহের বিক্রির হিসাব স্প্রেডশিটে রাখা হয়েছে। কলাম A-তে পণ্যের নাম (চাল, ডাল, তেল, চিনি), কলাম B থেকে H-তে শনি থেকে শুক্রবার প্রতিদিনের বিক্রি (টাকায়)। তাঁর ছেলে ইমন আগে প্রতিটা মোট ক্যালকুলেটরে হিসাব করে I কলামে লিখে দিত। এখন সে সূত্র ব্যবহার করতে চায়, আর কোন পণ্য সবচেয়ে বেশি বিক্রি হলো তা একটা চার্টে দেখাতে চায়।", "Parveen Begum's grocery keeps a week's sales in a spreadsheet. Column A holds the products (rice, lentils, oil, sugar), and columns B to H hold each day's sales in taka, Saturday to Friday. Her son Emon used to add each total on a calculator and type it into column I. Now he wants to use formulas, and show in a chart which product sold most.")],
        parts: [
          {lv: "k", m: 1, q: b("স্প্রেডশিট কী?", "What is a spreadsheet?"),
            ans: b("সারি ও কলামে সাজানো ঘরে তথ্য রেখে হিসাব-নিকাশ করার সফটওয়্যারকে স্প্রেডশিট বলে।", "A spreadsheet is software that stores data in cells arranged in rows and columns and performs calculations.")},
          {lv: "u", m: 2, q: b("ঘরের ঠিকানা দিয়ে সূত্র লেখা কেন ভালো?", "Why is it better to write formulas with cell addresses?"),
            ans: b("ঘরের ঠিকানা দিয়ে সূত্র লিখলে, যেমন =B2+C2, ঘরের সংখ্যা বদলালে ফলও নিজে থেকে বদলে যায়, আবার হিসাব করতে হয় না। সংখ্যা সরাসরি লিখলে, যেমন =৪০+৩৫, তথ্য বদলালেও ফল পুরোনোই থেকে যায়।", "With addresses, like =B2+C2, the answer updates by itself when a cell's number changes, so nothing needs recalculating. With numbers typed in, like =40+35, the answer stays the same even when the data changes."),
            pts: [b("ফল নিজে বদলায়", "Answer updates itself"), b("সরাসরি সংখ্যার সাথে তুলনা", "Contrast with typed numbers")]},
          {lv: "a", m: 3, q: b("চালের সপ্তাহের মোট বিক্রি আর দৈনিক গড় বের করতে ইমন কী কী সূত্র লিখবে? ব্যাখ্যা করো।", "What formulas should Emon write for rice's weekly total and daily average? Explain."),
            ans: b("চালের তথ্য দ্বিতীয় সারিতে, B2 থেকে H2 ঘরে। সপ্তাহের মোট বের করতে I2 ঘরে লিখবে =SUM(B2:H2), যা B2 থেকে H2 পর্যন্ত সাত দিনের বিক্রি যোগ করবে। দৈনিক গড় বের করতে J2 ঘরে লিখবে =AVERAGE(B2:H2)। তারপর এই সূত্রগুলো নিচের সারিগুলোতে কপি করলে ডাল, তেল আর চিনির জন্যও নিজে থেকেই ঠিকানা বদলে হিসাব হয়ে যাবে।", "Rice is in row 2, cells B2 to H2. For the weekly total he writes =SUM(B2:H2) in I2, adding the seven days from B2 to H2. For the daily average he writes =AVERAGE(B2:H2) in J2. Copying these formulas down the rows then works out lentils, oil and sugar automatically, with the addresses adjusting by themselves."),
            pts: [b("SUM সূত্র", "The SUM formula"), b("AVERAGE সূত্র", "The AVERAGE formula"), b("সূত্র কপি করা", "Copying the formulas down")]},
          {lv: "h", m: 4, q: b("ইমনের নতুন পদ্ধতি দোকানের জন্য কতটা উপকারী? কোন চার্ট ব্যবহার করা উচিত, যুক্তি দাও।", "How useful is Emon's new method for the shop? Which chart should he use, and why?"),
            ans: [b("ইমনের নতুন পদ্ধতি খুবই উপকারী। ক্যালকুলেটরে হাতে হিসাব করলে ভুল হওয়ার সুযোগ থাকে, আর কোনো দিনের সংখ্যা ভুল ধরা পড়লে আবার পুরো হিসাব করতে হয়। সূত্র ব্যবহার করলে কম্পিউটার নির্ভুলভাবে হিসাব করবে, আর কোনো ঘরের সংখ্যা ঠিক করলে মোট ও গড় সাথে সাথে বদলে যাবে। এতে সময় বাঁচবে, আর MAX দিয়ে সবচেয়ে বেশি বিক্রির দিনও সহজে বের করা যাবে।", "Emon's method is very useful. Adding by hand risks mistakes, and finding one wrong day's number means redoing everything. With formulas, the computer calculates accurately, and correcting any cell updates the totals and averages instantly. It saves time, and MAX can find the best day easily too."),
              b("কোন পণ্য সবচেয়ে বেশি বিক্রি হলো দেখাতে কলাম চার্ট সবচেয়ে উপযুক্ত, কারণ চার পণ্যের মোট বিক্রি পাশাপাশি দণ্ডে দেখালে এক নজরে উঁচু-নিচু তুলনা করা যায়। আর যদি বোঝাতে চায় মোট বিক্রির কত ভাগ কোন পণ্যের, তাহলে পাই চার্ট ভালো। এসব দেখে পারভীন বেগম ঠিক করতে পারবেন কোন পণ্য বেশি মজুত রাখবেন।", "To show which product sold most, a column chart fits best: the four products' totals side by side make the comparison clear at a glance. If he wants to show what share of total sales each product makes, a pie chart is better. With these, Parveen can decide which products to stock more of.")],
            pts: [b("হাতে হিসাবের অসুবিধা", "Problems with hand calculation"), b("সূত্রের নির্ভুলতা ও স্বয়ংক্রিয়তা", "Accuracy and automatic updates"), b("কলাম চার্টের যুক্তি", "Reason for a column chart"), b("সিদ্ধান্তে সহায়তা", "Helping decisions")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
