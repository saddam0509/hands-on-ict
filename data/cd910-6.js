/* Dakhil Classes 9-10, Chapter 6: Using databases.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["d910-6"] = {
    cls: "d910", n: 6, mins: 80,
    title: b("ডেটাবেজের ব্যবহার", "Using databases"),
    blurb: b("খাতা ঘেঁটে ছয়শো নামের মধ্যে খোঁজা, নাকি দুই ক্লিকে তালিকা? মাদ্রাসা অফিসের টেবিলে নিজে ডেটা বসাও, সাজাও, ছেঁকে দেখো আর রিপোর্ট বানাও।", "Search six hundred names in a register, or get the list in two clicks? Enter, sort and filter data in the madrasah office's table, then make a report."),
    outcomes: [
      b("ডেটা, ডেটাবেজ আর DBMS কী, বুঝিয়ে বলতে পারবে", "Explain what data, a database and a DBMS are"),
      b("টেবিল, ফিল্ড, রেকর্ড আর প্রাইমারি কি চিনতে পারবে", "Identify tables, fields, records and the primary key"),
      b("কোন ফিল্ডের জন্য কোন ডেটা টাইপ লাগবে, ঠিক করতে পারবে", "Choose the right data type for each field"),
      b("ডেটাবেজ তৈরি করে ফর্ম দিয়ে ডেটা এন্ট্রি করতে পারবে", "Create a database and enter data with a form"),
      b("ডেটা বর্ণানুক্রমে ও সংখ্যানুক্রমে সাজাতে পারবে", "Sort data alphabetically and numerically"),
      b("কুয়েরি দিয়ে দরকারি তথ্য ছেঁকে রিপোর্ট বানাতে পারবে", "Filter data with a query and make a report"),
      b("ডেটার গোপনীয়তা আর নিরাপত্তার গুরুত্ব বলতে পারবে", "Explain why data privacy and security matter")
    ],
    summary: [
      b("পরস্পর সম্পর্কিত ডেটা গুছিয়ে রাখার ভান্ডারকে ডেটাবেজ বলে। ডেটাবেজ বানানো, চালানো আর সামলানোর সফটওয়্যারকে বলে DBMS, যেমন Microsoft Access বা LibreOffice Base।", "A database is an organised store of related data. The software that creates, runs and manages one is a DBMS, such as Microsoft Access or LibreOffice Base."),
      b("টেবিলের প্রতিটি কলাম একটি ফিল্ড, আর প্রতিটি সারি একটি রেকর্ড। একজন শিক্ষার্থীর সব তথ্য মিলে একটা রেকর্ড।", "Each column of a table is a field and each row is a record. All of one student's details make one record."),
      b("যে ফিল্ডের মান কখনো দুবার হয় না আর ফাঁকা থাকে না, যেমন রোল বা আইডি, সেটাকে প্রাইমারি কি বানানো হয়।", "A field whose value never repeats and is never empty, such as a roll or ID, is made the primary key."),
      b("হিসাব করা হবে এমন মানের জন্য Number, নাম-ঠিকানার জন্য Text, তারিখের জন্য Date, আর হ্যাঁ-না উত্তরের জন্য Yes/No টাইপ বেছে নাও। ফোন নম্বর দিয়ে যোগ-বিয়োগ হয় না, তাই সেটা Text।", "Use Number for values you calculate with, Text for names and addresses, Date for dates and Yes/No for yes-or-no answers. You never add up phone numbers, so they're Text."),
      b("ফর্ম দিয়ে সহজে ডেটা বসানো যায়, কুয়েরি দিয়ে শর্ত মেনে ডেটা ছেঁকে দেখা যায়, আর রিপোর্ট দিয়ে ছাপার উপযোগী সুন্দর তালিকা তৈরি হয়।", "Forms make data entry easy, queries pick out the data that meets a condition, and reports make a neat list ready to print."),
      b("ঊর্ধ্বক্রম (Ascending) মানে ছোট থেকে বড় বা ক থেকে হ, অধঃক্রম (Descending) মানে বড় থেকে ছোট।", "Ascending means smallest to largest or A to Z; descending means largest to smallest.")
    ],
    teacher: {
      flow: [
        {m: 5, t: b("অফিস সহকারীর তাড়াহুড়োর ঘটনা দিয়ে শুরু। ক্লাসকে জিজ্ঞেস করুন, খাতায় ছয়শো নাম থাকলে কতক্ষণ লাগবে।", "Start with the office assistant's rush. Ask the class how long six hundred names in a register would take.")},
        {m: 15, t: b("ডেটাবেজ, DBMS, টেবিল, ফিল্ড, রেকর্ড আর প্রাইমারি কি। বোর্ডে ক্লাসের পাঁচজনের একটা ছোট টেবিল আঁকুন।", "Database, DBMS, table, field, record and primary key. Draw a small table of five classmates on the board.")},
        {m: 10, t: b("ডেটা টাইপ বাছাই খেলা। ফোন নম্বর কেন Text, এই নিয়ে একটু তর্ক হতে দিন।", "The data type sorting game. Let the class argue a little about why a phone number is Text.")},
        {m: 20, t: b("ডেটাবেজ বানানোর ধাপ, তারপর ল্যাব। ল্যাবটি প্রজেক্টরে দেখিয়ে শিক্ষার্থীদের দিয়ে একেকটা কাজ করান।", "The steps to build a database, then the lab. Show the lab on the projector and have students take turns doing the tasks.")},
        {m: 10, t: b("ফর্ম, কুয়েরি, রিপোর্ট আর ডেটার নিরাপত্তার ঘটনা।", "Forms, queries, reports and the data security situation.")},
        {m: 20, t: b("বহুনির্বাচনি প্রশ্ন একসাথে, সৃজনশীল প্রশ্ন বাড়ির কাজ।", "MCQs together; the creative question as homework.")}
      ],
      discuss: [
        b("তোমার ফোনের কন্টাক্ট লিস্টও একটা ছোট ডেটাবেজ। এর ফিল্ডগুলো কী কী?", "Your phone's contact list is a small database too. What are its fields?"),
        b("মাদ্রাসার লাইব্রেরির বইয়ের তালিকা ডেটাবেজে রাখলে কী কী সুবিধা হবে?", "What would the madrasah library gain by keeping its book list in a database?"),
        b("শিক্ষার্থীদের তথ্য কার কার দেখার অধিকার থাকা উচিত?", "Who should be allowed to see students' details?")
      ],
      homework: b("মাদ্রাসার লাইব্রেরির জন্য একটা “বই” টেবিলের নকশা খাতায় করো: অন্তত পাঁচটি ফিল্ড, প্রতিটির ডেটা টাইপ আর কোনটা প্রাইমারি কি, তা লেখো। তারপর পাঁচটি বইয়ের রেকর্ড বসাও। সাথে সৃজনশীল প্রশ্নটি।", "Design a “Books” table for the madrasah library in your notebook: at least five fields, each with its data type, and mark the primary key. Then fill in five book records. Also do the creative question.")
    },
    screens: [
      {id: "office", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("দুপুরের আগেই তালিকা চাই", "The list is needed before noon"),
        p: b("মাদ্রাসার সুপার সাহেব অফিস সহকারী রহিম সাহেবকে বললেন: “নবম শ্রেণির যারা আইসিটিতে ৮০ বা তার বেশি পেয়েছে, তাদের নাম গ্রাম অনুযায়ী সাজিয়ে দুপুরের আগে দিন।” ছয়শো শিক্ষার্থীর তথ্য আছে।", "The madrasah principal tells the office assistant, Mr Rahim: “Give me the names of Class 9 students who got 80 or more in ICT, grouped by village, before noon.” There are six hundred students' records."),
        q: b("রহিম সাহেবের জন্য সবচেয়ে ভালো উপায় কোনটা?", "What's the best way for Mr Rahim to do it?"),
        opts: [
          {t: b("ভর্তি রেজিস্টার খাতা পাতা উল্টে উল্টে খুঁজবেন", "Leaf through the admission register page by page"), s: 0,
            res: b("ছয়শো নাম খাতায় খুঁজতে কয়েক ঘণ্টা লাগবে, আর দু-একজন বাদ পড়ে যাওয়াও খুব স্বাভাবিক।", "Searching six hundred names in a register takes hours, and missing one or two is very likely.")},
          {t: b("ওয়ার্ড ফাইলে টাইপ করা তালিকায় একটা একটা করে দেখবেন", "Go through a typed list in a Word file one by one"), s: 1,
            res: b("খাতার চেয়ে একটু দ্রুত, কিন্তু ওয়ার্ড প্রসেসর নম্বর মেনে ছাঁকতে বা গ্রাম অনুযায়ী সাজাতে পারে না। কাজটা হাতেই করতে হবে।", "A little faster than the register, but a word processor can't filter by marks or group by village. It's still done by hand.")},
          {t: b("ডেটাবেজ টেবিলে শর্ত দিয়ে কুয়েরি চালিয়ে রিপোর্ট বানাবেন", "Run a query with a condition on the database table and make a report"), s: 2,
            res: b("ঠিক। “নম্বর ≥ ৮০” শর্ত দিলে আর গ্রাম ধরে সাজালে কয়েক সেকেন্ডেই নির্ভুল তালিকা আসবে। এটাই ডেটাবেজের শক্তি।", "Right. With the condition “marks ≥ 80” and sorting by village, an accurate list appears in seconds. That's what databases are for.")}
        ],
        box: {t: b("ডেটা যত বেশি, খাতার চেয়ে ডেটাবেজের সুবিধা তত বেশি।", "The more data there is, the bigger the advantage of a database over a register.")}},

      {id: "what", type: "lesson", tag: b("ডেটাবেজ", "Databases"),
        h: b("ডেটাবেজ আর DBMS", "Databases and DBMS"),
        p: b("নাম, রোল, নম্বর, তারিখ, এসব আলাদা আলাদা তথ্যকে বলে **ডেটা**। পরস্পর সম্পর্কিত ডেটা নিয়মমতো গুছিয়ে রাখার ভান্ডারকে বলে **ডেটাবেজ**। আর যে সফটওয়্যার দিয়ে ডেটাবেজ তৈরি, ডেটা বসানো, খোঁজা, সাজানো আর রিপোর্ট বানানো হয়, তাকে বলে **DBMS** (Database Management System)।", "Separate facts such as names, rolls, marks and dates are **data**. An organised store of related data is a **database**. The software used to create a database and to enter, find, sort and report on its data is a **DBMS** (Database Management System)."),
        terms: [
          [b("DBMS-এর উদাহরণ", "Examples of a DBMS"), b("Microsoft Access, LibreOffice Base (বিনা মূল্যে), MySQL, Oracle।", "Microsoft Access, LibreOffice Base (free), MySQL, Oracle.")],
          [b("দৈনন্দিন উদাহরণ", "Everyday examples"), b("ফোনের কন্টাক্ট লিস্ট, বোর্ডের পরীক্ষার ফলাফল, লাইব্রেরির বইয়ের তালিকা, জাতীয় পরিচয়পত্রের তথ্যভান্ডার।", "Your phone's contacts, board exam results, a library's book list, the national ID records.")],
          [b("সুবিধা", "Why use one"), b("দ্রুত খোঁজা, সহজে সাজানো, শর্ত দিয়ে ছেঁকে দেখা, একই তথ্য বারবার লিখতে না হওয়া, ভুল কমে যাওয়া আর নিরাপদে রাখা।", "Fast searching, easy sorting, filtering by conditions, not writing the same thing twice, fewer mistakes and safer storage.")]
        ],
        box: {t: b("স্প্রেডশিটেও তালিকা রাখা যায়, কিন্তু তথ্য অনেক বেশি হলে আর অনেকে মিলে ব্যবহার করলে ডেটাবেজ অনেক বেশি নির্ভরযোগ্য।", "You can keep lists in a spreadsheet too, but with a lot of data and many users, a database is far more reliable.")}},

      {id: "parts", type: "lesson", tag: b("টেবিলের অংশ", "Parts of a table"),
        h: b("টেবিল, ফিল্ড আর রেকর্ড", "Tables, fields and records"),
        mock: {type: "table", cols: [b("রোল (প্রাইমারি কি)", "Roll (primary key)"), b("নাম", "Name"), b("গ্রাম", "Village"), b("আইসিটি নম্বর", "ICT marks")], rows: [
          ["১", b("আব্দুল্লাহ", "Abdullah"), b("চরপাড়া", "Charpara"), "৭২"],
          ["২", b("ফাতিমা", "Fatima"), b("নয়াগ্রাম", "Nayagram"), "৮৮"],
          ["৩", b("ইমরান", "Imran"), b("চরপাড়া", "Charpara"), "৬৪"]]},
        terms: [
          [b("টেবিল", "Table"), b("সারি আর কলামে সাজানো ডেটা। একটা ডেটাবেজে অনেকগুলো টেবিল থাকতে পারে, যেমন শিক্ষার্থী, শিক্ষক, বই।", "Data arranged in rows and columns. A database can hold many tables, such as Students, Teachers and Books.")],
          [b("ফিল্ড", "Field"), b("টেবিলের একেকটা কলাম, যেমন নাম বা গ্রাম। ফিল্ডের নাম ওপরে লেখা থাকে।", "Each column of the table, such as Name or Village. The field name sits at the top.")],
          [b("রেকর্ড", "Record"), b("টেবিলের একেকটা সারি। একজন শিক্ষার্থীর সব ফিল্ডের তথ্য মিলে একটা রেকর্ড।", "Each row of the table. All of one student's fields together make one record.")],
          [b("প্রাইমারি কি", "Primary key"), b("যে ফিল্ড দিয়ে প্রতিটি রেকর্ড আলাদাভাবে চেনা যায়। এর মান কখনো দুবার হয় না, ফাঁকাও থাকে না। এখানে রোল।", "The field that tells every record apart. Its value never repeats and is never empty. Here it's Roll.")]
        ],
        box: {t: b("নাম প্রাইমারি কি হতে পারে না, কারণ একই ক্লাসে দুজন “আব্দুল্লাহ” থাকতেই পারে।", "Name can't be the primary key, because a class can easily have two students called “Abdullah”.")}},

      {id: "types", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন ফিল্ডের কোন ডেটা টাইপ?", "Which data type for each field?"),
        p: b("টেবিল বানানোর সময় প্রতিটি ফিল্ডের ডেটা টাইপ ঠিক করে দিতে হয়। নিচের ফিল্ডগুলো ঠিক দলে পাঠাও।", "When you build a table, you set each field's data type. Put each field in the right group."),
        buckets: [b("Text (লেখা)", "Text"), b("Number (সংখ্যা)", "Number"), b("Date (তারিখ)", "Date"), b("Yes/No (হ্যাঁ/না)", "Yes/No")],
        items: [
          {t: b("শিক্ষার্থীর নাম", "Student's name"), b: 0},
          {t: b("অভিভাবকের মোবাইল নম্বর", "Guardian's mobile number"), b: 0, why: b("মোবাইল নম্বর দিয়ে যোগ-বিয়োগ হয় না, আর Number টাইপে শুরুর ০ হারিয়ে যায়। তাই Text।", "You never add up phone numbers, and a Number type drops the leading 0. So it's Text.")},
          {t: b("আইসিটি পরীক্ষার নম্বর", "ICT exam marks"), b: 1},
          {t: b("জন্মতারিখ", "Date of birth"), b: 2},
          {t: b("উপবৃত্তি পায় কি না", "Gets a stipend or not"), b: 3},
          {t: b("মাসিক বেতনের বকেয়া টাকা", "Monthly fee still owed"), b: 1, why: b("টাকার পরিমাণ যোগ করে মোট বকেয়া বের করতে হয়, তাই Number (অনেক DBMS-এ Currency টাইপও থাকে)।", "Amounts are added up to find the total owed, so it's Number (many DBMSs also have a Currency type).")},
          {t: b("ভর্তির তারিখ", "Admission date"), b: 2},
          {t: b("হোস্টেলে থাকে কি না", "Lives in the hostel or not"), b: 3}
        ]},

      {id: "steps", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("একটা ডেটাবেজ বানানোর ধাপ", "The steps to build a database"),
        p: b("LibreOffice Base বা Microsoft Access-এ “শিক্ষার্থী” টেবিলসহ একটা ডেটাবেজ বানাতে চাও। ধাপগুলো ক্রমানুসারে সাজাও।", "You want to build a database with a Students table in LibreOffice Base or Microsoft Access. Put the steps in order."),
        steps: [
          b("DBMS সফটওয়্যারটি চালু করা", "Open the DBMS software"),
          b("নতুন ডেটাবেজ ফাইল তৈরি করে নাম দিয়ে সেভ করা", "Create a new database file, name it and save it"),
          b("টেবিলের নকশায় ফিল্ডের নাম আর ডেটা টাইপ ঠিক করা", "In the table design, set the field names and data types"),
          b("রোল ফিল্ডকে প্রাইমারি কি বানিয়ে টেবিল সেভ করা", "Make Roll the primary key and save the table"),
          b("ফর্ম বা টেবিলে ডেটা এন্ট্রি করা", "Enter the data in a form or the table"),
          b("কুয়েরি চালিয়ে রিপোর্ট তৈরি করা", "Run a query and make a report")],
        after: b("আগে নকশা, পরে ডেটা। নকশা ঠিক না হলে পরে ডেটা বসাতে গিয়েই ভুল ধরা পড়ে।", "Design first, data second. If the design is wrong, the mistakes show up as soon as you start entering data.")},

      {id: "dbLab", type: "lab", lab: "dbms", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("মাদ্রাসা অফিসের ডেটাবেজ", "The madrasah office database"),
        tnote: b("ইচ্ছে করে রোলের ঘরে অক্ষর লিখুন, বা আগে থেকে থাকা কোনো রোল দিন। এরর বার্তা থেকে ডেটা টাইপ আর প্রাইমারি কি-এর কাজ বুঝিয়ে দিন।", "Deliberately type letters in the Roll box, or use a roll that already exists. Use the error message to explain data types and the primary key.")},

      {id: "tools", type: "lesson", tag: b("ফর্ম, কুয়েরি, রিপোর্ট", "Forms, queries, reports"),
        h: b("ডেটাবেজের চারটা কাজের হাতিয়ার", "Four tools for working with a database"),
        terms: [
          [b("ফর্ম", "Form"), b("ডেটা এন্ট্রির জন্য সাজানো পর্দা। একবারে একটা রেকর্ড দেখায়, তাই ভুল কম হয়।", "A screen laid out for entering data. It shows one record at a time, so there are fewer mistakes.")],
          [b("সর্টিং", "Sorting"), b("কোনো ফিল্ড ধরে রেকর্ড সাজানো। নাম ধরে সাজালে বর্ণানুক্রমিক, নম্বর ধরে সাজালে সংখ্যানুক্রমিক বিন্যাস।", "Arranging records by a field. By name it's alphabetical order; by marks it's numerical order.")],
          [b("ঊর্ধ্বক্রম ও অধঃক্রম", "Ascending and descending"), b("ঊর্ধ্বক্রম (Ascending): ছোট থেকে বড়, ক থেকে হ। অধঃক্রম (Descending): বড় থেকে ছোট।", "Ascending: smallest to largest, A to Z. Descending: largest to smallest.")],
          [b("কুয়েরি", "Query"), b("শর্ত দিয়ে দরকারি রেকর্ড ছেঁকে বের করা, যেমন “গ্রাম = চরপাড়া” বা “নম্বর ≥ ৮০”।", "Picking out the records that meet a condition, such as “Village = Charpara” or “marks ≥ 80”.")],
          [b("রিপোর্ট", "Report"), b("টেবিল বা কুয়েরির ফল থেকে শিরোনাম, মোট আর গড়সহ ছাপার উপযোগী সুন্দর তালিকা।", "A neat, printable list made from a table or query, with a title, totals and averages.")]
        ],
        box: {t: b("কুয়েরি মূল টেবিল বদলায় না। শুধু শর্ত মেলে এমন রেকর্ডগুলো দেখায়।", "A query doesn't change the original table. It only shows the records that match.")}},

      {id: "privacy", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("অভিভাবকদের ফোন নম্বর চাইলেন একজন", "Someone asks for the guardians' phone numbers"),
        p: b("একজন অপরিচিত লোক অফিসে এসে বললেন, তাঁর কোচিং সেন্টারের বিজ্ঞাপন পাঠাতে নবম শ্রেণির সব অভিভাবকের মোবাইল নম্বর লাগবে। ডেটাবেজ থেকে দুই ক্লিকেই তালিকা বের করা যায়।", "A stranger comes to the office and says he needs every Class 9 guardian's mobile number to send adverts for his coaching centre. The database could list them in two clicks."),
        q: b("রহিম সাহেবের কী করা উচিত?", "What should Mr Rahim do?"),
        opts: [
          {t: b("বের করে দিয়ে দেবেন, নম্বর তো এমনিতেই অনেকে জানে", "Print them out, lots of people know those numbers anyway"), s: 0,
            res: b("না। অভিভাবকরা নম্বর দিয়েছেন মাদ্রাসার কাজের জন্য, বিজ্ঞাপনের জন্য নয়। অনুমতি ছাড়া ব্যক্তিগত তথ্য দেওয়া অন্যায়।", "No. Guardians gave their numbers for madrasah business, not for adverts. Handing out personal data without permission is wrong.")},
          {t: b("সবগুলো না, শুধু কয়েকজনের নম্বর দেবেন", "Not all of them, just a few"), s: 0,
            res: b("কয়েকজনের হলেও সেটা তাদের অনুমতি ছাড়াই দেওয়া হলো। সংখ্যা কম হলেও ভুল একই।", "Even a few are still given out without permission. Fewer numbers, same mistake.")},
          {t: b("দেবেন না। সুপার সাহেবকে জানাবেন, আর ডেটাবেজ পাসওয়ার্ড দিয়ে সুরক্ষিত রাখবেন", "Refuse, tell the principal, and keep the database password-protected"), s: 2,
            res: b("একদম ঠিক। শিক্ষার্থী আর অভিভাবকের তথ্য আমানত। শুধু যার দরকার, সে-ই দেখবে। পাসওয়ার্ড আর নিয়মিত ব্যাকআপ ডেটাকে নিরাপদ রাখে।", "Exactly right. Students' and guardians' details are held in trust. Only those who need them should see them. A password and regular backups keep the data safe.")}
        ],
        box: {t: b("ডেটাবেজের নিরাপত্তা: পাসওয়ার্ড, কে কী দেখতে পারবে তার অনুমতি, আর নিয়মিত ব্যাকআপ।", "Database security: passwords, permissions for who can see what, and regular backups.")}},

      {id: "dbmsCatch", type: "game", game: "catch", need: 5, tag: b("খেলা", "Game"),
        h: b("ডেটাবেজ সফটওয়্যার ধরো!", "Catch the database software!"),
        how: b("ওপর থেকে নানা সফটওয়্যারের নাম পড়ছে। যেগুলো ডেটাবেজ ম্যানেজমেন্ট সিস্টেম (DBMS), শুধু সেগুলোতে চাপ দাও। ৫টা ধরলেই জয়!", "Software names are falling. Tap only the database management systems (DBMS). Catch 5 to win!"),
        target: b("ডিবিএমএস", "DBMS"),
        items: [
          {t: "MS Access", ok: true}, {t: "MySQL", ok: true}, {t: "Oracle Database", ok: true},
          {t: "PostgreSQL", ok: true}, {t: "LibreOffice Base", ok: true}, {t: "SQLite", ok: true},
          {t: "MS Paint", ok: false}, {t: "VLC Media Player", ok: false}, {t: "Google Chrome", ok: false}, {t: "Photoshop", ok: false}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("DBMS-এর পূর্ণরূপ কী?", "What does DBMS stand for?"),
            o: ["Data Base Management System", "Digital Book Management Software", "Data Backup Machine System", "Disk Based Memory Storage"], a: 0,
            why: b("ডেটাবেজ ব্যবস্থাপনার সফটওয়্যার।", "Software for managing databases.")},
          {q: b("টেবিলের একেকটা সারিকে কী বলে?", "What is each row of a table called?"),
            o: [b("ফিল্ড", "Field"), b("রেকর্ড", "Record"), b("কুয়েরি", "Query"), b("ফর্ম", "Form")], a: 1, why: b("কলাম হলো ফিল্ড, সারি হলো রেকর্ড।", "A column is a field, a row is a record.")},
          {q: b("শিক্ষার্থী টেবিলের প্রাইমারি কি হিসেবে কোনটি সবচেয়ে উপযুক্ত?", "Which is the best primary key for a Students table?"),
            o: [b("নাম", "Name"), b("গ্রাম", "Village"), b("রোল", "Roll"), b("আইসিটি নম্বর", "ICT marks")], a: 2,
            why: b("একই শ্রেণিতে রোল কখনো দুবার হয় না।", "No two students in a class share a roll.")},
          {q: b("অভিভাবকের মোবাইল নম্বর রাখার ফিল্ডের ডেটা টাইপ কী হওয়া উচিত?", "What data type suits a guardian's mobile number?"),
            o: ["Number", "Text", "Date", "Yes/No"], a: 1, why: b("এটা দিয়ে হিসাব হয় না, আর শুরুর ০ রাখতে হয়।", "It's never calculated with, and the leading 0 must stay.")},
          {q: b("নির্দিষ্ট শর্ত মেনে ডেটা ছেঁকে বের করার হাতিয়ার কোনটি?", "Which tool picks out data that meets a condition?"),
            o: [b("ফর্ম", "Form"), b("রিপোর্ট", "Report"), b("টেবিল", "Table"), b("কুয়েরি", "Query")], a: 3, why: b("কুয়েরি মানে প্রশ্ন: “কারা ৮০-র বেশি পেয়েছে?”", "A query is a question: “who got more than 80?”")},
          {q: b("নম্বর বড় থেকে ছোট ক্রমে সাজানোকে কী বলে?", "Sorting marks from largest to smallest is called:"),
            o: [b("ঊর্ধ্বক্রম", "Ascending"), b("অধঃক্রম", "Descending"), b("বর্ণানুক্রম", "Alphabetical"), b("ইনডেক্সিং", "Indexing")], a: 1, why: b("বড় থেকে ছোট মানে অধঃক্রম বা Descending।", "Largest to smallest is descending.")},
          {q: b("ডেটাবেজ ব্যবহারের সুবিধা—", "Advantages of using a database:"),
            st: [b("দ্রুত তথ্য খোঁজা যায়", "information can be found fast"), b("সহজে সাজানো ও ছেঁকে দেখা যায়", "data is easy to sort and filter"), b("ডেটা কখনো হারায় না, তাই ব্যাকআপ লাগে না", "data is never lost, so no backup is needed")],
            o: I2, a: 0, why: b("কম্পিউটার নষ্ট হলে ডেটা হারাতে পারে, তাই নিয়মিত ব্যাকআপ জরুরি। iii ভুল।", "Data can be lost if a computer fails, so regular backups matter. iii is wrong.")},
          {q: b("ফর্ম সম্পর্কে—", "About forms:"),
            st: [b("ডেটা এন্ট্রি সহজ করে", "they make data entry easy"), b("একবারে একটা রেকর্ড দেখায়", "they show one record at a time"), b("মূল টেবিল মুছে দেয়", "they delete the original table")],
            o: I2, a: 0, why: b("ফর্ম দিয়ে ডেটা টেবিলেই জমা হয়, কিছু মুছে যায় না।", "Data entered in a form is stored in the table; nothing is deleted.")}
        ],
        tnote: b("প্রজেক্টরে একটা করে প্রশ্ন দেখান। ক্লাস আঙুল তুলে উত্তর দেবে: ক হলে এক আঙুল, খ হলে দুই, গ হলে তিন, ঘ হলে চার।", "Show one question at a time and let the class answer by holding up fingers: one for ক, two for খ, three for গ, four for ঘ.")},

      {id: "cq", type: "cq", h: b("মাদ্রাসার লাইব্রেরি", "The madrasah library"),
        stem: [b("মাওলানা নূরুল ইসলাম মাদ্রাসার লাইব্রেরির দায়িত্বে আছেন। এক হাজারের বেশি বইয়ের হিসাব তিনি খাতায় রাখেন, তাই কোন বই কার কাছে আছে খুঁজতে অনেক সময় লাগে। দাখিল দশম শ্রেণির শিক্ষার্থী সাকিব তাঁকে পরামর্শ দিল একটা ডেটাবেজ বানাতে, যাতে বই আইডি, বইয়ের নাম, লেখক, বিষয় আর কপি সংখ্যা ফিল্ড থাকবে।",
          "Maulana Nurul Islam runs the madrasah library. He keeps records of more than a thousand books in a register, so finding which book is with whom takes a long time. Sakib, a Dakhil Class 10 student, suggests building a database with the fields Book ID, Title, Author, Subject and Number of copies.")],
        parts: [
          {lv: "k", m: 1, q: b("ডেটাবেজ কী?", "What is a database?"),
            ans: b("পরস্পর সম্পর্কিত ডেটা নিয়মমতো গুছিয়ে রাখার ভান্ডারকে ডেটাবেজ বলে।", "A database is an organised store of related data.")},
          {lv: "u", m: 2, q: b("“রেকর্ড” বলতে কী বোঝায়? ব্যাখ্যা করো।", "What is meant by a “record”? Explain."),
            ans: b("ডেটাবেজ টেবিলের একেকটা সারিকে রেকর্ড বলে। একটা বিষয়ের সব ফিল্ডের তথ্য মিলে একটা রেকর্ড হয়। যেমন লাইব্রেরির টেবিলে একটা বইয়ের আইডি, নাম, লেখক, বিষয় আর কপি সংখ্যা মিলে একটা রেকর্ড।", "A record is one row of a database table: all the fields for one item together. In the library table, one book's ID, title, author, subject and number of copies make one record."),
            pts: [b("সারি = রেকর্ড", "A row is a record"), b("উদাহরণসহ ব্যাখ্যা", "Explained with an example")]},
          {lv: "a", m: 3, q: b("সাকিবের প্রস্তাবিত ফিল্ডগুলোর ডেটা টাইপ নির্ধারণ করো এবং প্রাইমারি কি চিহ্নিত করো।", "Set the data type of each field Sakib suggests and identify the primary key."),
            ans: [b("বই আইডি: Text বা Number, এটাই প্রাইমারি কি, কারণ প্রতিটি বইয়ের আইডি আলাদা আর কখনো ফাঁকা থাকে না। বইয়ের নাম: Text। লেখক: Text। বিষয়: Text।", "Book ID: Text or Number, and it's the primary key because every book's ID is different and never empty. Title: Text. Author: Text. Subject: Text."),
              b("কপি সংখ্যা: Number, কারণ এ দিয়ে মোট বই গোনা বা যোগ-বিয়োগ করা হবে। বইয়ের নাম প্রাইমারি কি হতে পারে না, কারণ একই নামে একাধিক বই থাকতে পারে।", "Number of copies: Number, because it's used to count and add up books. The title can't be the primary key, because several books can share a title.")],
            pts: [b("প্রতিটি ফিল্ডের ঠিক টাইপ", "Correct type for each field"), b("বই আইডি প্রাইমারি কি", "Book ID as primary key"), b("কারণ ব্যাখ্যা", "Reason given")]},
          {lv: "h", m: 4, q: b("খাতার বদলে ডেটাবেজ ব্যবহার করলে লাইব্রেরির কাজে কী পরিবর্তন আসবে? বিশ্লেষণ করো।", "How would using a database instead of a register change the library's work? Analyse."),
            ans: [b("প্রথমত, কোনো বই খুঁজতে আর খাতা ঘাঁটতে হবে না। কুয়েরিতে বইয়ের নাম বা লেখক লিখলেই সাথে সাথে ফল আসবে। দ্বিতীয়ত, বিষয় ধরে সাজিয়ে বা “কপি সংখ্যা = ০” শর্ত দিয়ে কোন বই শেষ হয়ে গেছে, তা সহজে জানা যাবে।", "First, there's no more leafing through the register: type a title or author into a query and the result appears at once. Second, sorting by subject or using the condition “copies = 0” shows which books have run out."),
              b("তৃতীয়ত, মাস শেষে রিপোর্ট বানিয়ে সুপার সাহেবকে দেওয়া যাবে। তবে নিয়মিত ব্যাকআপ আর পাসওয়ার্ড না রাখলে কম্পিউটার নষ্ট হলে সব তথ্য হারানোর ঝুঁকি আছে। সব মিলিয়ে ডেটাবেজ সময় বাঁচাবে, ভুল কমাবে আর লাইব্রেরি পরিচালনা সহজ করবে।", "Third, a monthly report can be printed for the principal. But without regular backups and a password, a broken computer could lose everything. Overall, a database saves time, cuts mistakes and makes the library easier to run.")],
            pts: [b("দ্রুত খোঁজা", "Faster searching"), b("সাজানো ও কুয়েরির সুবিধা", "Sorting and queries"), b("রিপোর্ট", "Reports"), b("ঝুঁকি ও সিদ্ধান্ত", "Risks and a conclusion")]}
        ],
        tnote: b("সৃজনশীল প্রশ্নের নম্বর বিভাজন: জ্ঞান ১, অনুধাবন ২, প্রয়োগ ৩, উচ্চতর দক্ষতা ৪। শিক্ষার্থীরা নিজের উত্তর লিখে নমুনা উত্তরের সাথে মিলিয়ে নিজে নম্বর দেবে।", "Marks: knowledge 1, understanding 2, application 3, higher skills 4. Students write their own answer, compare it with the model answer and mark themselves.")},

      {id: "end", type: "end"}
    ]
  };
})();
