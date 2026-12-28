/* Class 9-10, Chapter 4: Writing and accounts (word processing and spreadsheets).
   2027 additions (reading graphs carefully, writing a report from data) built from news reports of the book's plan; check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["910-4"] = {
    cls: "910", n: 4, mins: 105,
    title: b("আমার লেখালেখি ও হিসাব", "My writing and accounts"),
    blurb: b("প্রেসে গিয়ে বাংলা লেখা কেন হিজিবিজি হয়ে যায়, লোডশেডিংয়ে তিন পাতা হারানো কীভাবে ঠেকাবে, আর একটা সূত্র লিখে পুরো ক্লাসের ফলাফল কীভাবে বের করবে।", "Why Bangla text turns to gibberish at the print shop, how to stop a power cut eating three pages, and how one formula works out a whole class's results."),
    outcomes: [
      b("ওয়ার্ড প্রসেসর দিয়ে ডকুমেন্ট তৈরি, সংরক্ষণ আর সম্পাদনা করতে পারবে", "Create, save and edit a document in a word processor"),
      b("ইউনিকোডে বাংলা লেখার সুবিধা ব্যাখ্যা করতে পারবে", "Explain why Bangla should be typed in Unicode"),
      b("অক্ষর, অনুচ্ছেদ আর পাতা সাজাতে পারবে", "Format characters, paragraphs and pages"),
      b("স্প্রেডশিটের সারি, কলাম, সেল ও সেল ঠিকানা চিনতে পারবে", "Identify rows, columns, cells and cell addresses in a spreadsheet"),
      b("সূত্র আর SUM, AVERAGE, MAX, MIN, IF ফাংশন ব্যবহার করে হিসাব করতে পারবে", "Calculate with formulas and the SUM, AVERAGE, MAX, MIN and IF functions"),
      b("সূত্র কপি করলে রেফারেন্স কীভাবে বদলায়, বুঝিয়ে বলতে পারবে", "Explain how references change when a formula is copied"),
      b("তথ্যের ধরন দেখে উপযুক্ত চার্ট বাছাই করতে পারবে", "Choose a suitable chart for the data"),
      b("বিভ্রান্তিকর চার্ট চিনতে পারবে", "Spot a misleading chart"),
      b("জরিপের তথ্য থেকে সারণি ও চার্টসহ প্রতিবেদন লিখতে পারবে", "Write a report from survey data with tables and charts")
    ],
    summary: [
      b("ওয়ার্ড প্রসেসর হলো লেখা তৈরি, সাজানো, সংরক্ষণ আর প্রিন্টের সফটওয়্যার। যেমন MS Word, LibreOffice Writer, Google Docs।", "A word processor is software for writing, formatting, saving and printing text, such as MS Word, LibreOffice Writer or Google Docs."),
      b("ইউনিকোডে লেখা বাংলা যেকোনো কম্পিউটার, ফোন বা ওয়েবসাইটে ঠিকঠাক দেখায়। অভ্র বা বিজয়ের ইউনিকোড অংশ দিয়ে এভাবে লেখা যায়।", "Bangla typed in Unicode shows correctly on any computer, phone or website. Avro, or Bijoy's Unicode mode, types it this way."),
      b("কাজ শুরু করেই নাম দিয়ে সেভ করো, তারপর একটু পরপর Ctrl+S চাপো।", "Save with a name as soon as you start, then press Ctrl+S every few minutes."),
      b("স্প্রেডশিটে কলাম অক্ষরে (A, B, C) আর সারি সংখ্যায় (১, ২, ৩) চেনা হয়। দুটো মিলে সেল ঠিকানা, যেমন C4।", "In a spreadsheet, columns are letters (A, B, C) and rows are numbers (1, 2, 3). Together they give a cell address such as C4."),
      b("সূত্র সবসময় = দিয়ে শুরু হয়। হাতে হিসাব করে সংখ্যা না বসিয়ে সূত্র লিখলে নম্বর বদলালে ফলও নিজে থেকে বদলায়।", "A formula always starts with =. Use formulas instead of typing answers, so results update when the numbers change."),
      b("সূত্র নিচে কপি করলে সারির নম্বর নিজে থেকে বদলায় (আপেক্ষিক রেফারেন্স)। $ চিহ্ন দিলে ঠিকানা আটকে থাকে (পরম রেফারেন্স)।", "Copy a formula down and its row numbers change by themselves (relative reference). A $ sign locks the address (absolute reference)."),
      b("তুলনায় কলাম চার্ট, সময়ের সাথে পরিবর্তনে লাইন চার্ট, আর পুরোটার ভাগ দেখাতে পাই চার্ট।", "Column charts compare, line charts show change over time, and pie charts show the parts of a whole."),
      b("বার চার্টের খাড়া অক্ষ ০ থেকে শুরু করতে হয়, নইলে ছোট পার্থক্য বড় দেখায়।", "A bar chart's vertical axis should start at 0, or small differences look big."),
      b("প্রতিবেদনের অংশ: শিরোনাম, ভূমিকা, পদ্ধতি, ফলাফল (সারণি ও চার্ট), উপসংহার ও সুপারিশ।", "The parts of a report: title, introduction, method, findings (tables and charts), conclusion and recommendation.")
    ],
    teacher: {
      flow: [
        {m: 5, t: b("প্রেসে হিজিবিজি হয়ে যাওয়া বাংলার ঘটনা দিয়ে শুরু। কেউ এমন দেখেছে কি না জিজ্ঞেস করুন।", "Open with the Bangla that turned to gibberish at the press. Ask who has seen this happen.")},
        {m: 15, t: b("ওয়ার্ড প্রসেসর, ইউনিকোড আর বাংলা টাইপিং। সম্ভব হলে প্রজেক্টরে অভ্রতে \"ami\" লিখে দেখান।", "Word processors, Unicode and Bangla typing. If you can, type \"ami\" in Avro on the projector.")},
        {m: 15, t: b("নোটিশ বানানোর ধাপ, ফরম্যাটিং আর বাছাই খেলা।", "Steps to make a notice, formatting and the sorting game.")},
        {m: 10, t: b("লোডশেডিংয়ের ঘটনা আর জরুরি শর্টকাট।", "The power cut situation and the key shortcuts.")},
        {m: 25, t: b("স্প্রেডশিট, সূত্র আর ফলাফলের খাতার ল্যাব। জোড়ায় জোড়ায় করান, এক জন লিখবে, অন্য জন যাচাই করবে।", "Spreadsheets, formulas and the result-sheet lab. Pair students: one types, the other checks.")},
        {m: 5, t: b("চার্ট বাছাই খেলা।", "The chart sorting game.")},
        {m: 15, t: b("চার্টের ফাঁকি আর প্রতিবেদন লেখা: চালের দামের চার্টটা প্রজেক্টরে দেখিয়ে ভোট নিন। তারপর ক্লাসের ছোট একটা জরিপ (কে কীভাবে স্কুলে আসে) নিয়ে প্রতিবেদনের অংশগুলো বোর্ডে সাজান। বাড়ির কাজ হিসেবে পুরো প্রতিবেদনটা লিখতে দিন।", "Chart tricks and report writing: show the rice price chart on the projector and take a vote. Then run a quick class survey (how everyone gets to school) and lay out the report parts on the board. Set the full report as homework.")},
        {m: 15, t: b("বহুনির্বাচনি প্রশ্ন একসাথে, সৃজনশীল প্রশ্ন বাড়ির কাজ।", "MCQs together; the creative question as homework.")}
      ],
      discuss: [
        b("দোকানদার বা বাবা-মা মাসের খরচের হিসাব কীভাবে রাখেন? স্প্রেডশিটে রাখলে কী সুবিধা হতো?", "How does a shopkeeper or your family keep track of monthly spending? What would a spreadsheet make easier?"),
        b("খাতায় হাতে লেখা আর কম্পিউটারে লেখা, কোনটা কখন ভালো?", "Handwriting or typing: which is better, and when?"),
        b("একটা ভুল সূত্র পুরো ক্লাসের ফলাফলে কী গোলমাল করতে পারে? কীভাবে ধরবে?", "What trouble could one wrong formula cause in a whole class's results? How would you catch it?")
      ],
      homework: b("নিজের পরিবারের এক সপ্তাহের বাজার খরচের একটা স্প্রেডশিট বানাও: জিনিসের নাম, পরিমাণ, দাম আর SUM দিয়ে মোট। পারলে একটা কলাম চার্টও যোগ করো।", "Make a spreadsheet of your family's shopping for one week: item, quantity, price and a SUM total. Add a column chart if you can.")
    },
    screens: [
      {id: "press", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("প্রেসে গিয়ে লেখা হিজিবিজি", "Gibberish at the print shop"),
        p: b("স্কুলের দেয়ালপত্রিকার জন্য তাসনিম বাসার পুরোনো কম্পিউটারে একটা কবিতা টাইপ করে পেনড্রাইভে প্রেসে পাঠাল। একটু পরে প্রেস থেকে মেসেজ এল।", "Tasnim typed a poem for the school wall magazine on the old computer at home and sent it to the print shop on a pen drive. Soon a message came back."),
        mock: {type: "sms", from: b("মুদ্রণ প্রেস", "Print shop"), sub: b("মোবাইল", "Mobile"), msgs: [
          {t: b("আপু, আপনার ফাইল খুললে এমন দেখাচ্ছে: \"Avgvi ¯^cœ\"। কী ফন্টে লিখেছেন?", "Your file opens like this: \"Avgvi ¯^cœ\". Which font did you use?"), time: "৪:১০"}]},
        q: b("এরপর থেকে তাসনিম কী করলে আর এমন হবে না?", "What should Tasnim do so this never happens again?"),
        opts: [
          {t: b("লেখার একটা ছবি তুলে পাঠাবে", "Send a photo of the text"), s: 0,
            res: b("ছবি থেকে প্রেস লেখা সম্পাদনা করতে পারবে না, ছাপাও ঝাপসা হতে পারে।", "The shop can't edit text in a photo, and the print may come out blurry.")},
          {t: b("PDF বানিয়ে পাঠাবে", "Send a PDF"), s: 1,
            res: b("ছাপার জন্য PDF বেশ কাজের, ফন্ট ঠিক থাকে। কিন্তু প্রেস কোনো বানান ঠিক করতে চাইলে মুশকিলে পড়বে। আসল সমস্যাটা থেকেই যায়।", "A PDF works well for printing and keeps the font. But if the shop needs to fix a spelling, it's stuck. The real problem is still there.")},
          {t: b("ইউনিকোড ফন্টে লিখবে, যেমন অভ্র দিয়ে নিকস বা কালপুরুষ ফন্টে", "Type in a Unicode font, for example with Avro in Nikosh or Kalpurush"), s: 2,
            res: b("একদম ঠিক। পুরোনো ASCII ফন্টে (যেমন SutonnyMJ) বাংলা আসলে ইংরেজি অক্ষরের ছদ্মবেশে থাকে, তাই ফন্ট না থাকলে \"Avgvi\" দেখায়। ইউনিকোডে লেখা যেকোনো যন্ত্রে ঠিক থাকে।", "Exactly. In old ASCII fonts such as SutonnyMJ, Bangla is really English letters in disguise, so without the font you see \"Avgvi\". Unicode text works on any device.")}
        ],
        tnote: b("ক্লাসে জিজ্ঞেস করুন, কারো এমন অভিজ্ঞতা হয়েছে কি না। কোচিং বা অফিসের কাগজে অনেকেই দেখেছে।", "Ask whether anyone has had this happen. Many have seen it on coaching or office papers.")},

      {id: "wp", type: "lesson", tag: b("ওয়ার্ড প্রসেসর", "Word processors"),
        h: b("কাগজ-কলম থেকে ওয়ার্ড প্রসেসর", "From pen and paper to a word processor"),
        p: b("হাতে লেখায় একটা লাইন বাদ পড়লে পুরো পাতা আবার লিখতে হয়। ওয়ার্ড প্রসেসরে লেখা যোগ, বাদ, সরানো সবই সহজ, আর একই লেখা যতবার খুশি প্রিন্ট করা যায়।", "In handwriting, one missed line means rewriting the page. In a word processor you can add, remove and move text easily, and print the same text as many times as you like."),
        terms: [
          [b("ডকুমেন্ট", "Document"), b("ওয়ার্ড প্রসেসরে তৈরি লেখার ফাইল। যেমন: notice.docx", "A file written in a word processor, such as notice.docx")],
          [b("কার্সর", "Cursor"), b("পর্দায় জ্বলা-নেভা দাগ। পরের অক্ষর ঠিক এখানেই বসবে।", "The blinking line on screen. The next letter appears exactly here.")],
          [b("ফন্ট", "Font"), b("অক্ষরের নকশা। যেমন নিকস, কালপুরুষ, Arial।", "The design of the letters, such as Nikosh, Kalpurush or Arial.")],
          [b("সংরক্ষণ (সেভ)", "Save"), b("লেখাটা ফাইল আকারে ডিস্কে রাখা, যাতে পরে আবার খোলা যায়।", "Keeping the text as a file on disk so you can open it again later.")]
        ],
        pts: [
          b("জনপ্রিয় ওয়ার্ড প্রসেসর: MS Word, LibreOffice Writer (বিনা মূল্যে), Google Docs (ব্রাউজারে চলে)", "Popular word processors: MS Word, LibreOffice Writer (free) and Google Docs (runs in a browser)"),
          b("বানান যাচাই, খোঁজা ও বদলানো (Find & Replace), ছবি আর সারণি যোগ করা যায়", "They can check spelling, find and replace, and add pictures and tables"),
          b("চিঠি, দরখাস্ত, নোটিশ, প্রতিবেদন, জীবনবৃত্তান্ত সবই এতে তৈরি হয়", "Letters, applications, notices, reports and CVs are all made this way")
        ]},

      {id: "bangla", type: "lesson", tag: b("বাংলা লেখা", "Typing Bangla"),
        h: b("কম্পিউটারে বাংলা লিখবে কীভাবে", "How to type Bangla on a computer"),
        p: b("কি-বোর্ডে তো বাংলা অক্ষর নেই। তাই একটা বাংলা লেখার সফটওয়্যার লাগে, যা ইংরেজি চাবির চাপকে বাংলা অক্ষরে বদলে দেয়।", "A keyboard has no Bangla letters on it. So you need Bangla typing software that turns English key presses into Bangla letters."),
        mock: {type: "table", cols: [b("পদ্ধতি", "Method"), b("কীভাবে কাজ করে", "How it works"), b("উদাহরণ", "Example")], rows: [
          [b("ফোনেটিক (অভ্র)", "Phonetic (Avro)"), b("উচ্চারণ অনুযায়ী ইংরেজিতে লেখো, বাংলা হয়ে যাবে", "Type the sound in English letters and it becomes Bangla"), "ami → আমি"],
          [b("নির্দিষ্ট লেআউট (বিজয়, ইউনিবিজয়)", "Fixed layout (Bijoy, UniBijoy)"), b("প্রতিটি চাবিতে নির্দিষ্ট বাংলা অক্ষর। মুখস্থ হলে দ্রুত লেখা যায়", "Each key holds a fixed Bangla letter. Fast once you learn it"), b("j → ক", "j → ক")],
          [b("মোবাইলের কি-বোর্ড", "Phone keyboard"), b("Gboard বা রিদমিকে বাংলা যোগ করে লেখা", "Add Bangla to Gboard or Ridmik and type"), b("বাংলা লেআউট বা ফোনেটিক", "Bangla layout or phonetic")]
        ]},
        p2: b("আসল কথা হলো **ইউনিকোড**। ইউনিকোড এমন একটা মান, যেখানে পৃথিবীর প্রায় সব ভাষার প্রতিটি অক্ষরের নিজস্ব নম্বর আছে। তাই ইউনিকোডে লেখা বাংলা ফোন, কম্পিউটার, ওয়েবসাইট, ফেসবুক সবখানে একই রকম দেখায়।", "The key idea is **Unicode**: a standard that gives every letter of almost every language its own number. So Bangla typed in Unicode looks the same on phones, computers, websites and Facebook."),
        terms: [
          [b("ইউনিকোড ফন্ট", "Unicode fonts"), b("নিকস, কালপুরুষ, সোলায়মানলিপি, সিয়াম রূপালী", "Nikosh, Kalpurush, SolaimanLipi, Siyam Rupali")],
          [b("পুরোনো ASCII ফন্ট", "Old ASCII fonts"), b("SutonnyMJ ইত্যাদি। ফন্ট না থাকা যন্ত্রে হিজিবিজি দেখায়", "SutonnyMJ and others. They turn to gibberish on devices without the font")]
        ],
        box: {t: b("নতুন কিছু লিখলে ইউনিকোডেই লেখো। ইন্টারনেটে খোঁজা, কপি করা, অন্য কাউকে পাঠানো সবই তাতে সহজ হয়।", "Type anything new in Unicode. Searching, copying and sending it to others all become easy.")},
        tnote: b("সম্ভব হলে প্রজেক্টরে অভ্র খুলে কয়েকজনকে নিজের নাম লিখতে দিন। বিজয় লেআউট যারা জানে, তাদের দিয়েও একবার দেখান।", "If you can, open Avro on the projector and let a few students type their names. Let anyone who knows the Bijoy layout show it too.")},

      {id: "notice", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("ক্লাসের নোটিশ বানাও", "Make a class notice"),
        p: b("ক্লাস ক্যাপ্টেন হিসেবে তোমাকে বিজ্ঞান মেলার একটা নোটিশ বানিয়ে প্রিন্ট করতে হবে। ধাপগুলো ঠিক ক্রমে সাজাও।", "As class captain, you must make and print a science fair notice. Put the steps in the right order."),
        steps: [
          b("নতুন ডকুমেন্ট খুলে সঙ্গে সঙ্গে নাম দিয়ে সেভ", "Open a new document and save it with a name straight away"),
          b("নোটিশের লেখা টাইপ", "Type the notice"),
          b("বানান যাচাই আর ভুল ঠিক", "Check and fix the spelling"),
          b("শিরোনাম বড়, মোটা আর মাঝখানে", "Make the heading big, bold and centred"),
          b("পাতার মাপ A4 আর মার্জিন ঠিক", "Set the page to A4 and fix the margins"),
          b("প্রিন্ট প্রিভিউতে দেখে নেওয়া", "Check it in print preview"),
          b("প্রিন্ট", "Print")],
        after: b("লক্ষ করো, প্রথম ধাপেই সেভ। এরপর কাজের ফাঁকে ফাঁকে Ctrl+S চাপতে থাকো। আর প্রিন্ট প্রিভিউ দেখে নিলে কাগজ-কালি নষ্ট হয় না।", "Notice that saving comes first. After that, keep pressing Ctrl+S as you work. Checking print preview saves paper and ink.")},

      {id: "format", type: "lesson", tag: b("সাজানো", "Formatting"),
        h: b("লেখা সাজানোর তিন স্তর", "Three levels of formatting"),
        p: b("একই লেখা সাজানোর গুণে পড়তে আরাম লাগে, আবার বিরক্তিকরও হতে পারে। সাজানোর কাজ তিন স্তরে হয়।", "Good formatting makes the same text easy to read; bad formatting makes it tiring. Formatting works at three levels."),
        terms: [
          [b("অক্ষর", "Characters"), b("ফন্ট, অক্ষরের আকার, রং, **বোল্ড**, *ইটালিক*, আন্ডারলাইন", "Font, size, colour, **bold**, *italic*, underline")],
          [b("অনুচ্ছেদ", "Paragraphs"), b("বাম, ডান, মাঝখান বা দুই পাশ সমান (জাস্টিফাই), লাইনের ফাঁক, বুলেট আর নম্বরের তালিকা", "Left, right, centre or justified alignment, line spacing, bullets and numbered lists")],
          [b("পাতা", "Pages"), b("কাগজের মাপ (A4, Legal), মার্জিন, খাড়া বা আড়াআড়ি পাতা, হেডার-ফুটার, পৃষ্ঠা নম্বর", "Paper size (A4, Legal), margins, portrait or landscape, header and footer, page numbers")]
        ],
        box: {t: b("কম রঙে আর এক-দুটো ফন্টেই লেখা সবচেয়ে পরিষ্কার দেখায়। পাঁচ রকম ফন্ট আর সাত রঙে নোটিশ সাজালে পড়তে কষ্ট হয়।", "Text looks clearest with few colours and one or two fonts. A notice in five fonts and seven colours is hard to read.")}},

      {id: "fmtSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোনটা কোন স্তরের সাজ?", "Which level of formatting is it?"),
        buckets: [b("অক্ষর", "Characters"), b("অনুচ্ছেদ", "Paragraphs"), b("পাতা", "Pages")],
        items: [
          {t: b("শিরোনাম বোল্ড করা", "Making a heading bold"), b: 0},
          {t: b("অক্ষরের আকার ১৪ থেকে ১৮", "Font size from 14 to 18"), b: 0},
          {t: b("লেখার রং নীল", "Blue text"), b: 0},
          {t: b("অনুচ্ছেদ মাঝখানে আনা", "Centring a paragraph"), b: 1},
          {t: b("লাইনের মাঝে ফাঁক বাড়ানো", "More space between lines"), b: 1},
          {t: b("বুলেট দিয়ে তালিকা", "A bulleted list"), b: 1},
          {t: b("কাগজের মাপ A4", "A4 paper size"), b: 2},
          {t: b("পাতা আড়াআড়ি করা", "Turning the page to landscape"), b: 2},
          {t: b("নিচে পৃষ্ঠা নম্বর", "Page numbers at the bottom"), b: 2, why: b("পৃষ্ঠা নম্বর প্রতিটি পাতার ফুটারে বসে, তাই এটা পাতার সাজ।", "Page numbers sit in every page's footer, so they're page formatting.")}
        ]},

      {id: "power", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("লোডশেডিং আর তিন পাতা", "A power cut and three pages"),
        p: b("রাত দশটা। সাকিব দুই ঘণ্টা ধরে বাংলা রচনার তিন পাতা টাইপ করেছে, ভেবেছে শেষ করে একবারে সেভ করবে। হঠাৎ বিদ্যুৎ চলে গেল, কম্পিউটার বন্ধ।", "It's 10 pm. Sakib has spent two hours typing three pages of a Bangla essay, planning to save once at the end. Suddenly the power goes and the computer shuts off."),
        q: b("এই কষ্ট বাঁচাতে সাকিবের কী করা উচিত ছিল?", "What should Sakib have done to avoid this?"),
        opts: [
          {t: b("লেখাটা কপি (Ctrl+C) করে রাখলেই হতো", "Just copy the text (Ctrl+C)"), s: 0,
            res: b("কপি করা জিনিস থাকে মেমোরিতে (RAM)। বিদ্যুৎ গেলে ওটাও মুছে যায়।", "Copied text lives in memory (RAM). It disappears when the power goes too.")},
          {t: b("লেখা শেষ হলে সেভ, তবে তাড়াতাড়ি লিখত", "Save at the end, but type faster"), s: 1,
            res: b("দ্রুত লিখলেও বিদ্যুৎ কখন যাবে, কেউ জানে না। ঝুঁকি থেকেই যায়।", "Typing faster doesn't help; nobody knows when the power will go. The risk stays.")},
          {t: b("শুরুতেই নাম দিয়ে সেভ, তারপর একটু পরপর Ctrl+S", "Save with a name at the start, then press Ctrl+S every few minutes"), s: 2,
            res: b("ঠিক তাই। তাহলে হারাত বড়জোর কয়েক লাইন। সাথে অটোসেভ চালু রাখা আর গুরুত্বপূর্ণ ফাইল ক্লাউডে বা পেনড্রাইভে কপি রাখা আরও নিরাপদ।", "Right. Then he'd lose a few lines at most. Turning on autosave and keeping important files on the cloud or a pen drive too is even safer.")}
        ],
        box: {t: b("কাজ শুরু করেই সেভ। এরপর হাত চলবে, সাথে Ctrl+S চলবে।", "Save the moment you start. After that, Ctrl+S is part of typing.")}},

      {id: "keys", type: "lesson", tag: b("দরকারি শর্টকাট", "Useful shortcuts"),
        h: b("মাউস ছাড়াই দ্রুত কাজ", "Work faster without the mouse"),
        p: b("এই কয়েকটা শর্টকাট প্রায় সব প্রোগ্রামে কাজ করে: ওয়ার্ড প্রসেসর, স্প্রেডশিট, ব্রাউজার সবখানে।", "These few shortcuts work in almost every program: word processors, spreadsheets and browsers alike."),
        mock: {type: "table", cols: [b("চাপো", "Press"), b("কী হয়", "What it does")], rows: [
          ["Ctrl + S", b("সেভ", "Save")],
          ["Ctrl + Z", b("শেষ কাজটা ফিরিয়ে আনা (আনডু)", "Undo the last action")],
          ["Ctrl + C / Ctrl + V", b("কপি / পেস্ট", "Copy / paste")],
          ["Ctrl + X", b("কেটে নেওয়া (কাট)", "Cut")],
          ["Ctrl + B", b("বোল্ড", "Bold")],
          ["Ctrl + F", b("লেখার ভেতরে খোঁজা", "Find in the text")],
          ["Ctrl + P", b("প্রিন্ট", "Print")]
        ]},
        tnote: b("দুই মিনিটের খেলা: আপনি কাজের নাম বলবেন, যে আগে সঠিক শর্টকাট বলবে সে এক পয়েন্ট।", "Two-minute game: you name an action, and the first student to call out the right shortcut gets a point.")},

      {id: "keyMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("শর্টকাটের জোড়া মেলাও", "Match the shortcuts"),
        how: b("প্রতিটা কিবোর্ড শর্টকাটের সাথে তার কাজ মেলাও।", "Match each keyboard shortcut to what it does."),
        pairs: [
          ["Ctrl + C", b("কপি", "Copy")],
          ["Ctrl + V", b("পেস্ট", "Paste")],
          ["Ctrl + Z", b("আনডু, শেষ কাজ বাতিল", "Undo the last action")],
          ["Ctrl + S", b("সেভ", "Save")],
          ["Ctrl + B", b("লেখা বোল্ড", "Bold text")],
          ["Ctrl + P", b("প্রিন্ট", "Print")]
        ],
        tnote: b("খেলার পর প্রজেক্টরে ওয়ার্ড প্রসেসর খুলে শিক্ষার্থীদের বলুন মাউস না ছুঁয়ে একটা লাইন কপি করে বোল্ড করতে।", "After the game, open a word processor on the projector and ask a student to copy a line and make it bold without touching the mouse.")},

      {id: "sheet", type: "lesson", tag: b("স্প্রেডশিট", "Spreadsheets"),
        h: b("হিসাবের খাতা, কম্পিউটারে", "An accounts book on the computer"),
        p: b("স্প্রেডশিট হলো ঘর কাটা বিশাল একটা খাতা, যেখানে সংখ্যা রেখে নিজে থেকে হিসাব করানো যায়। যেমন MS Excel, LibreOffice Calc, Google Sheets।", "A spreadsheet is a huge ruled book of boxes where you keep numbers and let the computer do the sums. Examples are MS Excel, LibreOffice Calc and Google Sheets."),
        mock: {type: "table", cols: ["", "A", "B", "C"], rows: [
          ["1", b("জিনিস", "Item"), b("পরিমাণ", "Qty"), b("দাম", "Price")],
          ["2", b("চাল (কেজি)", "Rice (kg)"), "5", "380"],
          ["3", b("ডাল (কেজি)", "Lentils (kg)"), "2", "260"],
          ["4", b("মোট", "Total"), "", "=SUM(C2:C3)"]
        ]},
        terms: [
          [b("কলাম", "Column"), b("ওপর থেকে নিচে, অক্ষর দিয়ে চেনা: A, B, C …", "Top to bottom, named by letters: A, B, C …")],
          [b("সারি", "Row"), b("বাম থেকে ডানে, সংখ্যা দিয়ে চেনা: ১, ২, ৩ …", "Left to right, named by numbers: 1, 2, 3 …")],
          [b("সেল ও সেল ঠিকানা", "Cell and cell address"), b("কলাম আর সারির মিলনের ঘর। ওপরের ছবিতে \"দাম\" লেখাটা C1 সেলে।", "The box where a column meets a row. Above, \"Price\" is in cell C1.")],
          [b("রেঞ্জ", "Range"), b("পাশাপাশি অনেক সেল একসাথে, যেমন C2:C3 মানে C2 থেকে C3 পর্যন্ত", "A block of cells, such as C2:C3, meaning C2 through C3")],
          [b("ওয়ার্কশিট ও ওয়ার্কবুক", "Worksheet and workbook"), b("একটা পাতা হলো ওয়ার্কশিট, অনেকগুলো পাতা মিলে একটা ফাইল বা ওয়ার্কবুক", "One page is a worksheet; the file holding several of them is a workbook")]
        ]},

      {id: "formula", type: "lesson", tag: b("সূত্র ও ফাংশন", "Formulas and functions"),
        h: b("= দিয়ে শুরু হলেই হিসাব", "Start with = and it calculates"),
        p: b("কোনো সেলে = লিখে শুরু করলে স্প্রেডশিট বোঝে এটা সূত্র। যোগ +, বিয়োগ -, গুণ *, ভাগ /। আর বারবার লাগে এমন হিসাবের জন্য তৈরি সূত্র আছে, এদের বলে **ফাংশন**।", "Start a cell with = and the spreadsheet knows it's a formula: + adds, - subtracts, * multiplies, / divides. Ready-made formulas for common jobs are called **functions**."),
        mock: {type: "table", cols: [b("ফাংশন", "Function"), b("কাজ", "What it does"), b("উদাহরণ", "Example")], rows: [
          ["SUM", b("যোগফল", "Adds up"), "=SUM(B2:D2)"],
          ["AVERAGE", b("গড়", "Average"), "=AVERAGE(B2:D2)"],
          ["MAX / MIN", b("সবচেয়ে বড় / ছোট", "Largest / smallest"), "=MAX(B2:B5)"],
          ["COUNT", b("কয়টা সংখ্যা আছে", "How many numbers"), "=COUNT(B2:B5)"],
          ["IF", b("শর্ত মিললে এক ফল, না মিললে আরেক", "One result if a condition holds, another if not"), "=IF(F2>=33,\"পাস\",\"ফেল\")"]
        ]},
        pts: [
          b("সূত্রে সংখ্যা না লিখে সেল ঠিকানা লেখো, যেমন `=B2+C2`। তাহলে B2 বদলালে ফলও বদলাবে", "Write cell addresses rather than numbers, like `=B2+C2`. Then the answer changes when B2 changes"),
          b("লেখা (টেক্সট) সূত্রে দিতে হলে উদ্ধৃতিচিহ্নে রাখো, যেমন \"পাস\"", "Put text inside quote marks in a formula, like \"Pass\""),
          b("গুণ-ভাগ আগে, যোগ-বিয়োগ পরে। আগে করাতে চাইলে বন্ধনী দাও: `=(B2+C2)/2`", "Multiply and divide come before add and subtract. Use brackets to change that: `=(B2+C2)/2`")
        ]},

      {id: "sheetLab", type: "lab", lab: "sheet", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("ফলাফলের খাতা বানাও", "Build a result sheet"),
        box: {h: b("$ চিহ্নের কাজ", "What the $ sign does"), t: b("সূত্র কপি করলে ঠিকানা নিজে থেকে বদলায়। কিন্তু কোনো সেল সবসময় একই রাখতে চাইলে সারির আগে $ দাও, যেমন `B$7`। তখন কপি করলেও ৭ নম্বর সারিই থাকবে। একে বলে পরম রেফারেন্স।", "Copied formulas change their addresses by themselves. To keep one cell fixed, put $ before the row, like `B$7`. Then row 7 stays the same when you copy. This is an absolute reference.")},
        tnote: b("জয়ের নম্বর বদলে সবাইকে দেখান কীভাবে পুরো সারি নিজে থেকে বদলে যায়। এরপর কেউ ইচ্ছে করে একটা ঘরে হাতে সংখ্যা লিখে দেখুক, নম্বর বদলালে কী হয়।", "Change Joy's marks so everyone sees the whole row update. Then let someone type a number by hand into one cell and see what happens when marks change.")},

      {id: "typed", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("ক্যালকুলেটরের মোট", "Totals from a calculator"),
        p: b("মিম ক্লাসের ৪০ জনের নম্বর স্প্রেডশিটে তুলেছে, কিন্তু মোট কলামে ক্যালকুলেটরে যোগ করে সংখ্যা বসিয়েছে। পরদিন স্যার জানালেন, খাতা আবার দেখে ছয়জনের নম্বর বদলেছে।", "Mim entered the marks of all 40 students in a spreadsheet, but filled the total column by adding on a calculator. The next day the teacher said six students' marks had changed after a recheck."),
        q: b("এখন মিমের সবচেয়ে ভালো উপায় কোনটা?", "What's Mim's best move now?"),
        opts: [
          {t: b("ছয়জনের মোট আবার ক্যালকুলেটরে যোগ করে বসাবে", "Re-add the six totals on the calculator"), s: 1,
            res: b("আজকের সমস্যা মিটবে, কিন্তু আবার নম্বর বদলালে একই খাটুনি, আর যোগে ভুলের ঝুঁকিও থাকে।", "That fixes today, but any later change means the same work again, with the risk of adding mistakes.")},
          {t: b("মোট কলামে `=SUM(B2:D2)` লিখে নিচে কপি করবে", "Write `=SUM(B2:D2)` in the total column and copy it down"), s: 2,
            res: b("ঠিক। একবার সূত্র বসালে নম্বর যতবারই বদলাক, মোট নিজে থেকে ঠিক থাকবে।", "Right. Once the formula is in, the totals stay correct however often the marks change.")},
          {t: b("মোট কলাম রেখেই দেবে, পার্থক্য তো সামান্য", "Leave the totals; the difference is small"), s: 0,
            res: b("ভুল মোট মানে ভুল মেধাক্রম আর ভুল ফল। কারো জন্য এটা মোটেও সামান্য নয়।", "Wrong totals mean wrong ranks and wrong results. For someone, that's not small at all.")}
        ]},

      {id: "chart", type: "lesson", tag: b("চার্ট", "Charts"),
        h: b("সংখ্যা যখন ছবি হয়ে কথা বলে", "When numbers speak as pictures"),
        p: b("অনেক সংখ্যার তালিকা দেখে চট করে কিছু বোঝা কঠিন। স্প্রেডশিটে রেঞ্জ বাছাই করে Insert → Chart চাপলেই চার্ট তৈরি হয়। তবে কোন চার্ট নেবে, তা নির্ভর করে তুমি কী দেখাতে চাও তার ওপর।", "A long list of numbers is hard to read at a glance. Select a range and choose Insert → Chart to make one. Which chart to pick depends on what you want to show."),
        mock: {type: "table", cols: [b("চার্ট", "Chart"), b("কখন", "When"), b("উদাহরণ", "Example")], rows: [
          [b("কলাম বা বার চার্ট", "Column or bar chart"), b("কয়েকটা জিনিস তুলনা", "Comparing a few things"), b("চার বন্ধুর গণিতের নম্বর", "Four friends' maths marks")],
          [b("লাইন চার্ট", "Line chart"), b("সময়ের সাথে ওঠানামা", "Change over time"), b("বছরের ১২ মাসের বৃষ্টি", "Rainfall over 12 months")],
          [b("পাই চার্ট", "Pie chart"), b("পুরোটার কোন ভাগ কত", "Shares of a whole"), b("মাসের খরচের কোন খাতে কত ভাগ", "How the monthly budget is split")]
        ]},
        pts: [
          b("চার্টে শিরোনাম আর অক্ষের নাম দিতে ভুলো না", "Always give a chart a title and label its axes"),
          b("**সর্ট** দিয়ে তথ্য ছোট থেকে বড় বা বড় থেকে ছোট সাজাও, **ফিল্টার** দিয়ে শুধু দরকারি সারি দেখাও", "Use **sort** to order data smallest to largest or the reverse, and **filter** to show only the rows you need")
        ]},

      {id: "chartSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন তথ্যে কোন চার্ট?", "Which chart for which data?"),
        buckets: [b("কলাম চার্ট", "Column chart"), b("লাইন চার্ট", "Line chart"), b("পাই চার্ট", "Pie chart")],
        items: [
          {t: b("ক্লাস ক্যাপ্টেন নির্বাচনে তিন প্রার্থীর ভোট তুলনা", "Comparing votes for three class captain candidates"), b: 0},
          {t: b("পাঁচটা জেলার জনসংখ্যা তুলনা", "Comparing the populations of five districts"), b: 0},
          {t: b("সকাল থেকে রাত পর্যন্ত প্রতি ঘণ্টার তাপমাত্রা", "The temperature every hour from morning to night"), b: 1},
          {t: b("গত ১০ বছরে দেশে মোবাইল ব্যবহারকারী কীভাবে বেড়েছে", "How mobile users in the country grew over ten years"), b: 1},
          {t: b("পরিবারের মাসিক খরচের কোন খাতে কত ভাগ", "What share of the family's monthly spending goes where"), b: 2},
          {t: b("ক্লাসের ছাত্রছাত্রীদের কত ভাগ সাইকেলে, কত ভাগ হেঁটে, কত ভাগ বাসে আসে", "What share of the class comes by bicycle, on foot or by bus"), b: 2, why: b("সবাই মিলে ১০০ ভাগ, প্রশ্নটা ভাগের। তাই পাই চার্ট।", "Everyone together is 100 percent and the question is about shares, so a pie chart.")}
        ]},

      {id: "graphTrick", type: "choice", tag: b("চোখের ফাঁকি", "A trick of the eye"),
        h: b("দাম কি সত্যিই তিন গুণ বাড়ল?", "Did the price really triple?"),
        p: b("একটা পেজ বার চার্ট দিয়েছে: জানুয়ারিতে চালের কেজি ৬০ টাকা, জুনে ৬৬ টাকা। কিন্তু জুনের বারটা জানুয়ারির বারের তিন গুণ উঁচু দেখাচ্ছে। খেয়াল করে দেখা গেল, খাড়া অক্ষ শুরু হয়েছে ০ থেকে না, ৫৭ থেকে।",
          "A page posts a bar chart: rice was 60 taka a kilo in January and 66 in June. But the June bar looks three times taller than January's. Looking closely, the vertical axis starts at 57, not 0."),
        q: b("চার্টটা নিয়ে কী বলবে?", "What do you say about the chart?"),
        opts: [
          {t: b("দাম তিন গুণ হয়েছে, বার দেখেই বোঝা যায়", "The price tripled; the bars show it"), s: 0,
            res: b("সংখ্যা দেখো: ৬০ থেকে ৬৬ মানে ১০% বৃদ্ধি। অক্ষ ৫৭ থেকে শুরু হওয়ায় ছোট পার্থক্য বিশাল দেখাচ্ছে।", "Check the numbers: 60 to 66 is a 10% rise. Starting the axis at 57 makes a small difference look huge.")},
          {t: b("দাম ১০% বেড়েছে; অক্ষ ০ থেকে না শুরু হওয়ায় চার্টটা বাড়িয়ে দেখাচ্ছে", "The price rose 10%; the chart exaggerates because the axis doesn't start at 0"), s: 2,
            res: b("ঠিক। বার চার্টের খাড়া অক্ষ ০ থেকে শুরু করা উচিত। নিজে রিপোর্ট লেখার সময়ও এই নিয়ম মানবে, আর অন্যের চার্টে প্রথমে অক্ষের সংখ্যা দেখবে।", "Right. A bar chart's vertical axis should start at 0. Follow this rule in your own reports, and check the axis numbers first on anyone else's chart.")},
          {t: b("চার্টে ভুল থাকতেই পারে, ওটা নিয়ে ভাবার দরকার নেই", "Charts can be wrong; no need to think about it"), s: 0,
            res: b("ভুল বা চালাকির চার্ট দেখে মানুষ ভুল সিদ্ধান্ত নেয়। তাই চার্ট পড়তে জানা জরুরি।", "People make wrong decisions from wrong or tricky charts. That's why reading charts matters.")}
        ]},

      {id: "report", type: "lesson", tag: b("প্রতিবেদন লেখা", "Writing a report"),
        h: b("তথ্য থেকে প্রতিবেদন", "From data to a report"),
        p: b("নবম শ্রেণির ৪০ জন শিক্ষার্থী জরিপ করল, কে কীভাবে স্কুলে আসে। স্প্রেডশিটে হিসাব আর চার্ট বানানোর পর এবার দরকার একটা **প্রতিবেদন** (রিপোর্ট), যেটা পড়ে প্রধান শিক্ষক বুঝবেন কী পাওয়া গেল আর কী করা উচিত।",
          "Forty Class 9 students surveyed how everyone gets to school. After the sums and chart in a spreadsheet, the next step is a **report** that tells the head teacher what was found and what should be done."),
        mock: {type: "table", cols: [b("অংশ", "Part"), b("কী থাকে", "What goes in it"), b("জরিপের উদাহরণ", "Survey example")], rows: [
          [b("শিরোনাম", "Title"), b("এক লাইনে বিষয়", "The topic in one line"), b("শিক্ষার্থীরা কীভাবে স্কুলে আসে", "How students get to school")],
          [b("ভূমিকা", "Introduction"), b("কেন এই কাজ", "Why this was done"), b("ছুটির সময় গেটে ভিড় কমানোর উপায় খোঁজা", "To find a way to ease the crowd at the gate after school")],
          [b("পদ্ধতি", "Method"), b("কীভাবে তথ্য নেওয়া হলো", "How the data was collected"), b("৪০ জনকে প্রশ্নপত্র, গুগল শিটে হিসাব", "A questionnaire for 40 students, totals in Google Sheets")],
          [b("ফলাফল", "Findings"), b("সারণি আর চার্টসহ মূল তথ্য", "Key facts with a table and chart"), b("৫০% রিকশায়, ৩০% হেঁটে, ২০% বাসে", "50% by rickshaw, 30% on foot, 20% by bus")],
          [b("উপসংহার ও সুপারিশ", "Conclusion and recommendation"), b("এর মানে কী, কী করা উচিত", "What it means and what to do"), b("রিকশার জন্য আলাদা গেট খোলা যায়", "A separate gate could open for rickshaws")]]},
        box: {t: b("ফলাফলে শুধু সংখ্যা না, সংখ্যার মানে লেখো। প্রতিটা চার্টের নিচে এক লাইনে বলো চার্টটা কী দেখাচ্ছে, আর তথ্যের উৎস উল্লেখ করো।", "In the findings, write what the numbers mean, not just the numbers. Under each chart, say in one line what it shows, and name where the data came from.")}},

      {id: "reportOrder", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("প্রতিবেদনের অংশগুলো ঠিক ক্রমে সাজাও", "Put the parts of a report in order"),
        steps: [
          b("শিরোনাম", "Title"),
          b("ভূমিকা: কেন এই কাজ", "Introduction: why this was done"),
          b("পদ্ধতি: কীভাবে তথ্য নেওয়া হলো", "Method: how the data was collected"),
          b("ফলাফল: সারণি আর চার্ট", "Findings: tables and charts"),
          b("উপসংহার ও সুপারিশ", "Conclusion and recommendation")],
        after: b("ওয়ার্ড প্রসেসরে লেখার সময় প্রতিটা অংশকে হেডিং স্টাইলে রাখলে এক ক্লিকে সূচিপত্র তৈরি হয়, আর স্প্রেডশিটের চার্ট কপি করে সরাসরি বসানো যায়।", "In a word processor, putting each part in a heading style builds a table of contents in one click, and spreadsheet charts can be copied straight in.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("বার চার্টের খাড়া অক্ষ ০ থেকে শুরু না হলে কী হয়?", "What happens if a bar chart's vertical axis doesn't start at 0?"),
            o: [b("চার্ট আরও নির্ভুল হয়", "The chart becomes more accurate"), b("ছোট পার্থক্য বড় দেখায়", "Small differences look big"), b("রং বদলে যায়", "The colours change"), b("কিছুই হয় না", "Nothing happens")], a: 1,
            why: b("বারের উচ্চতার অনুপাত আর সংখ্যার অনুপাত মেলে না।", "The bar heights stop matching the numbers.")},
          {q: b("প্রতিবেদনের কোন অংশে তথ্য কীভাবে সংগ্রহ হলো তা লেখা হয়?", "Which part of a report says how the data was collected?"),
            o: [b("ভূমিকা", "Introduction"), b("পদ্ধতি", "Method"), b("ফলাফল", "Findings"), b("শিরোনাম", "Title")], a: 1,
            why: b("পদ্ধতি পড়ে পাঠক বোঝেন তথ্য কতটা ভরসার।", "The method tells the reader how far to trust the data.")},
          {q: b("নিচের কোনটি স্প্রেডশিট প্রোগ্রাম?", "Which of these is a spreadsheet program?"),
            o: ["MS Word", "MS Excel", "Google Chrome", "Adobe Photoshop"], a: 1,
            why: b("Excel হিসাবের জন্য, Word লেখার জন্য।", "Excel is for calculations; Word is for writing.")},
          {q: b("C কলাম আর ৪ নম্বর সারির সেল ঠিকানা কোনটি?", "What is the address of the cell in column C, row 4?"),
            o: ["4C", "C-4", "C4", "CC4"], a: 2, why: b("আগে কলামের অক্ষর, পরে সারির সংখ্যা।", "Column letter first, then row number.")},
          {q: b("স্প্রেডশিটে সূত্র কোন চিহ্ন দিয়ে শুরু হয়?", "A spreadsheet formula starts with:"),
            o: ["=", "#", "@", "&"], a: 0, why: b("= দেখেই স্প্রেডশিট বোঝে, এখানে হিসাব করতে হবে।", "The = tells the spreadsheet to calculate.")},
          {q: b("=AVERAGE(10,20,30) সূত্রের ফল কত?", "What does =AVERAGE(10,20,30) give?"),
            o: [b("৬০", "60"), b("৩০", "30"), b("১০", "10"), b("২০", "20")], a: 3, why: b("(১০+২০+৩০) ÷ ৩ = ২০।", "(10+20+30) ÷ 3 = 20.")},
          {q: b("D2 সেলে =B2+C2 লিখে D3 সেলে কপি করলে সূত্রটা কী হবে?", "If =B2+C2 in D2 is copied to D3, what does it become?"),
            o: ["=B2+C2", "=B3+C3", "=B3+C2", "=C3+D3"], a: 1, why: b("আপেক্ষিক রেফারেন্সে এক সারি নিচে নামলে সারির নম্বরও এক বাড়ে।", "With relative references, moving down one row adds one to each row number.")},
          {q: b("কোনটি ইউনিকোড বাংলা ফন্ট?", "Which is a Unicode Bangla font?"),
            o: [b("সুতন্বীএমজে (SutonnyMJ)", "SutonnyMJ"), b("কালপুরুষ (Kalpurush)", "Kalpurush"), "Arial", "Times New Roman"], a: 1,
            why: b("SutonnyMJ পুরোনো ASCII ফন্ট। Arial আর Times New Roman-এ বাংলা অক্ষর নেই।", "SutonnyMJ is an old ASCII font. Arial and Times New Roman have no Bangla letters.")},
          {q: b("ভুল করে কোনো লেখা মুছে ফেললে কোন শর্টকাটে তা ফেরত আসে?", "Which shortcut brings back text you deleted by mistake?"),
            o: ["Ctrl + S", "Ctrl + P", "Ctrl + Z", "Ctrl + B"], a: 2, why: b("Ctrl + Z মানে আনডু, শেষ কাজটা বাতিল।", "Ctrl + Z is undo: it reverses the last action.")},
          {q: b("ওয়ার্ড প্রসেসরে—", "In a word processor:"),
            st: [b("ফাইল সেভ করে পরে আবার সম্পাদনা করা যায়", "a file can be saved and edited again later"), b("একই লেখা বারবার প্রিন্ট করা যায়", "the same text can be printed again and again"), b("লেখা টাইপ হয়ে গেলে ফন্ট আর বদলানো যায় না", "the font can't be changed once text is typed")],
            o: I2, a: 0, why: b("লেখা যেকোনো সময় বেছে নিয়ে ফন্ট বদলানো যায়, তাই iii ভুল।", "You can select text and change its font at any time, so iii is wrong.")},
          {q: b("F2 সেলে ৩১ থাকলে =IF(F2>=33,\"পাস\",\"ফেল\") সূত্রের ফল কী?", "If F2 holds 31, what does =IF(F2>=33,\"Pass\",\"Fail\") show?"),
            o: [b("পাস", "Pass"), b("ফেল", "Fail"), b("৩১", "31"), "#VALUE!"], a: 1, why: b("৩১ তো ৩৩-এর কম, তাই শর্ত মেলেনি, দ্বিতীয় ফল দেখাবে।", "31 is less than 33, so the condition fails and the second result shows.")},
          {q: b("পরিবারের খরচের কোন খাতে কত ভাগ, তা দেখাতে উপযুক্ত—", "Best for showing how a family's spending is split:"),
            o: [b("লাইন চার্ট", "Line chart"), b("কলাম চার্ট", "Column chart"), b("পাই চার্ট", "Pie chart"), b("কোনো চার্ট নয়", "No chart")], a: 2,
            why: b("পুরোটার ভাগ দেখাতে পাই চার্ট।", "A pie chart shows the shares of a whole.")}
        ],
        tnote: b("৮ ও ৯ নম্বর প্রশ্ন বোর্ড পরীক্ষার ধাঁচে। উত্তর বলার আগে সবাইকে খাতায় লিখতে দিন।", "Questions 8 and 9 follow the board-exam style. Let everyone write their answer before revealing it.")},

      {id: "cq", type: "cq", h: b("নাবিলার ফলাফলের খাতা", "Nabila's result sheet"),
        stem: [b("নাবিলা স্প্রেডশিটে চার বিষয়ে ক্লাসের ৩০ জনের নম্বর তুলেছে: B কলামে বাংলা, C-তে ইংরেজি, D-তে গণিত, E-তে বিজ্ঞান। প্রথম শিক্ষার্থীর নম্বর আছে ২ নম্বর সারিতে। সে F2 সেলে =B2+C2+D2+E2 লিখে মোট বের করেছে। তার বন্ধু রনি বলল, \"এভাবে না লিখে ফাংশন দিয়ে লেখ, আর কেউ ৩৩-এর কম গড় পেলে আলাদা করে চিনতে পারবি এমন ব্যবস্থাও রাখ।\"",
          "Nabila has entered 30 classmates' marks in four subjects in a spreadsheet: Bangla in column B, English in C, maths in D and science in E. The first student is in row 2. She worked out the total in F2 with =B2+C2+D2+E2. Her friend Roni said, \"Use a function instead, and set it up so anyone averaging under 33 stands out.\"")],
        parts: [
          {lv: "k", m: 1, q: b("সেল ঠিকানা কী?", "What is a cell address?"),
            ans: b("কলামের অক্ষর আর সারির সংখ্যা মিলিয়ে যে নাম দিয়ে একটা সেলকে চেনা যায়, তাকে সেল ঠিকানা বলে। যেমন B2।", "A cell address is the name that identifies a cell, made of its column letter and row number, such as B2.")},
          {lv: "u", m: 2, q: b("সূত্রে সংখ্যার বদলে সেল ঠিকানা লেখা ভালো কেন? ব্যাখ্যা করো।", "Why is it better to use cell addresses in a formula instead of numbers? Explain."),
            ans: b("সূত্রে সেল ঠিকানা লিখলে স্প্রেডশিট ওই সেলের বর্তমান মান নিয়ে হিসাব করে। তাই কোনো নম্বর বদলালে ফল নিজে থেকেই হালনাগাদ হয়, আবার হিসাব করতে হয় না। সংখ্যা সরাসরি লিখলে প্রতিবার সূত্রও বদলাতে হতো।", "With addresses, the spreadsheet uses each cell's current value. If a mark changes, the result updates by itself and nothing needs recalculating. With numbers typed in, the formula would need editing every time."),
            pts: [b("বর্তমান মান নিয়ে হিসাব", "Uses the current value"), b("নম্বর বদলালে ফল নিজে হালনাগাদ", "Updates automatically when marks change")]},
          {lv: "a", m: 3, q: b("রনির প্রথম পরামর্শ অনুযায়ী F2-এর সূত্র আর G2 সেলে গড় বের করার সূত্র লেখো। পুরো ক্লাসের জন্য কীভাবে কাজে লাগাবে, তা-ও লেখো।", "Following Roni's first suggestion, write the formula for F2 and a formula for the average in G2. Explain how to apply them to the whole class."),
            ans: [b("F2 সেলে: `=SUM(B2:E2)`। G2 সেলে: `=AVERAGE(B2:E2)` (অথবা `=F2/4`)।", "F2: `=SUM(B2:E2)`. G2: `=AVERAGE(B2:E2)` (or `=F2/4`)."),
              b("এরপর F2 আর G2 বাছাই করে নিচে ৩১ নম্বর সারি পর্যন্ত কপি (ফিল ডাউন) করলে আপেক্ষিক রেফারেন্সের কারণে প্রতিটি সারির সূত্র নিজে থেকে B3:E3, B4:E4 এভাবে বদলে যাবে।", "Then select F2 and G2 and copy them down (fill down) to row 31. Because of relative references, each row's formula changes to B3:E3, B4:E4 and so on.")],
            pts: [b("SUM দিয়ে সঠিক সূত্র", "Correct SUM formula"), b("AVERAGE দিয়ে সঠিক সূত্র", "Correct AVERAGE formula"), b("ফিল ডাউন ও আপেক্ষিক রেফারেন্স", "Fill down and relative references")]},
          {lv: "h", m: 4, q: b("রনির দ্বিতীয় পরামর্শ কীভাবে বাস্তবায়ন করা যায়? এতে শিক্ষকের কী সুবিধা হবে, বিশ্লেষণ করো।", "How could Roni's second suggestion be carried out? Analyse how it helps the teacher."),
            ans: [b("H2 সেলে `=IF(G2>=33,\"পাস\",\"ফেল\")` লিখে নিচে কপি করলে প্রত্যেকের পাশে পাস বা ফেল লেখা উঠবে। চাইলে এই কলামে ফিল্টার দিয়ে শুধু \"ফেল\" লেখা সারিগুলো দেখা যায়।", "Put `=IF(G2>=33,\"Pass\",\"Fail\")` in H2 and copy it down, so every student shows Pass or Fail. A filter on that column can then show only the \"Fail\" rows."),
              b("এতে শিক্ষক ৩০ জনের খাতা ঘেঁটে না দেখে এক নজরে বুঝবেন কাদের বাড়তি সাহায্য দরকার। নম্বর পুনর্মূল্যায়নে বদলালেও ফল নিজে থেকে ঠিক হবে, তাই ভুলের ঝুঁকি কমে আর সময় বাঁচে। তাই রনির পরামর্শটা যৌক্তিক।", "The teacher sees at a glance who needs extra help, without going through thirty scripts. If marks change after a recheck, the results correct themselves, so there's less risk of mistakes and time is saved. Roni's suggestion is sound.")],
            pts: [b("IF দিয়ে সঠিক সূত্র", "Correct IF formula"), b("ফিল ডাউন বা ফিল্টারের ব্যবহার", "Uses fill down or a filter"), b("শিক্ষকের সুবিধা: দ্রুত চেনা", "Teacher benefit: spotting quickly"), b("সময় বাঁচা ও ভুল কমা, সিদ্ধান্ত", "Saves time, fewer mistakes, conclusion")]}
        ],
        tnote: b("সৃজনশীল প্রশ্নের নম্বর বিভাজন: জ্ঞান ১, অনুধাবন ২, প্রয়োগ ৩, উচ্চতর দক্ষতা ৪। ল্যাবে বানানো খাতায় সূত্রগুলো চালিয়ে উত্তর মিলিয়ে নিতে বলুন।", "Marks: knowledge 1, understanding 2, application 3, higher skills 4. Ask students to try their formulas in the lab sheet to check their answers.")},

      {id: "end", type: "end"}
    ]
  };
})();
