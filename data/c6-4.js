/* Class 6, Chapter 4: Word processing.
   2027 addition (drawing with paint tools, for the renamed chapter "My drawing and writing") built from news reports of the book's plan; check against the printed book once NCTB posts it.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }

  window.ICT.chapters["6-4"] = {
    cls: "6", n: 4, mins: 100,
    title: b("আমার আঁকাআঁকি ও লেখালেখি", "My drawing and writing"),
    blurb: b("কম্পিউটারে আঁকার টুল দিয়ে পতাকা আঁকা, আর ওয়ার্ড প্রসেসরে লেখা: পর্দার অংশ, বাংলা টাইপ, ফাইল সেভ, কপি-পেস্ট আর লেখা সাজানো। হাতে-কলমে একটা নোটিশও সাজাবে।", "Drawing a flag with a computer's drawing tools, and writing in a word processor: the parts of the screen, Bangla typing, saving files, copy and paste, and formatting. You'll lay out a notice too."),
    outcomes: [
      b("ওয়ার্ড প্রসেসর কী আর কেন ব্যবহার হয় বলতে পারবে", "Say what a word processor is and why it's used"),
      b("ওয়ার্ড প্রসেসরের পর্দার প্রধান অংশ চিনতে পারবে", "Recognise the main parts of a word processor's screen"),
      b("ফাইল খোলা, লেখা আর সেভ করার ধাপ বলতে পারবে", "Describe how to open, type and save a file"),
      b("কপি, কাট, পেস্ট আর আনডু ব্যবহার করতে পারবে", "Use copy, cut, paste and undo"),
      b("লেখা মোটা, বাঁকা, বড় আর মাঝখানে করে সাজাতে পারবে", "Format text: bold, italic, size and alignment"),
      b("আঁকার সফটওয়্যারের পেনসিল, আকৃতি, রং ঢালা, রবার আর লেখা টুল ব্যবহার করে ছবি আঁকতে পারবে", "Draw a picture using the pencil, shapes, fill, eraser and text tools of a drawing program")
    ],
    summary: [
      b("ওয়ার্ড প্রসেসর হলো লেখা টাইপ, সংশোধন, সাজানো আর ছাপানোর সফটওয়্যার।", "A word processor is software for typing, correcting, formatting and printing text."),
      b("পরিচিত ওয়ার্ড প্রসেসর: মাইক্রোসফট ওয়ার্ড, লিব্রেঅফিস রাইটার, গুগল ডকস।", "Well-known word processors: Microsoft Word, LibreOffice Writer, Google Docs."),
      b("বাংলা লেখার জন্য বিজয় বা অভ্রর মতো কি-বোর্ড সফটওয়্যার লাগে।", "Typing Bangla needs keyboard software such as Bijoy or Avro."),
      b("কাজ হারানো এড়াতে বারবার সেভ করো (Ctrl+S)।", "Save often (Ctrl+S) so you don't lose your work."),
      b("Ctrl+C কপি, Ctrl+X কাট, Ctrl+V পেস্ট, Ctrl+Z আগের অবস্থায় ফেরা।", "Ctrl+C copies, Ctrl+X cuts, Ctrl+V pastes, Ctrl+Z undoes."),
      b("ফরম্যাটিং মানে লেখা মোটা, বাঁকা, বড়-ছোট বা বাঁয়ে-ডানে-মাঝখানে সাজানো।", "Formatting means making text bold, italic, bigger or smaller, or aligning it left, right or centre."),
      b("আঁকার সফটওয়্যারে পেনসিল দিয়ে হাতে আঁকা, আকৃতি দিয়ে নিখুঁত গোল বা চৌকো, রং ঢালা দিয়ে ঘেরা জায়গা ভরাট, রবার দিয়ে মোছা আর আনডু দিয়ে ভুল ফেরানো যায়; ছবি সেভ হয় PNG বা JPG হিসেবে।", "In a drawing program, the pencil draws freehand, shapes make perfect circles and boxes, fill colours a closed area, the eraser rubs out and undo reverses a mistake; pictures save as PNG or JPG.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: হাতে লেখা নোটিশে ভুল।", "First question: a mistake in a handwritten notice.")},
        {m: 12, t: b("ওয়ার্ড প্রসেসর আর তার পর্দা। সম্ভব হলে প্রজেক্টরে আসল প্রোগ্রাম খুলে অংশগুলো দেখান।", "Word processors and their screen. If you can, open a real program on the projector and point out the parts.")},
        {m: 12, t: b("বাংলা টাইপ আর ফাইল সেভ করা; ক্রম মেলানো।", "Typing Bangla and saving a file; the ordering game.")},
        {m: 10, t: b("কপি, কাট, পেস্ট, আনডু; বাছাই খেলা।", "Copy, cut, paste and undo; the sorting game.")},
        {m: 18, t: b("ফরম্যাটিং আর নোটিশ সাজানোর ল্যাব। দলে দলে কাজ করাতে পারেন।", "Formatting and the notice lab. This works well in groups.")},
        {m: 15, t: b("আঁকাআঁকি: পেইন্ট খুলে টুলগুলো দেখান, টুল মেলানোর খেলা, তারপর পতাকা আঁকার ল্যাব। কম্পিউটার কম থাকলে প্রজেক্টরে পালা করে।", "Drawing: open Paint and show the tools, play the tool-matching game, then the flag lab. With few computers, take turns on the projector.")},
        {m: 25, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন জোড়ায়।", "MCQs together; the creative question in pairs.")}
      ],
      discuss: [
        b("হাতে লেখা আর কম্পিউটারে লেখার মধ্যে কোনটার কী সুবিধা?", "What are the advantages of handwriting and of typing?"),
        b("পুরো লেখা মোটা করে দিলে কী সমস্যা হয়?", "What goes wrong if you make all the text bold?"),
        b("ফাইলের নাম কেমন দিলে পরে সহজে খুঁজে পাবে?", "What kind of file name makes it easy to find later?")
      ],
      homework: b("তোমার জন্মদিন বা ক্লাসের কোনো অনুষ্ঠানের জন্য একটা দাওয়াতপত্র লেখো। কোন অংশ মোটা, কোনটা বড়, কোনটা মাঝখানে রাখবে, খাতায় দাগ দিয়ে দেখাও। কম্পিউটার পেলে সেভাবেই টাইপ করো।", "Write an invitation for your birthday or a class event. Mark in your notebook which parts you'd make bold, large or centred. If you can use a computer, type it that way.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("নোটিশে একটা ভুল", "A mistake in the notice"),
        p: b("ক্লাস ক্যাপ্টেন নীলা হাতে লিখে খেলার দিনের একটা নোটিশ বানিয়েছে, বিশটা কপি। এখন দেখা গেল তারিখটা ভুল: ১২ নয়, ১৪ তারিখ।", "Class captain Nila handwrote twenty copies of a notice for sports day. Now it turns out the date is wrong: it's the 14th, not the 12th."),
        q: b("সবচেয়ে কম কষ্টে ঠিক করার উপায় কী হতো?", "What would have been the least effort way to fix it?"),
        opts: [
          {t: b("বিশটা কপি আবার হাতে লেখা", "Write all twenty copies again by hand"), s: 0,
            res: b("ঠিক হবে, কিন্তু আবার কয়েক ঘণ্টা লাগবে। আর নতুন ভুলও হতে পারে।", "It works, but takes hours again. And new mistakes could creep in.")},
          {t: b("প্রতিটি কপিতে কেটে পাশে ঠিক তারিখ লেখা", "Cross out the date on each copy and write the right one"), s: 1,
            res: b("দ্রুত হলো, কিন্তু কাটাকুটি দেখতে অগোছালো, আর কেউ ভুল তারিখটাও পড়ে ফেলতে পারে।", "Quicker, but the crossings-out look messy, and someone might still read the wrong date.")},
          {t: b("প্রথমেই কম্পিউটারে টাইপ করে রাখলে, শুধু তারিখটা বদলে আবার প্রিন্ট করা", "If it had been typed on a computer, just change the date and print again"), s: 2,
            res: b("ঠিক। কম্পিউটারে লেখা একবার টাইপ করলে যতবার খুশি বদলানো যায়, সাজানো যায় আর ছাপানো যায়। যে সফটওয়্যারে এ কাজ হয়, তার নাম ওয়ার্ড প্রসেসর।", "Right. Text typed on a computer can be changed, laid out and printed as often as you like. The software for this is called a word processor.")}
        ]},

      {id: "what", type: "lesson", tag: b("ওয়ার্ড প্রসেসর", "Word processors"),
        h: b("লেখার সফটওয়্যার", "Software for writing"),
        p: b("ওয়ার্ড প্রসেসর দিয়ে লেখা টাইপ, ভুল সংশোধন, সাজানো, সেভ আর প্রিন্ট করা যায়। চিঠি, আবেদনপত্র, নোটিশ, অ্যাসাইনমেন্ট, সবই এতে লেখা যায়।", "A word processor lets you type, correct, lay out, save and print text. Letters, applications, notices and assignments can all be written with it."),
        terms: [
          [b("মাইক্রোসফট ওয়ার্ড", "Microsoft Word"), b("সবচেয়ে প্রচলিত; কিনে ব্যবহার করতে হয়।", "The most widely used; you pay for it.")],
          [b("লিব্রেঅফিস রাইটার", "LibreOffice Writer"), b("বিনা মূল্যের আর মুক্ত সফটওয়্যার।", "Free, open-source software.")],
          [b("গুগল ডকস", "Google Docs"), b("ইন্টারনেটে চলে, একসাথে কয়েকজন একই লেখায় কাজ করতে পারে।", "Runs on the internet; several people can work on the same document together.")]
        ],
        box: {t: b("ওয়ার্ড প্রসেসরে লেখা ফাইলকে বলে ডকুমেন্ট। মাইক্রোসফট ওয়ার্ডের ফাইলের নামের শেষে থাকে .docx।", "A file made in a word processor is called a document. Microsoft Word files end in .docx.")}},

      {id: "screen", type: "lesson", tag: b("পর্দার অংশ", "Parts of the screen"),
        h: b("ওয়ার্ড প্রসেসর খুললে যা দেখবে", "What you see when you open it"),
        mock: {type: "table", cols: [b("অংশ", "Part"), b("কোথায়", "Where"), b("কী কাজ", "What it does")], rows: [
          [b("টাইটেল বার", "Title bar"), b("একদম ওপরে", "Right at the top"), b("ফাইলের নাম দেখায়", "Shows the file's name")],
          [b("মেনু বা রিবন", "Menu or ribbon"), b("টাইটেল বারের নিচে", "Below the title bar"), b("সব কাজের বোতাম: ফাইল, মোটা লেখা, ছবি যোগ ইত্যাদি", "Buttons for everything: File, bold, inserting pictures and so on")],
          [b("লেখার জায়গা", "Typing area"), b("মাঝখানের সাদা পাতা", "The white page in the middle"), b("এখানে টাইপ করা হয়", "Where you type")],
          [b("কার্সর", "Cursor"), b("লেখার জায়গায় মিটমিট করা দাগ", "The blinking line in the typing area"), b("পরের অক্ষর কোথায় বসবে দেখায়", "Shows where the next letter will go")],
          [b("স্ক্রল বার", "Scroll bar"), b("ডান পাশে", "On the right"), b("পাতা ওপরে-নিচে সরায়", "Moves the page up and down")],
          [b("স্ট্যাটাস বার", "Status bar"), b("একদম নিচে", "Right at the bottom"), b("পৃষ্ঠা নম্বর আর শব্দসংখ্যা দেখায়", "Shows the page number and word count")]
        ]}},

      {id: "bangla", type: "lesson", tag: b("বাংলা টাইপ", "Typing Bangla"),
        h: b("কম্পিউটারে বাংলা লেখা", "Writing Bangla on a computer"),
        p: b("কি-বোর্ডের বোতামে ইংরেজি অক্ষর লেখা থাকে। বাংলা লিখতে তাই বিশেষ কি-বোর্ড সফটওয়্যার লাগে, যা বোতাম চাপলে বাংলা অক্ষর বসায়।", "Keyboard keys are labelled with English letters, so typing Bangla needs special keyboard software that puts a Bangla letter in when you press a key."),
        terms: [
          [b("বিজয়", "Bijoy"), b("প্রতিটি বোতামে নির্দিষ্ট বাংলা অক্ষর। অনেক অফিস আর প্রেসে এটা ব্যবহার হয়।", "Each key has a fixed Bangla letter. Many offices and printers use it.")],
          [b("অভ্র", "Avro"), b("বিনা মূল্যের। এর ফোনেটিক পদ্ধতিতে ইংরেজি অক্ষরে উচ্চারণ লিখলে বাংলা হয়ে যায়, যেমন ami লিখলে আমি।", "Free. With its phonetic method you type how a word sounds in English letters and it becomes Bangla: ami becomes আমি.")],
          [b("ইউনিকোড", "Unicode"), b("পৃথিবীর সব ভাষার অক্ষর লেখার একটা সাধারণ নিয়ম। ইউনিকোডে লেখা বাংলা যেকোনো কম্পিউটার আর ফোনে ঠিকমতো দেখা যায়।", "A shared standard for writing every language's letters. Bangla written in Unicode shows correctly on any computer or phone.")]
        ],
        tnote: b("যাদের বাসায় কম্পিউটার নেই, তারা মোবাইলের বাংলা কি-বোর্ড দিয়েও টাইপের অনুশীলন করতে পারে।", "Students without a computer at home can practise typing with a Bangla keyboard on a phone.")},

      {id: "save", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("নতুন ফাইল বানিয়ে সেভ করা", "Making and saving a new file"),
        p: b("তুমি ক্লাসের জন্য একটা ছোট রচনা লিখে সেভ করবে। ধাপগুলো ঠিক ক্রমে সাজাও।", "You're going to write a short essay for class and save it. Put the steps in order."),
        steps: [
          b("ওয়ার্ড প্রসেসর প্রোগ্রামটা খোলো", "Open the word processor"),
          b("নতুন ফাঁকা ডকুমেন্ট নাও", "Start a new blank document"),
          b("রচনাটা টাইপ করো", "Type the essay"),
          b("ফাইল মেনু থেকে সেভ (Save) বেছে নাও, অথবা Ctrl+S চাপো", "Choose Save from the File menu, or press Ctrl+S"),
          b("ফাইলের একটা অর্থবহ নাম দাও, যেমন amar-gram-rochona", "Give the file a meaningful name, such as my-village-essay"),
          b("সেভ বোতাম চাপো", "Press the Save button")],
        after: b("লেখার মাঝে মাঝেও Ctrl+S চেপে সেভ করো। হঠাৎ বিদ্যুৎ চলে গেলে বা কম্পিউটার বন্ধ হলে সেভ না করা লেখা হারিয়ে যায়।", "Press Ctrl+S now and then while you write too. If the power goes off or the computer shuts down, anything unsaved is lost.")},

      {id: "edit", type: "lesson", tag: b("সংশোধন", "Editing"),
        h: b("কপি, কাট, পেস্ট আর আনডু", "Copy, cut, paste and undo"),
        p: b("লেখার কোনো অংশ নিয়ে কাজ করতে আগে সেটা বাছতে (সিলেক্ট করতে) হয়। মাউস চেপে ধরে লেখার ওপর দিয়ে টানলে সেটা নীল হয়ে যায়, মানে বাছা হয়েছে।", "To work on part of your text you first select it. Hold the mouse button and drag over the words; they turn blue, which means they're selected."),
        mock: {type: "table", cols: [b("কাজ", "Action"), b("শর্টকাট", "Shortcut"), b("কী হয়", "What happens")], rows: [
          [b("কপি", "Copy"), "Ctrl+C", b("বাছা লেখার একটা নকল মনে রাখে, আসলটা জায়গায় থাকে", "Remembers a copy of the selection; the original stays put")],
          [b("কাট", "Cut"), "Ctrl+X", b("বাছা লেখা সরিয়ে নেয়, অন্য জায়গায় বসানোর জন্য", "Removes the selection so you can put it somewhere else")],
          [b("পেস্ট", "Paste"), "Ctrl+V", b("কপি বা কাট করা লেখা কার্সরের জায়গায় বসায়", "Puts the copied or cut text where the cursor is")],
          [b("আনডু", "Undo"), "Ctrl+Z", b("শেষ কাজটা বাতিল করে আগের অবস্থায় ফেরায়", "Cancels the last action and goes back")],
          [b("সেভ", "Save"), "Ctrl+S", b("ফাইল জমা করে রাখে", "Saves the file")]
        ]},
        p2: b("ব্যাকস্পেস (Backspace) চাপলে কার্সরের বাঁয়ের অক্ষর মোছে, আর ডিলিট (Delete) চাপলে ডানের অক্ষর।", "Backspace deletes the letter to the left of the cursor; Delete removes the one to the right.")},

      {id: "editSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন শর্টকাট লাগবে?", "Which shortcut do you need?"),
        buckets: [b("Ctrl+C তারপর Ctrl+V", "Ctrl+C then Ctrl+V"), b("Ctrl+X তারপর Ctrl+V", "Ctrl+X then Ctrl+V"), b("Ctrl+Z", "Ctrl+Z")],
        items: [
          {t: b("একই বাক্য আরেক জায়গায়ও লিখতে চাও, আগেরটাও থাকবে", "You want the same sentence in another place as well, keeping the first"), b: 0},
          {t: b("ভুল করে একটা অনুচ্ছেদ মুছে ফেলেছ, ফেরত চাও", "You deleted a paragraph by mistake and want it back"), b: 2},
          {t: b("শেষের অনুচ্ছেদটা একদম শুরুতে সরিয়ে নিতে চাও", "You want to move the last paragraph to the very start"), b: 1},
          {t: b("নামের তালিকাটা আরেকটা পাতাতেও লাগবে", "You need the list of names on another page as well"), b: 0},
          {t: b("এইমাত্র পুরো লেখা ভুল রঙে বদলে দিয়েছ", "You've just changed all the text to the wrong colour"), b: 2},
          {t: b("দ্বিতীয় লাইনটা চতুর্থ লাইনের পরে নিতে চাও", "You want to move the second line to after the fourth"), b: 1}
        ]},

      {id: "format", type: "lesson", tag: b("ফরম্যাটিং", "Formatting"),
        h: b("লেখা সাজানো", "Laying out your text"),
        p: b("একই লেখা সাজিয়ে দিলে পড়তে সহজ হয় আর দেখতেও সুন্দর লাগে।", "The same words become easier to read and nicer to look at once they're laid out well."),
        terms: [
          [b("মোটা (বোল্ড)", "Bold"), b("জরুরি শব্দ বা শিরোনাম চোখে পড়ার মতো করে। Ctrl+B", "Makes headings or key words stand out. Ctrl+B")],
          [b("বাঁকা (ইটালিক)", "Italic"), b("বইয়ের নাম বা আলাদা করে বোঝানো শব্দে। Ctrl+I", "For book titles or words you want to set apart. Ctrl+I")],
          [b("নিচে দাগ (আন্ডারলাইন)", "Underline"), b("কোনো লাইনে বিশেষ জোর দিতে। Ctrl+U", "To give a line extra emphasis. Ctrl+U")],
          [b("ফন্ট ও আকার", "Font and size"), b("অক্ষরের ধরন আর কত বড় হবে। শিরোনাম বড়, মূল লেখা মাঝারি।", "The style of letters and how big they are. Headings big, body text medium.")],
          [b("সারিবদ্ধতা (অ্যালাইনমেন্ট)", "Alignment"), b("লেখা বাঁয়ে, ডানে, মাঝখানে, নাকি দুই পাশ সমান থাকবে।", "Whether text sits left, right, centred, or evenly on both sides.")],
          [b("তালিকা", "Lists"), b("বুলেট (•) বা নম্বর দিয়ে কয়েকটা বিষয় আলাদা লাইনে।", "Several items on separate lines, with bullets (•) or numbers.")]
        ],
        box: {t: b("সব লেখা মোটা বা বড় করে দিলে কোনোটাই আর আলাদা করে চোখে পড়ে না। শুধু যেটা জরুরি, সেটাকেই সাজাও।", "If everything is bold or big, nothing stands out. Format only what matters.")}},

      {id: "wpLab", type: "lab", lab: "word", wp: "notice", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("বিজ্ঞান মেলার নোটিশ সাজাও", "Lay out the science fair notice"),
        tnote: b("প্রজেক্টরে পুরো ক্লাসকে নিয়ে করুন: একেকজন শিক্ষার্থী এসে একেকটা কাজ করুক। আনডু বোতামটাও দেখান।", "Do this with the whole class on the projector: let a different student come up for each task. Show the undo button too.")},

      {id: "lost", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("বিদ্যুৎ চলে গেল!", "The power went off!"),
        p: b("অয়ন এক ঘণ্টা ধরে টাইপ করে অ্যাসাইনমেন্ট প্রায় শেষ করেছিল। একবারও সেভ করেনি। হঠাৎ বিদ্যুৎ চলে গেল, কম্পিউটারও বন্ধ।", "Ayon spent an hour typing and had nearly finished his assignment. He hadn't saved once. Suddenly the power went off and the computer shut down."),
        q: b("এরপর থেকে অয়নের কী করা উচিত?", "What should Ayon do from now on?"),
        opts: [
          {t: b("লেখা পুরো শেষ হলে একবারে সেভ করবে", "Save once, when the whole thing is finished"), s: 0,
            res: b("ঠিক এই অভ্যাসের কারণেই তো সব হারাল। শেষ হওয়ার আগেই বিপদ আসতে পারে।", "That's exactly the habit that just lost him everything. Trouble can strike before you finish.")},
          {t: b("শুরুতেই নাম দিয়ে সেভ করবে, তারপর কিছুক্ষণ পরপর Ctrl+S চাপবে", "Save with a name right at the start, then press Ctrl+S every few minutes"), s: 2,
            res: b("ঠিক। শুরুতেই সেভ করলে ফাইলের একটা নাম আর জায়গা তৈরি হয়, পরে শুধু Ctrl+S চাপলেই চলে। তাহলে বিদ্যুৎ গেলেও বড়জোর কয়েক মিনিটের কাজ হারাবে।", "Right. Saving at the start gives the file a name and a place, and after that Ctrl+S is all it takes. Then a power cut costs you a few minutes at most.")},
          {t: b("আর কম্পিউটারে লিখবে না, খাতায় লিখবে", "Stop using the computer and write in his notebook"), s: 0,
            res: b("সমস্যাটা কম্পিউটারের নয়, সেভ না করার। খাতাও তো হারায় বা ভেজে!", "The problem wasn't the computer, it was not saving. Notebooks get lost or soaked too!")}
        ]},

      {id: "paint", type: "lesson", tag: b("আঁকাআঁকি", "Drawing"),
        h: b("কম্পিউটারে আঁকার খাতা", "A drawing book on the computer"),
        p: b("খাতায় আঁকতে লাগে পেনসিল, রং আর রবার। কম্পিউটারে একই কাজ করা যায় **আঁকার সফটওয়্যার** দিয়ে। উইন্ডোজের সাথে আসে **পেইন্ট** (Paint)। ছোটদের জন্য বিনা মূল্যের **টাক্স পেইন্ট** (Tux Paint) আছে, আর ফোন বা ট্যাবেও আঁকার অ্যাপ পাওয়া যায়। ভুল হলে খাতার মতো পাতা নষ্ট হয় না, এক চাপে ফিরে যাওয়া যায়।",
          "Drawing in a notebook needs a pencil, colours and an eraser. On a computer you do the same with **drawing software**. Windows comes with **Paint**. For younger children there's the free **Tux Paint**, and phones and tablets have drawing apps too. A mistake doesn't spoil the page: one tap takes you back."),
        terms: [
          [b("✏️ পেনসিল ও ব্রাশ", "✏️ Pencil and brush"), b("হাতে আঁকার মতো রেখা টানা; ব্রাশের রেখা মোটা আর নরম।", "Draw lines freehand; a brush makes thicker, softer lines.")],
          [b("⬛ আকৃতি", "⬛ Shapes"), b("বৃত্ত, আয়তক্ষেত্র, তারা বা তীর এক টানে নিখুঁত।", "Perfect circles, rectangles, stars or arrows in one drag.")],
          [b("🪣 রং ঢালা", "🪣 Fill"), b("ঘেরা জায়গার ভেতরে চাপ দিলে পুরোটা একসাথে রঙিন।", "Tap inside a closed area to colour all of it at once.")],
          [b("🧽 রবার", "🧽 Eraser"), b("ভুল অংশ মোছা।", "Rub out a mistake.")],
          [b("🅰️ লেখা", "🅰️ Text"), b("ছবির ভেতরে লেখা বসানো, যেমন কার্ডে \"শুভ নববর্ষ\"।", "Put words in the picture, like \"Happy New Year\" on a card.")],
          [b("↶ আনডু", "↶ Undo"), b("শেষ কাজটা বাতিল; কিবোর্ডে Ctrl + Z।", "Cancel the last action; Ctrl + Z on the keyboard.")]
        ],
        box: {t: b("আঁকা শেষে File → Save as চেপে ছবিটা **PNG** বা **JPG** হিসেবে সেভ করো, আর ফাইলের এমন নাম দাও যাতে পরে খুঁজে পাও, যেমন \"আমার-পতাকা\"।", "When you're done, use File → Save as to save the picture as **PNG** or **JPG**, with a name you'll find later, like \"my-flag\".")}},

      {id: "toolMatch", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("কোন কাজে কোন টুল? জোড়া মেলাও", "Which tool for which job? Match the pairs"),
        how: b("প্রতিটা কাজের সাথে ঠিক টুলটা মেলাও।", "Match each job to the right tool."),
        pairs: [
          [b("আকাশটা এক চাপে নীল করা", "Make the whole sky blue in one tap"), b("🪣 রং ঢালা", "🪣 Fill")],
          [b("নিখুঁত গোল সূর্য আঁকা", "Draw a perfectly round sun"), b("⬛ আকৃতি", "⬛ Shapes")],
          [b("বাঁকা নদীর রেখা টানা", "Draw a winding river"), b("✏️ পেনসিল", "✏️ Pencil")],
          [b("ভুল দাগ মুছে ফেলা", "Rub out a wrong mark"), b("🧽 রবার", "🧽 Eraser")],
          [b("ছবিতে \"আমার গ্রাম\" লেখা", "Write \"My village\" on the picture"), b("🅰️ লেখা", "🅰️ Text")]
        ]},

      {id: "paintLab", type: "lab", lab: "paint", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("পতাকা আঁকো", "Draw the flag"),
        tnote: b("প্রজেক্টরে আগে আপনি রং ঢালা দিয়ে পটভূমি সবুজ করে দেখান, তারপর শিক্ষার্থীদের পালা করে লাল বৃত্ত আঁকতে দিন। কঠিন লাগলে \"আবছা ছবি দেখাও\" চালু করুন। পরে নিজের খাতায় বা পেইন্টে নিজের পছন্দের ছবি আঁকতে উৎসাহ দিন।", "On the projector, first fill the background green yourself, then let students take turns drawing the red circle. If it's hard, turn on the faint guide. Afterwards encourage them to draw a picture of their choice in Paint or on paper.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("ঘেরা জায়গা এক চাপে রঙিন করতে আঁকার সফটওয়্যারের কোন টুল লাগে?", "Which drawing tool colours a closed area in one tap?"),
            o: [b("পেনসিল", "Pencil"), b("রং ঢালা", "Fill"), b("রবার", "Eraser"), b("লেখা", "Text")], a: 1,
            why: b("রং ঢালা টুল ঘেরা জায়গার ভেতরটা পুরো ভরে দেয়।", "The fill tool floods the whole closed area.")},
          {q: b("আঁকা ছবি কোন ফরম্যাটে সেভ করা যায়?", "Which format can a drawing be saved in?"),
            o: [b("PNG", "PNG"), b("MP3", "MP3"), b("DOCX", "DOCX"), b("EXE", "EXE")], a: 0,
            why: b("PNG আর JPG ছবির ফরম্যাট।", "PNG and JPG are picture formats.")},
          {q: b("নিচের কোনটি ওয়ার্ড প্রসেসর?", "Which of these is a word processor?"),
            o: [b("লিব্রেঅফিস রাইটার", "LibreOffice Writer"), b("অ্যান্টিভাইরাস", "Antivirus"), b("ওয়েবক্যাম", "Webcam"), b("পেনড্রাইভ", "Pen drive")], a: 0,
            why: b("এটি লেখা লেখার সফটওয়্যার।", "It's software for writing documents.")},
          {q: b("লেখার জায়গায় মিটমিট করা দাগটির নাম কী?", "What is the blinking line in the typing area called?"),
            o: [b("স্ক্রল বার", "Scroll bar"), b("টাইটেল বার", "Title bar"), b("কার্সর", "Cursor"), b("রিবন", "Ribbon")], a: 2,
            why: b("পরের অক্ষর কোথায় বসবে, কার্সর তা দেখায়।", "The cursor shows where the next letter will go.")},
          {q: b("আগের অবস্থায় ফিরে যেতে কোন শর্টকাট?", "Which shortcut goes back a step?"),
            o: [b("Ctrl+S", "Ctrl+S"), b("Ctrl+C", "Ctrl+C"), b("Ctrl+V", "Ctrl+V"), b("Ctrl+Z", "Ctrl+Z")], a: 3,
            why: b("Z মানে আনডু।", "Z is undo.")},
          {q: b("অভ্রর ফোনেটিক পদ্ধতিতে ami লিখলে কী হয়?", "In Avro phonetic, what does typing ami give?"),
            o: [b("আমি", "আমি"), b("আম", "আম"), b("মামা", "মামা"), b("আমরা", "আমরা")], a: 0,
            why: b("উচ্চারণ অনুযায়ী বাংলা হয়।", "It turns the sound into Bangla.")},
          {q: b("লেখার কোনো অংশ সরিয়ে অন্য জায়গায় নিতে কোনটা আগে করবে?", "To move part of your text somewhere else, what do you do first?"),
            o: [b("কপি", "Copy"), b("কাট", "Cut"), b("সেভ", "Save"), b("প্রিন্ট", "Print")], a: 1,
            why: b("কাট আসল জায়গা থেকে সরিয়ে নেয়।", "Cut removes it from where it was.")},
          {q: b("ফাইলের নাম দেখায় পর্দার কোন অংশ?", "Which part of the screen shows the file's name?"),
            o: [b("স্ট্যাটাস বার", "Status bar"), b("স্ক্রল বার", "Scroll bar"), b("টাইটেল বার", "Title bar"), b("কার্সর", "Cursor")], a: 2,
            why: b("একদম ওপরের বার।", "The bar at the very top.")},
          {q: b("শিরোনাম পাতার মাঝখানে আনতে কোনটা ব্যবহার করবে?", "What do you use to put a heading in the middle of the page?"),
            o: [b("বুলেট", "Bullets"), b("আন্ডারলাইন", "Underline"), b("ইটালিক", "Italic"), b("মাঝখানে সারিবদ্ধ (সেন্টার)", "Centre alignment")], a: 3,
            why: b("সারিবদ্ধতা ঠিক করে লেখা কোথায় বসবে।", "Alignment decides where text sits.")},
          {q: b("মাইক্রোসফট ওয়ার্ডের ফাইলের নামের শেষে সাধারণত কী থাকে?", "What do Microsoft Word file names usually end in?"),
            o: [b(".jpg", ".jpg"), b(".docx", ".docx"), b(".exe", ".exe"), b(".mp3", ".mp3")], a: 1,
            why: b("ডকুমেন্ট থেকে doc।", "doc, from document.")}
        ]},

      {id: "cq", type: "cq", h: b("মীমের দাওয়াতপত্র", "Meem's invitation"),
        stem: [b("মীম কম্পিউটারে তার বোনের বিয়ের দাওয়াতপত্র টাইপ করছে। সে চায় \"শুভ বিবাহ\" লেখাটা সবার আগে চোখে পড়ুক। অনুষ্ঠানের তারিখ, সময় আর জায়গা আলাদা আলাদা লাইনে দিতে চায়। লেখা শেষে দেখল, একটা পুরো লাইন সে দুবার লিখে ফেলেছে।", "Meem is typing her sister's wedding invitation on the computer. She wants \"Wedding Celebration\" to catch the eye first. She wants the date, time and place on separate lines. When she finishes, she notices she typed one whole line twice.")],
        parts: [
          {lv: "k", m: 1, q: b("ওয়ার্ড প্রসেসর কী?", "What is a word processor?"),
            ans: b("লেখা টাইপ, সংশোধন, সাজানো, সংরক্ষণ আর ছাপানোর কাজে ব্যবহৃত সফটওয়্যারকে ওয়ার্ড প্রসেসর বলে।", "A word processor is software used for typing, correcting, formatting, saving and printing text.")},
          {lv: "u", m: 2, q: b("লেখার মাঝে মাঝে সেভ করা জরুরি কেন?", "Why should you save every so often while writing?"),
            ans: b("হঠাৎ বিদ্যুৎ চলে গেলে বা কম্পিউটার বন্ধ হয়ে গেলে সেভ না করা লেখা হারিয়ে যায়। মাঝে মাঝে সেভ করলে বড়জোর অল্প একটু কাজ নষ্ট হয়।", "If the power goes or the computer shuts down, unsaved work is lost. Saving now and then means you lose only a little at most."),
            pts: [b("হঠাৎ বন্ধ হওয়ার ঝুঁকি", "The risk of a sudden shutdown"), b("ঘন ঘন সেভের সুফল", "The benefit of saving often")]},
          {lv: "a", m: 3, q: b("মীমের চাওয়া অনুযায়ী দাওয়াতপত্রটি কীভাবে সাজাবে, ব্যাখ্যা করো।", "Explain how Meem should lay out the invitation as she wants."),
            ans: b("\"শুভ বিবাহ\" লেখাটা বাছাই করে মোটা (বোল্ড) করবে, আকার বড় করবে আর পাতার মাঝখানে আনবে, তাহলে এটা সবার আগে চোখে পড়বে। তারিখ, সময় আর জায়গা আলাদা তিন লাইনে লিখে বুলেট তালিকা বানাবে, যাতে এক নজরে পড়া যায়। বাকি লেখা সাধারণ আকারে রাখবে, যাতে শিরোনামটা আলাদা হয়ে থাকে।", "Select \"Wedding Celebration\", make it bold, enlarge it and centre it, so it catches the eye first. Write the date, time and place on three separate lines as a bullet list so they can be read at a glance. Keep the rest at normal size so the heading still stands out."),
            pts: [b("শিরোনাম: বোল্ড, বড়, মাঝখানে", "Heading: bold, large, centred"), b("বিবরণ: আলাদা লাইনে তালিকা", "Details: a list on separate lines"), b("বাকি লেখা সাধারণ", "Rest kept plain")]},
          {lv: "h", m: 4, q: b("দুবার লেখা লাইনটি ঠিক করার জন্য মীম কোন কোন উপায় নিতে পারে? কোনটা সবচেয়ে ভালো, যুক্তি দাও।", "What ways could Meem fix the line she typed twice? Which is best? Give reasons."),
            ans: [b("প্রথম উপায়: ব্যাকস্পেস বা ডিলিট চেপে অক্ষর ধরে ধরে মোছা। এটা কাজ করে, কিন্তু সময় লাগে আর ভুল করে অন্য অক্ষর মুছে যেতে পারে। দ্বিতীয় উপায়: যদি এইমাত্র লেখা হয়ে থাকে তবে Ctrl+Z, তবে এতে পরের অন্য কাজগুলোও বাতিল হয়ে যেতে পারে।", "First way: delete letter by letter with Backspace or Delete. It works, but it's slow and she might delete other letters by mistake. Second way: Ctrl+Z if she's just typed it, but that may also undo other things she did afterwards."),
              b("সবচেয়ে ভালো উপায় হলো বাড়তি লাইনটা মাউস দিয়ে পুরোটা বাছাই করে একবার ডিলিট চাপা। এতে শুধু ওই লাইনটাই যায়, অন্য কিছু বদলায় না, আর সময়ও সবচেয়ে কম লাগে। ভুল হলে Ctrl+Z দিয়ে ফেরানো তো যায়ই।", "The best way is to select the whole extra line with the mouse and press Delete once. Only that line goes, nothing else changes, and it's the quickest. If it goes wrong, Ctrl+Z brings it back.")],
            pts: [b("একাধিক উপায় উল্লেখ", "Names more than one way"), b("প্রতিটির সুবিধা-অসুবিধা", "Pros and cons of each"), b("সেরা উপায় বাছাই", "Picks the best"), b("যুক্তি", "Gives reasons")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
