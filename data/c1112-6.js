/* Class 11-12 (HSC), Chapter 6: Database management system.
   Original teaching text and examples written for this site, following the chapter's learning outcomes. Not copied from the NCTB book.
   SQL and table data stay in English; explanations are in Bangla or English. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  function code() { return Array.prototype.slice.call(arguments).join("\n"); }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["1112-6"] = {
    cls: "1112", n: 6, mins: 120,
    title: b("ডেটাবেজ ম্যানেজমেন্ট সিস্টেম", "Database management system"),
    blurb: b("ফিল্ড, রেকর্ড, টেবিল আর কী; টেবিলের মধ্যে সম্পর্ক; আর নিজের হাতে SQL লিখে আসল টেবিল থেকে উত্তর বের করা।", "Fields, records, tables and keys; relationships between tables; and writing your own SQL to get answers out of a real table."),
    outcomes: [
      b("ডেটা, তথ্য, ডেটাবেজ ও DBMS ব্যাখ্যা করতে পারবে", "Explain data, information, databases and DBMS"),
      b("ফিল্ড, রেকর্ড ও টেবিল চিনতে পারবে", "Identify fields, records and tables"),
      b("প্রাইমারি, ফরেন, কম্পোজিট ও ক্যান্ডিডেট কী ব্যাখ্যা করতে পারবে", "Explain primary, foreign, composite and candidate keys"),
      b("টেবিলের মধ্যে সম্পর্কের ধরন বলতে পারবে", "Name the kinds of relationship between tables"),
      b("SQL দিয়ে টেবিল তৈরি, ডেটা যোগ, খোঁজা, হালনাগাদ ও মোছার কমান্ড লিখতে পারবে", "Write SQL to create tables and to add, find, update and delete data"),
      b("সর্টিং, ইনডেক্সিং ও ডেটাবেজ নিরাপত্তা ব্যাখ্যা করতে পারবে", "Explain sorting, indexing and database security")
    ],
    summary: [
      b("প্রক্রিয়াজাত না করা তথ্যের টুকরো ডেটা; প্রক্রিয়া করে অর্থবহ করলে তা তথ্য।", "Raw facts are data; processed into something meaningful, they become information."),
      b("টেবিলের কলাম হলো ফিল্ড, সারি হলো রেকর্ড। সম্পর্কিত টেবিলগুলো মিলে ডেটাবেজ।", "A table's columns are fields and its rows are records. Related tables together make a database."),
      b("প্রাইমারি কী প্রতিটি রেকর্ডকে আলাদা করে চেনায়: এর মান ফাঁকা বা পুনরাবৃত্ত হতে পারে না।", "A primary key identifies each record uniquely: it can't be empty or repeated."),
      b("এক টেবিলের প্রাইমারি কী অন্য টেবিলে বসলে তাকে ফরেন কী বলে; এভাবেই টেবিলগুলো যুক্ত হয়।", "When one table's primary key appears in another table, it's a foreign key there; that's how tables are linked."),
      b("সম্পর্ক তিন রকম: এক-এক, এক-বহু, বহু-বহু।", "Relationships come in three kinds: one-to-one, one-to-many and many-to-many."),
      b("SELECT … FROM … WHERE … ORDER BY দিয়ে খোঁজা হয়; UPDATE আর DELETE-এ WHERE না দিলে পুরো টেবিল বদলে যায়।", "SELECT … FROM … WHERE … ORDER BY finds data; UPDATE and DELETE without WHERE change the whole table.")
    ],
    teacher: {
      flow: [
        {m: 10, t: b("প্রথম প্রশ্ন: হাজিরা খাতা বনাম ডেটাবেজ।", "First question: the paper register versus a database.")},
        {m: 20, t: b("ফিল্ড, রেকর্ড, টেবিল আর কী। কলেজের ভর্তি ফর্ম দেখিয়ে কোনটা কোন ফিল্ড, আলোচনা করুন।", "Fields, records, tables and keys. Use the college admission form to discuss which box is which field.")},
        {m: 15, t: b("সম্পর্কের ধরন আর বাছাই খেলা।", "Kinds of relationship and the sorting game.")},
        {m: 35, t: b("SQL কমান্ড, তারপর SQL ল্যাব জোড়ায়। প্রজেক্টরে একটা ভুল কোয়েরি চালিয়ে এরর বার্তা পড়ুন।", "SQL commands, then the SQL lab in pairs. Run a wrong query on the projector and read the error together.")},
        {m: 10, t: b("সর্টিং, ইনডেক্স আর নিরাপত্তা; WHERE ছাড়া UPDATE-এর বিপদ।", "Sorting, indexes and security; the danger of UPDATE without WHERE.")},
        {m: 30, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("মোবাইল ব্যাংকিং অ্যাপ কোন কোন টেবিলে কী কী তথ্য রাখে বলে তোমার মনে হয়?", "What tables and what information do you think a mobile banking app keeps?"),
        b("কলেজে একই নামের দুজন শিক্ষার্থী থাকলে নাম কেন প্রাইমারি কী হতে পারে না?", "If two students at the college share a name, why can't the name be the primary key?"),
        b("পাসওয়ার্ড ডেটাবেজে সরাসরি না রেখে এনক্রিপ্ট বা হ্যাশ করে রাখা হয় কেন?", "Why are passwords stored encrypted or hashed rather than as they are?")
      ],
      homework: b("তোমার কলেজের লাইব্রেরির জন্য তিনটি টেবিল নকশা করো: বই, সদস্য আর ধার। প্রতিটির ফিল্ড, প্রাইমারি কী আর ফরেন কী চিহ্নিত করো, আর সম্পর্কগুলোর ধরন লেখো।", "Design three tables for your college library: books, members and loans. Mark each table's fields, primary key and foreign keys, and name the relationships.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("খাতা না ডেটাবেজ?", "Paper register or database?"),
        p: b("অধ্যক্ষ জানতে চাইলেন: \"বিজ্ঞান বিভাগের কতজন GPA ৫ পেয়েছে, আর তাদের কতজন ঢাকার?\" অফিসে ১২০০ শিক্ষার্থীর তথ্য তিনটি মোটা খাতায় লেখা।", "The principal asked: \"How many science students got GPA 5, and how many of them are from Dhaka?\" The office keeps 1,200 students' details in three thick registers."),
        q: b("এই প্রশ্নের উত্তর দ্রুত আর নির্ভুলভাবে পেতে কী দরকার?", "What would get this answered quickly and correctly?"),
        opts: [
          {t: b("আরও দুজন কর্মী, যারা খাতা ভাগ করে গুনবেন", "Two more staff to split the registers and count"), s: 0,
            res: b("কাজ হবে, কিন্তু সময় লাগবে আর গোনায় ভুলের ঝুঁকি থাকবে। কাল আবার নতুন প্রশ্ন এলে আবার পুরোটা গুনতে হবে।", "It would work, but slowly and with counting mistakes. A new question tomorrow means counting it all again.")},
          {t: b("খাতাগুলো স্প্রেডশিটে তুলে রাখা", "Copy the registers into a spreadsheet"), s: 1,
            res: b("ভালো পদক্ষেপ, ফিল্টার দিয়ে উত্তর মিলবে। কিন্তু শিক্ষার্থী, ফল, ফি আলাদা ফাইলে থাকলে সেগুলো মেলানো কঠিন, আর একই তথ্য বারবার লিখতে হয়।", "A good step; filters would find the answer. But with students, results and fees in separate files they're hard to match, and the same details get typed again and again.")},
          {t: b("একটা ডেটাবেজ, যেখানে সম্পর্কিত টেবিল থেকে একটা প্রশ্ন লিখেই উত্তর মেলে", "A database, where one written question gets the answer from related tables"), s: 2,
            res: b("ঠিক। ডেটাবেজে তথ্য একবার রাখা হয়, টেবিলগুলো পরস্পর যুক্ত থাকে, আর SQL দিয়ে যেকোনো প্রশ্নের উত্তর কয়েক সেকেন্ডে বের হয়। আজ তুমি নিজেই এমন প্রশ্ন লিখবে।", "Right. A database stores each fact once, links the tables, and answers any question in seconds with SQL. Today you'll write questions like that yourself.")}
        ]},

      {id: "basics", type: "lesson", tag: b("মূল ধারণা", "Key ideas"),
        h: b("ফিল্ড, রেকর্ড, টেবিল", "Fields, records, tables"),
        mock: {type: "table", cols: ["roll", "name", "district", "gpa"], rows: [
          ["101", "Sadia", "Dhaka", "5.00"], ["102", "Rakib", "Khulna", "4.25"], ["103", "Tania", "Dhaka", "3.75"]]},
        terms: [
          [b("ডেটা ও তথ্য", "Data and information"), b("\"৫.০০\" একটা ডেটা; \"সাদিয়া GPA ৫ পেয়েছে\" হলো তথ্য", "\"5.00\" is data; \"Sadia got GPA 5\" is information")],
          [b("ফিল্ড", "Field"), b("একটা কলাম, যেমন name বা gpa। প্রতিটি ফিল্ডের একটা ডেটা টাইপ থাকে", "One column, such as name or gpa. Every field has a data type")],
          [b("রেকর্ড", "Record"), b("একটা সারি: একজন শিক্ষার্থীর সব তথ্য", "One row: all of one student's details")],
          [b("টেবিল", "Table"), b("একই ধরনের রেকর্ডের সমষ্টি", "A set of records of the same kind")],
          [b("ডেটাবেজ", "Database"), b("সম্পর্কিত টেবিলগুলোর সংগঠিত সমষ্টি", "An organised collection of related tables")],
          [b("DBMS", "DBMS"), b("ডেটাবেজ তৈরি, পরিচালনা আর প্রশ্নের উত্তর দেওয়ার সফটওয়্যার: MySQL, Oracle, SQL Server, MS Access", "Software to create, manage and query databases: MySQL, Oracle, SQL Server, MS Access")]
        ]},

      {id: "fieldSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("ফিল্ড, রেকর্ড না টেবিল?", "Field, record or table?"),
        buckets: [b("ফিল্ড", "Field"), b("রেকর্ড", "Record"), b("টেবিল", "Table")],
        items: [
          {t: b("সব শিক্ষার্থীর \"মোবাইল নম্বর\" কলাম", "The \"mobile number\" column for all students"), b: 0},
          {t: b("\"জন্মতারিখ\" কলাম", "The \"date of birth\" column"), b: 0},
          {t: b("রোল ১০৫-এর নাম, জেলা, গ্রুপ আর GPA একসাথে", "Roll 105's name, district, group and GPA together"), b: 1},
          {t: b("লাইব্রেরি থেকে একটা বই ধার নেওয়ার একটা হিসাব", "One entry for one book loan from the library"), b: 1},
          {t: b("কলেজের সব শিক্ষকের তথ্য", "Details of all the college's teachers"), b: 2},
          {t: b("সব পরীক্ষার ফলের তালিকা", "The list of all exam results"), b: 2}
        ]},

      {id: "keys", type: "lesson", tag: b("কী", "Keys"),
        h: b("কী দিয়ে চেনা, কী দিয়ে জোড়া", "Keys to identify and to link"),
        mock: {type: "code", file: "two tables", src: code("student                      result", "-------------------          ---------------------------", "roll (PK)  name              roll (FK)  subject  marks", "101        Sadia             101        ICT      92", "102        Rakib             101        Physics  88", "103        Tania             102        ICT      71")},
        terms: [
          [b("প্রাইমারি কী (PK)", "Primary key (PK)"), b("যে ফিল্ডের মান প্রতিটি রেকর্ডে আলাদা আর কখনো ফাঁকা নয়। student টেবিলে roll", "A field whose value is different in every record and never empty. In student, it's roll")],
          [b("ফরেন কী (FK)", "Foreign key (FK)"), b("অন্য টেবিলের প্রাইমারি কী, যা এই টেবিলে বসে সম্পর্ক তৈরি করে। result টেবিলের roll", "Another table's primary key, placed here to make a link. roll in result")],
          [b("কম্পোজিট কী", "Composite key"), b("একাধিক ফিল্ড মিলে প্রাইমারি কী। result-এ roll একা অনন্য নয়, কিন্তু roll + subject অনন্য", "Several fields together form the primary key. In result, roll alone isn't unique but roll + subject is")],
          [b("ক্যান্ডিডেট কী", "Candidate key"), b("যেসব ফিল্ড প্রাইমারি কী হওয়ার যোগ্য: roll, জন্মনিবন্ধন নম্বর", "Any field that could serve as the primary key: roll, birth registration number")]
        ]},

      {id: "pkChoice", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("কোনটা প্রাইমারি কী হবে?", "Which should be the primary key?"),
        p: b("কলেজের ভর্তি টেবিলে এই ফিল্ডগুলো আছে: নাম, বাবার নাম, মোবাইল নম্বর, জন্মনিবন্ধন নম্বর, জেলা।", "The college admission table has these fields: name, father's name, mobile number, birth registration number, district."),
        q: b("প্রাইমারি কী হিসেবে কোনটা সবচেয়ে উপযুক্ত?", "Which is the best choice for the primary key?"),
        opts: [
          {t: b("নাম", "Name"), s: 0, res: b("একই নামের একাধিক শিক্ষার্থী থাকতেই পারে। প্রাইমারি কী পুনরাবৃত্ত হতে পারে না।", "Several students can share a name. A primary key can't repeat.")},
          {t: b("মোবাইল নম্বর", "Mobile number"), s: 1, res: b("প্রায় অনন্য, কিন্তু দুই ভাইবোন একই অভিভাবকের নম্বর দিতে পারে, আর নম্বর বদলেও যায়।", "Nearly unique, but two siblings may give the same parent's number, and numbers change.")},
          {t: b("জন্মনিবন্ধন নম্বর", "Birth registration number"), s: 2, res: b("ঠিক। প্রতিজনের আলাদা, কখনো বদলায় না, আর ফাঁকা থাকে না। কলেজ চাইলে নিজের roll নম্বরও প্রাইমারি কী বানাতে পারে।", "Right. It's different for everyone, never changes and is never empty. The college could also use its own roll number.")}
        ]},

      {id: "rel", type: "lesson", tag: b("সম্পর্ক", "Relationships"),
        h: b("টেবিলগুলো কীভাবে যুক্ত", "How tables are linked"),
        mock: {type: "table", cols: [b("সম্পর্ক", "Relationship"), b("অর্থ", "Meaning"), b("উদাহরণ", "Example")], rows: [
          [b("এক-এক (১:১)", "One-to-one (1:1)"), b("একটা রেকর্ডের সাথে অন্য টেবিলের ঠিক একটা", "One record matches exactly one in the other table"), b("নাগরিক ও জাতীয় পরিচয়পত্র", "A citizen and their national ID card")],
          [b("এক-বহু (১:M)", "One-to-many (1:M)"), b("একটার সাথে অনেকগুলো", "One matches many"), b("এক শিক্ষার্থী, অনেক বিষয়ের ফল", "One student, results in many subjects")],
          [b("বহু-বহু (M:N)", "Many-to-many (M:N)"), b("দুই দিকেই অনেক", "Many on both sides"), b("শিক্ষার্থী ও ক্লাব: একজন অনেক ক্লাবে, এক ক্লাবে অনেকজন", "Students and clubs: one student, many clubs; one club, many students")]
        ]},
        box: {t: b("বহু-বহু সম্পর্ক সরাসরি রাখা যায় না। মাঝখানে একটা সংযোগ টেবিল লাগে, যেমন membership(roll, club_id)।", "A many-to-many relationship can't be stored directly. It needs a linking table in the middle, such as membership(roll, club_id).")}},

      {id: "relSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন সম্পর্ক?", "Which relationship?"),
        buckets: [b("এক-এক", "One-to-one"), b("এক-বহু", "One-to-many"), b("বহু-বহু", "Many-to-many")],
        items: [
          {t: b("দেশ আর তার রাজধানী", "A country and its capital city"), b: 0},
          {t: b("শিক্ষার্থী আর তার কলেজের পরিচয়পত্র", "A student and their college ID card"), b: 0},
          {t: b("একটা বিভাগ আর তার শিক্ষকেরা", "A department and its teachers"), b: 1},
          {t: b("একজন গ্রাহক আর তার মোবাইল ব্যাংকিং লেনদেনগুলো", "A customer and their mobile banking transactions"), b: 1},
          {t: b("শিক্ষক আর বিষয়: একজন কয়েকটা পড়ান, একটা বিষয় কয়েকজন পড়ান", "Teachers and subjects: one teaches several, a subject has several teachers"), b: 2},
          {t: b("বই আর লেখক", "Books and authors"), b: 2}
        ]},

      {id: "sql", type: "lesson", tag: b("SQL", "SQL"),
        h: b("ডেটাবেজের সাথে কথা বলার ভাষা", "The language for talking to a database"),
        p: b("SQL (Structured Query Language) দিয়ে টেবিল বানানো, ডেটা রাখা আর প্রশ্ন করা হয়। তুমি বলো কী চাই, কীভাবে খুঁজতে হবে তা DBMS নিজেই ঠিক করে।", "SQL (Structured Query Language) creates tables, stores data and asks questions. You say what you want, and the DBMS works out how to find it."),
        mock: {type: "code", file: "college.sql", src: code("-- DDL: build the structure", "CREATE TABLE student (", "  roll     INT PRIMARY KEY,", "  name     VARCHAR(40),", "  district VARCHAR(20),", "  gpa      DECIMAL(3,2)", ");", "", "-- DML: work with the data", "INSERT INTO student VALUES (101, 'Sadia', 'Dhaka', 5.00);", "SELECT name, gpa FROM student WHERE gpa >= 4.5 ORDER BY gpa DESC;", "UPDATE student SET district = 'Gazipur' WHERE roll = 101;", "DELETE FROM student WHERE roll = 103;")},
        terms: [
          [b("DDL", "DDL"), b("কাঠামো তৈরি ও বদল: CREATE, ALTER, DROP", "Creates and changes structure: CREATE, ALTER, DROP")],
          [b("DML", "DML"), b("ডেটা নিয়ে কাজ: INSERT, SELECT, UPDATE, DELETE", "Works with data: INSERT, SELECT, UPDATE, DELETE")],
          ["WHERE", b("কোন রেকর্ডগুলো নেবে তার শর্ত; AND, OR, LIKE দিয়ে জোড়া যায়", "The condition for which records to take; combine with AND, OR, LIKE")],
          ["ORDER BY", b("ফল সাজানো; ASC ছোট থেকে বড়, DESC বড় থেকে ছোট", "Sorts the result; ASC smallest first, DESC largest first")]
        ]},

      {id: "sqlLab", type: "lab", lab: "sql", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("নিজের হাতে SQL", "SQL by hand"),
        tnote: b("ইচ্ছে করে একটা ভুল লিখুন, যেমন 'Dhaka'-র বদলে \"Dhaka\" বা gpaa। এরর বার্তা পড়ে ভুল ধরা শেখান।", "Make a deliberate mistake, like \"Dhaka\" instead of 'Dhaka', or gpaa. Teach students to read the error and fix it.")},

      {id: "sqlMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("এসকিউএল কমান্ডের জোড়া মেলাও", "Match the SQL commands"),
        how: b("প্রতিটা এসকিউএল কমান্ডের সাথে তার কাজ মেলাও।", "Match each SQL command to what it does."),
        pairs: [
          ["SELECT", b("টেবিল থেকে তথ্য দেখা", "Read data from a table")],
          ["INSERT INTO", b("নতুন রেকর্ড যোগ", "Add a new record")],
          ["UPDATE", b("রেকর্ডের মান বদলানো", "Change a record's values")],
          ["DELETE", b("রেকর্ড মুছে ফেলা", "Remove records")],
          ["CREATE TABLE", b("নতুন টেবিল তৈরি", "Make a new table")],
          ["ORDER BY", b("ফলাফল সাজানো", "Sort the results")]
        ]},

      {id: "index", type: "lesson", tag: b("সর্টিং, ইনডেক্স, নিরাপত্তা", "Sorting, indexes, security"),
        h: b("দ্রুত খোঁজা আর নিরাপদে রাখা", "Finding fast and keeping safe"),
        terms: [
          [b("সর্টিং", "Sorting"), b("রেকর্ডগুলোকে কোনো ফিল্ড ধরে আসলেই নতুন ক্রমে সাজানো", "Physically rearranges the records by a field")],
          [b("ইনডেক্সিং", "Indexing"), b("মূল ক্রম না বদলে আলাদা একটা সূচি তৈরি, বইয়ের পেছনের নির্ঘণ্টের মতো। খোঁজা অনেক দ্রুত হয়", "Builds a separate index without changing the original order, like the index at the back of a book. Searching gets much faster")],
          [b("ডেটা ইন্টেগ্রিটি", "Data integrity"), b("ডেটা যেন সঠিক ও সামঞ্জস্যপূর্ণ থাকে: যেমন ফলের টেবিলে এমন roll থাকবে না যার শিক্ষার্থী নেই", "Keeping data correct and consistent: for example, no result for a roll that has no student")],
          [b("নিরাপত্তা", "Security"), b("পাসওয়ার্ড, ব্যবহারকারীভিত্তিক অনুমতি, এনক্রিপশন আর নিয়মিত ব্যাকআপ", "Passwords, per-user permissions, encryption and regular backups")],
          [b("এনক্রিপশন", "Encryption"), b("ডেটাকে সংকেতে রূপান্তর, যাতে চাবি ছাড়া কেউ পড়তে না পারে", "Turning data into code so no one can read it without the key")]
        ]},

      {id: "noWhere", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("এক লাইনের ভুল", "A one-line mistake"),
        p: b("রাকিব রোল ১০২-এর জেলা ঠিক করতে লিখল এই কমান্ড, আর তাড়াহুড়োয় WHERE অংশটা লিখতে ভুলে গেল।", "Rakib wanted to fix roll 102's district, wrote this command, and in a hurry forgot the WHERE part."),
        mock: {type: "code", file: "fix.sql", src: "UPDATE student SET district = 'Jessore';"},
        q: b("কী ঘটবে?", "What happens?"),
        opts: [
          {t: b("এরর দেখাবে, কারণ WHERE বাধ্যতামূলক", "An error, because WHERE is required"), s: 0, res: b("WHERE ঐচ্ছিক। কমান্ডটা কোনো আপত্তি ছাড়াই চলবে, আর সেটাই বিপদ।", "WHERE is optional. The command runs without complaint, and that's the danger.")},
          {t: b("শুধু প্রথম রেকর্ডের জেলা বদলাবে", "Only the first record's district changes"), s: 0, res: b("SQL \"প্রথম\" বলে কিছু ধরে নেয় না। শর্ত না থাকলে সব রেকর্ডে প্রযোজ্য।", "SQL doesn't assume \"the first\". With no condition, it applies to every record.")},
          {t: b("টেবিলের সব শিক্ষার্থীর জেলা Jessore হয়ে যাবে", "Every student's district becomes Jessore"), s: 2, res: b("ঠিক। তাই UPDATE বা DELETE চালানোর আগে একই WHERE দিয়ে একটা SELECT চালিয়ে দেখে নেওয়া ভালো অভ্যাস, আর নিয়মিত ব্যাকআপ রাখা জরুরি।", "Right. That's why it's good practice to run a SELECT with the same WHERE before any UPDATE or DELETE, and to keep regular backups.")}
        ]},

      {id: "build", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("একটা ডেটাবেজ তৈরির ধাপ", "Steps to build a database"),
        p: b("কলেজের লাইব্রেরির জন্য ডেটাবেজ বানাবে। ধাপগুলো সাজাও।", "You're building a database for the college library. Put the steps in order."),
        steps: [
          b("লাইব্রেরি কী কী তথ্য রাখতে চায়, জেনে নেওয়া", "Find out what the library needs to keep"),
          b("টেবিল আর প্রতিটির ফিল্ড নকশা করা", "Design the tables and their fields"),
          b("প্রতিটি টেবিলের প্রাইমারি কী ঠিক করা", "Choose each table's primary key"),
          b("ফরেন কী দিয়ে টেবিলের সম্পর্ক তৈরি", "Link the tables with foreign keys"),
          b("CREATE TABLE দিয়ে টেবিল তৈরি", "Create the tables with CREATE TABLE"),
          b("INSERT দিয়ে ডেটা যোগ", "Add data with INSERT"),
          b("SELECT দিয়ে প্রশ্ন করে যাচাই", "Check it by asking questions with SELECT")],
        after: b("নকশা ঠিক থাকলে পরে টেবিল বদলাতে কম হয়। তাই প্রথম চারটি ধাপ কাগজে করাই ভালো।", "A sound design means fewer table changes later. So the first four steps are best done on paper.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("টেবিলের একটা সারিকে কী বলে?", "What is one row of a table called?"),
            o: [b("ফিল্ড", "Field"), b("রেকর্ড", "Record"), b("ফাইল", "File"), b("কী", "Key")], a: 1, why: b("কলাম ফিল্ড, সারি রেকর্ড।", "Columns are fields, rows are records.")},
          {q: b("কোনটি DBMS সফটওয়্যার নয়?", "Which is not DBMS software?"),
            o: ["MySQL", "Oracle", "MS Access", "MS Paint"], a: 3, why: b("Paint ছবি আঁকার সফটওয়্যার।", "Paint is a drawing program.")},
          {q: b("প্রাইমারি কী-এর মান—", "A primary key's value:"),
            o: [b("ফাঁকা থাকতে পারে", "can be empty"), b("পুনরাবৃত্ত হতে পারে", "can repeat"), b("অনন্য ও ফাঁকা নয়", "is unique and not empty"), b("সবসময় নাম", "is always a name")], a: 2, why: b("প্রতিটি রেকর্ডকে আলাদা করে চেনাতে হবে।", "It must identify every record uniquely.")},
          {q: b("একাধিক ফিল্ড মিলে তৈরি প্রাইমারি কী-কে কী বলে?", "What is a primary key made of several fields called?"),
            o: [b("ফরেন কী", "Foreign key"), b("কম্পোজিট কী", "Composite key"), b("ক্যান্ডিডেট কী", "Candidate key"), b("সুপার কী", "Super key")], a: 1, why: b("কম্পোজিট মানে মিশ্র।", "Composite means made of parts.")},
          {q: b("একজন শিক্ষক আর তার পড়ানো অনেক ক্লাসের সম্পর্ক কোনটি?", "A teacher and the many classes they teach is:"),
            o: [b("এক-এক", "One-to-one"), b("এক-বহু", "One-to-many"), b("বহু-এক", "Many-to-one"), b("বহু-বহু", "Many-to-many")], a: 1, why: b("একজন শিক্ষক, অনেক ক্লাস।", "One teacher, many classes.")},
          {q: b("কোনটি DDL কমান্ড?", "Which is a DDL command?"),
            o: ["SELECT", "INSERT", "CREATE", "UPDATE"], a: 2, why: b("CREATE কাঠামো বানায়।", "CREATE builds structure.")},
          {q: b("gpa অনুযায়ী বড় থেকে ছোট সাজাতে কোনটি?", "Which sorts by gpa, highest first?"),
            o: ["ORDER BY gpa", "ORDER BY gpa DESC", "SORT gpa DOWN", "GROUP BY gpa"], a: 1, why: b("DESC মানে descending।", "DESC means descending.")},
          {q: b("name LIKE 'R%' কোন নামগুলো খুঁজবে?", "Which names does name LIKE 'R%' find?"),
            o: [b("R দিয়ে শেষ", "Ending in R"), b("R দিয়ে শুরু", "Starting with R"), b("ঠিক R", "Exactly R"), b("R ছাড়া সব", "All except R")], a: 1, why: b("% মানে যেকোনো অক্ষর, যতগুলোই হোক।", "% means any characters, any number of them.")},
          {q: b("ইনডেক্সিং সম্পর্কে—", "About indexing:"),
            st: [b("খোঁজার গতি বাড়ায়", "it speeds up searching"), b("মূল রেকর্ডের ক্রম বদলে দেয়", "it changes the original order of records"), b("আলাদা একটা সূচি তৈরি করে", "it builds a separate index")],
            o: I2, a: 1, why: b("মূল ক্রম বদলায় সর্টিং, ইনডেক্সিং নয়।", "Sorting changes the original order, indexing doesn't.")},
          {q: b("ডেটাবেজ নিরাপত্তার জন্য—", "For database security:"),
            st: [b("এনক্রিপশন", "encryption"), b("ব্যবহারকারীভিত্তিক অনুমতি", "per-user permissions"), b("নিয়মিত ব্যাকআপ", "regular backups")],
            o: I2, a: 3, why: b("তিনটিই কাজে লাগে।", "All three help.")}
        ],
        tnote: b("LIKE আর ORDER BY-এর প্রশ্নগুলো SQL ল্যাবে চালিয়ে মিলিয়ে দেখা যায়।", "The LIKE and ORDER BY questions can be checked in the SQL lab.")},

      {id: "cq", type: "cq", h: b("ফারিহার ফলাফল ডেটাবেজ", "Fariha's results database"),
        stem: [b("ফারিহা কলেজের ফল রাখার জন্য দুটি টেবিল তৈরি করেছে।", "Fariha made two tables to keep the college's results."),
          b("student(roll, name, district) এবং result(roll, subject, marks)। result টেবিলে একজন শিক্ষার্থীর প্রতিটি বিষয়ের জন্য আলাদা রেকর্ড আছে।", "student(roll, name, district) and result(roll, subject, marks). The result table has a separate record for each subject a student takes.")],
        code: code("student                       result", "roll  name    district        roll  subject  marks", "201   Fariha  Bogura          201   ICT      94", "202   Imran   Dhaka           201   Bangla   81", "                              202   ICT      67"),
        parts: [
          {lv: "k", m: 1, q: b("DBMS কী?", "What is a DBMS?"),
            ans: b("ডেটাবেজ তৈরি, সংরক্ষণ, হালনাগাদ ও প্রয়োজনমতো তথ্য খুঁজে বের করার জন্য ব্যবহৃত সফটওয়্যারকে DBMS (ডেটাবেজ ম্যানেজমেন্ট সিস্টেম) বলে।", "A DBMS (database management system) is software used to create, store, update and retrieve data in a database.")},
          {lv: "u", m: 2, q: b("\"ইনডেক্সিং করলে খোঁজা দ্রুত হয়\" ব্যাখ্যা করো।", "Explain \"indexing makes searching faster\"."),
            ans: b("ইনডেক্সিং কোনো ফিল্ডের মানগুলো ক্রমানুসারে সাজিয়ে আলাদা সূচি তৈরি করে, প্রতিটির পাশে মূল রেকর্ডের অবস্থান থাকে। খোঁজার সময় DBMS পুরো টেবিল না ঘেঁটে সূচিতে দেখে সরাসরি রেকর্ডে চলে যায়, বইয়ের নির্ঘণ্ট দেখে পাতা খোঁজার মতো।", "Indexing builds a separate sorted list of a field's values, each pointing to the record's position. When searching, the DBMS checks the index and jumps straight to the record instead of reading the whole table, like using a book's index to find a page."),
            pts: [b("আলাদা সূচি তৈরি", "A separate index is built"), b("পুরো টেবিল না ঘেঁটে সরাসরি রেকর্ডে যাওয়া", "Goes straight to the record without reading the whole table")]},
          {lv: "a", m: 3, q: b("ICT-তে ৮০ বা তার বেশি পাওয়া শিক্ষার্থীদের roll ও marks বেশি থেকে কম ক্রমে দেখানোর SQL লেখো।", "Write SQL to show the roll and marks of students who got 80 or more in ICT, highest marks first."),
            ans: b("result টেবিল থেকে subject = 'ICT' এবং marks >= 80 শর্তে roll ও marks নিয়ে marks অনুযায়ী DESC ক্রমে সাজাতে হবে। এই উদ্দীপকে ফল আসবে শুধু 201, 94।", "From result, take roll and marks where subject = 'ICT' and marks >= 80, sorted by marks DESC. With the stem's data, the only row is 201, 94."),
            code: "SELECT roll, marks\nFROM result\nWHERE subject = 'ICT' AND marks >= 80\nORDER BY marks DESC;",
            pts: [b("SELECT আর FROM ঠিক", "Correct SELECT and FROM"), b("দুটি শর্ত AND দিয়ে", "Both conditions joined with AND"), b("ORDER BY marks DESC", "ORDER BY marks DESC")]},
          {lv: "h", m: 4, q: b("টেবিল দুটির প্রাইমারি কী, ফরেন কী ও সম্পর্ক বিশ্লেষণ করো।", "Analyse the primary keys, foreign key and relationship of the two tables."),
            ans: [b("student টেবিলে roll প্রতিটি শিক্ষার্থীর জন্য আলাদা, তাই এটি প্রাইমারি কী। result টেবিলে roll পুনরাবৃত্ত হয় (201 দুবার), তাই একা প্রাইমারি কী হতে পারে না; roll + subject মিলে প্রতিটি রেকর্ড অনন্য, তাই এটি কম্পোজিট প্রাইমারি কী।", "In student, roll is different for every student, so it's the primary key. In result, roll repeats (201 twice), so it can't be the primary key alone; roll + subject together are unique, so they form a composite primary key."),
              b("result টেবিলের roll আসলে student টেবিলের প্রাইমারি কী, তাই এখানে এটি ফরেন কী। একজন শিক্ষার্থীর অনেক বিষয়ের ফল থাকে, কিন্তু প্রতিটি ফল একজন শিক্ষার্থীর, তাই student থেকে result-এ সম্পর্কটি এক-বহু (১:M)। ফরেন কী থাকায় এমন roll-এর ফল যোগ করা যাবে না যার শিক্ষার্থী নেই, ফলে ডেটা ইন্টেগ্রিটি বজায় থাকে।", "roll in result is student's primary key, so it's a foreign key there. One student has results in many subjects, but each result belongs to one student, so student to result is one-to-many (1:M). The foreign key also stops results being added for a roll with no student, which keeps data integrity.")],
            pts: [b("student-এর প্রাইমারি কী", "student's primary key"), b("result-এর কম্পোজিট কী ও যুক্তি", "result's composite key and why"), b("ফরেন কী চিহ্নিত", "Foreign key identified"), b("এক-বহু সম্পর্ক ও ইন্টেগ্রিটি", "One-to-many relationship and integrity")]}
        ],
        tnote: b("প্রয়োগ অংশের SQL ল্যাবের student টেবিলে খাটে না, কারণ সেখানে result টেবিল নেই। শিক্ষার্থীরা খাতায় ফল মিলিয়ে দেখুক।", "The application SQL won't run in the lab, which has no result table. Have students check the output on paper.")},

      {id: "end", type: "end"}
    ]
  };
})();
