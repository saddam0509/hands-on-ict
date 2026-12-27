/* Class 6, Chapter 2: ICT devices.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }

  window.ICT.chapters["6-2"] = {
    cls: "6", n: 2, mins: 80,
    title: b("তথ্য ও যোগাযোগ প্রযুক্তির উপাদানসমূহ", "The parts of ICT"),
    blurb: b("কম্পিউটার কীভাবে কাজ করে, ইনপুট আর আউটপুট যন্ত্র, তথ্য জমিয়ে রাখার যন্ত্র, আর মোবাইল, ক্যামেরা ও প্রজেক্টরের মতো চেনা যন্ত্র।", "How a computer works, input and output devices, devices that store information, and familiar tools like phones, cameras and projectors."),
    outcomes: [
      b("কম্পিউটারের কাজের ধাপ (ইনপুট, প্রক্রিয়া, আউটপুট) বলতে পারবে", "Describe a computer's steps: input, processing, output"),
      b("ইনপুট ও আউটপুট যন্ত্র চিনে আলাদা করতে পারবে", "Recognise and tell apart input and output devices"),
      b("তথ্য সংরক্ষণের যন্ত্রের নাম বলতে পারবে", "Name devices that store information"),
      b("কাজ অনুযায়ী উপযুক্ত যন্ত্র বেছে নিতে পারবে", "Choose the right device for a job")
    ],
    summary: [
      b("কম্পিউটার তিন ধাপে কাজ করে: ইনপুট (তথ্য নেওয়া), প্রক্রিয়া (হিসাব করা), আউটপুট (ফল দেখানো)।", "A computer works in three steps: input (taking in information), processing (working it out), output (showing the result)."),
      b("প্রক্রিয়ার কাজ করে সিপিইউ, একে কম্পিউটারের মস্তিষ্ক বলা হয়।", "Processing is done by the CPU, often called the computer's brain."),
      b("কি-বোর্ড, মাউস, স্ক্যানার, মাইক্রোফোন, ওয়েবক্যাম ইনপুট যন্ত্র।", "Keyboards, mice, scanners, microphones and webcams are input devices."),
      b("মনিটর, প্রিন্টার, স্পিকার, প্রজেক্টর আউটপুট যন্ত্র।", "Monitors, printers, speakers and projectors are output devices."),
      b("হার্ডডিস্ক, পেনড্রাইভ, মেমোরি কার্ড, সিডি-ডিভিডিতে তথ্য জমিয়ে রাখা যায়।", "Hard disks, pen drives, memory cards, CDs and DVDs store information.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("প্রথম প্রশ্ন: ক্যালকুলেটরের ভেতরে কে হিসাব করে?", "First question: who does the sum inside a calculator?")},
        {m: 12, t: b("ইনপুট, প্রক্রিয়া, আউটপুট। সম্ভব হলে স্কুলের কম্পিউটারের অংশগুলো হাতে দেখান।", "Input, processing, output. If you can, show the parts of a school computer.")},
        {m: 15, t: b("ইনপুট আর আউটপুট যন্ত্র; বাছাই খেলা।", "Input and output devices; the sorting game.")},
        {m: 10, t: b("তথ্য জমানোর যন্ত্র; তিন দলের বাছাই।", "Storage devices; the three-group sort.")},
        {m: 10, t: b("ক্রম মেলানো আর প্রজেক্টরের সিদ্ধান্ত।", "The ordering game and the projector decision.")},
        {m: 25, t: b("বহুনির্বাচনি একসাথে, সৃজনশীল প্রশ্ন জোড়ায়।", "MCQs together; the creative question in pairs.")}
      ],
      discuss: [
        b("মোবাইল ফোনের কোন অংশ ইনপুট, আর কোনটা আউটপুট?", "Which parts of a mobile phone are input, and which are output?"),
        b("টাচস্ক্রিন ইনপুট না আউটপুট? নাকি দুটোই?", "Is a touchscreen input or output? Or both?"),
        b("তোমার ছবি আর ভিডিও নিরাপদ রাখতে কোথায় জমিয়ে রাখবে?", "Where would you keep your photos and videos so they stay safe?")
      ],
      homework: b("বাড়িতে বা আশপাশে যত আইসিটি যন্ত্র দেখো, তার তালিকা করো। প্রতিটির পাশে লেখো সেটা ইনপুট, আউটপুট, সংরক্ষণ, না একাধিক কাজ করে।", "List every ICT device you can find at home or nearby. Next to each, write whether it does input, output, storage, or more than one of these.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ক্যালকুলেটরের ভেতরে কে?", "Who's inside the calculator?"),
        p: b("তুমি ক্যালকুলেটরে চাপলে ৮ × ৭ =, আর পর্দায় ভেসে উঠল ৫৬। এক সেকেন্ডও লাগল না।", "You press 8 × 7 = on a calculator, and 56 appears on the screen. It takes less than a second."),
        q: b("আসলে হিসাবটা করল কে?", "So who actually did the sum?"),
        opts: [
          {t: b("বোতামগুলো", "The buttons"), s: 0,
            res: b("বোতাম শুধু সংখ্যা আর চিহ্নগুলো ভেতরে পাঠায়। এরা তথ্য নেয়, হিসাব করে না।", "The buttons only send the numbers and signs inside. They take in information; they don't work it out.")},
          {t: b("পর্দাটা", "The screen"), s: 0,
            res: b("পর্দা শুধু ফলটা দেখায়। হিসাব তো আগেই হয়ে গেছে।", "The screen just shows the answer. The sum was already done.")},
          {t: b("ভেতরের ছোট্ট একটা চিপ, যা হিসাব করে", "A tiny chip inside that does the working out"), s: 2,
            res: b("ঠিক। বোতাম তথ্য দেয় (ইনপুট), চিপ হিসাব করে (প্রক্রিয়া), পর্দা ফল দেখায় (আউটপুট)। কম্পিউটারও ঠিক এভাবেই কাজ করে, শুধু অনেক বড় পরিসরে।", "Right. The buttons give the information (input), the chip works it out (processing), and the screen shows the result (output). A computer works the same way, just on a much bigger scale.")}
        ]},

      {id: "ipo", type: "lesson", tag: b("কম্পিউটার কীভাবে কাজ করে", "How a computer works"),
        h: b("ইনপুট, প্রক্রিয়া, আউটপুট", "Input, processing, output"),
        p: b("যেকোনো কম্পিউটার, ছোট ক্যালকুলেটর থেকে বড় সার্ভার পর্যন্ত, একই নিয়মে কাজ করে।", "Every computer, from a small calculator to a giant server, follows the same pattern."),
        terms: [
          [b("ইনপুট", "Input"), b("কম্পিউটারকে তথ্য বা নির্দেশ দেওয়া। যেমন কি-বোর্ডে টাইপ করা, মাউসে ক্লিক করা।", "Giving the computer information or instructions, such as typing on a keyboard or clicking a mouse.")],
          [b("প্রক্রিয়া", "Processing"), b("পাওয়া তথ্য নিয়ে হিসাব বা কাজ করা। এই কাজ করে সিপিইউ (CPU), যাকে কম্পিউটারের মস্তিষ্ক বলা হয়।", "Working on the information. This is done by the CPU, often called the computer's brain.")],
          [b("আউটপুট", "Output"), b("কাজের ফল দেখানো, শোনানো বা ছাপানো। যেমন মনিটরে দেখা, প্রিন্টারে ছাপা।", "Showing, playing or printing the result, such as on a monitor or from a printer.")],
          [b("সংরক্ষণ", "Storage"), b("তথ্য পরে কাজে লাগানোর জন্য জমিয়ে রাখা। যেমন হার্ডডিস্ক, পেনড্রাইভ।", "Keeping information to use later, such as on a hard disk or pen drive.")]
        ],
        box: {t: b("সিপিইউর পূর্ণরূপ Central Processing Unit, বাংলায় কেন্দ্রীয় প্রক্রিয়াকরণ অংশ। ডেস্কটপ কম্পিউটারে এটা থাকে সিস্টেম ইউনিট নামের বাক্সের ভেতরে।", "CPU stands for Central Processing Unit. On a desktop computer it sits inside the box called the system unit.")},
        tnote: b("সিস্টেম ইউনিটের বাক্সকেই অনেকে ভুল করে \"সিপিইউ\" বলেন। আসল সিপিইউ বাক্সের ভেতরের একটা চিপ, এটা পরিষ্কার করে দিন।", "Many people wrongly call the whole system unit box \"the CPU\". Make clear the real CPU is a chip inside the box.")},

      {id: "order", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("একটা শব্দ টাইপ করলে কী ঘটে", "What happens when you type a word"),
        p: b("তুমি কম্পিউটারে \"বাংলাদেশ\" শব্দটা লিখে সেভ করলে। ভেতরে যা যা ঘটে, ক্রম অনুযায়ী সাজাও।", "You type the word \"Bangladesh\" into a computer and save it. Put what happens inside in order."),
        steps: [
          b("কি-বোর্ডে অক্ষরগুলো চাপো (ইনপুট)", "You press the keys (input)"),
          b("সিপিইউ বুঝে নেয় কোন কোন অক্ষর চাপা হলো (প্রক্রিয়া)", "The CPU works out which letters were pressed (processing)"),
          b("মনিটরে শব্দটা ভেসে ওঠে (আউটপুট)", "The word appears on the monitor (output)"),
          b("সেভ করলে শব্দটা হার্ডডিস্কে জমা থাকে (সংরক্ষণ)", "When you save, the word is kept on the hard disk (storage)")],
        after: b("প্রতিদিন কম্পিউটারে যা-ই করো, সব কাজ এই চক্রেই চলে। মোবাইল ফোনেও তাই।", "Everything you do on a computer runs through this cycle. On a mobile phone too.")},

      {id: "inout", type: "lesson", tag: b("ইনপুট আর আউটপুট যন্ত্র", "Input and output devices"),
        h: b("কোন যন্ত্র কী করে", "What each device does"),
        mock: {type: "table", cols: [b("ইনপুট যন্ত্র", "Input device"), b("কাজ", "Job"), b("আউটপুট যন্ত্র", "Output device"), b("কাজ", "Job")], rows: [
          [b("কি-বোর্ড", "Keyboard"), b("অক্ষর আর সংখ্যা লেখা", "Typing letters and numbers"), b("মনিটর", "Monitor"), b("লেখা, ছবি, ভিডিও দেখানো", "Showing text, pictures, video")],
          [b("মাউস", "Mouse"), b("পর্দায় বাছাই আর ক্লিক", "Pointing and clicking on screen"), b("প্রিন্টার", "Printer"), b("কাগজে ছাপানো", "Printing on paper")],
          [b("স্ক্যানার", "Scanner"), b("কাগজের লেখা বা ছবি কম্পিউটারে তোলা", "Copying a paper page or photo into the computer"), b("স্পিকার", "Speaker"), b("শব্দ শোনানো", "Playing sound")],
          [b("মাইক্রোফোন", "Microphone"), b("কণ্ঠ বা শব্দ নেওয়া", "Taking in voice or sound"), b("হেডফোন", "Headphones"), b("একা শব্দ শোনা", "Listening to sound privately")],
          [b("ওয়েবক্যাম", "Webcam"), b("ভিডিও কলের জন্য ছবি নেওয়া", "Capturing video for calls"), b("মাল্টিমিডিয়া প্রজেক্টর", "Multimedia projector"), b("বড় পর্দায় ছবি ফেলা", "Showing pictures on a big screen")]
        ]},
        p2: b("সহজে মনে রাখার উপায়: যে যন্ত্র কম্পিউটারের ভেতরে তথ্য ঢোকায়, সেটা ইনপুট। যে যন্ত্র ভেতর থেকে তথ্য বাইরে আনে, সেটা আউটপুট।", "An easy way to remember: a device that puts information into the computer is input. A device that brings information out of it is output.")},

      {id: "ioCatch", type: "game", game: "catch", need: 6, tag: b("খেলা", "Game"),
        h: b("ইনপুট যন্ত্র ধরো!", "Catch the input devices!"),
        how: b("ওপর থেকে যন্ত্রের নাম পড়ছে। শুধু ইনপুট যন্ত্রগুলোতে চাপ দাও, অর্থাৎ যেগুলো কম্পিউটারে তথ্য ঢোকায়। আউটপুট যন্ত্রে চাপ দিলে একটা হার্ট যাবে। ৬টা ধরলেই জয়!", "Device names are falling from the top. Tap only the input devices, the ones that put information into the computer. Tapping an output device costs a heart. Catch 6 to win!"),
        target: b("ইনপুট যন্ত্র", "Input devices"),
        items: [
          {t: b("কি-বোর্ড", "Keyboard"), ok: true},
          {t: b("প্রিন্টার", "Printer"), ok: false},
          {t: b("মাইক্রোফোন", "Microphone"), ok: true},
          {t: b("স্পিকার", "Speaker"), ok: false},
          {t: b("স্ক্যানার", "Scanner"), ok: true},
          {t: b("মনিটর", "Monitor"), ok: false},
          {t: b("মাউস", "Mouse"), ok: true},
          {t: b("প্রজেক্টর", "Projector"), ok: false},
          {t: b("ওয়েবক্যাম", "Webcam"), ok: true},
          {t: b("হেডফোন", "Headphones"), ok: false},
          {t: b("টাচস্ক্রিন", "Touchscreen"), ok: true},
          {t: b("জয়স্টিক", "Joystick"), ok: true}
        ],
        tnote: b("টাচস্ক্রিন ইনপুটও নেয়, আউটপুটও দেখায়। কেউ জিজ্ঞেস করলে আলোচনা করুন: এখানে আঙুলের ছোঁয়া নেওয়ার কাজটার কথা ভেবে একে ইনপুট ধরা হয়েছে। শিক্ষক মোডে নাম ধীরে পড়ে।", "A touchscreen takes input and also shows output. If someone asks, discuss it: here it counts as input because of the job of sensing your finger. Names fall more slowly in teacher mode.")},

      {id: "storage", type: "lesson", tag: b("তথ্য জমিয়ে রাখা", "Storing information"),
        h: b("ছবি আর লেখা কোথায় থাকে", "Where photos and files live"),
        p: b("কম্পিউটার বন্ধ করলেও তোমার লেখা আর ছবি হারায় না, কারণ সেগুলো সংরক্ষণ যন্ত্রে জমা থাকে।", "Your writing and photos don't vanish when the computer is switched off, because they're kept on a storage device."),
        terms: [
          [b("হার্ডডিস্ক", "Hard disk"), b("কম্পিউটারের ভেতরে থাকে, অনেক তথ্য রাখতে পারে।", "Sits inside the computer and holds a lot of information.")],
          [b("পেনড্রাইভ", "Pen drive"), b("ছোট, পকেটে নেওয়া যায়। এক কম্পিউটার থেকে আরেকটায় ফাইল নিতে কাজে লাগে।", "Small enough for a pocket. Handy for carrying files from one computer to another.")],
          [b("মেমোরি কার্ড", "Memory card"), b("মোবাইল ফোন আর ক্যামেরায় ছবি-ভিডিও রাখে।", "Keeps photos and videos in phones and cameras.")],
          [b("সিডি ও ডিভিডি", "CD and DVD"), b("গোল চকচকে চাকতি; গান, সিনেমা বা সফটওয়্যার রাখা হতো। এখন কম ব্যবহার হয়।", "Shiny round discs once used for music, films and software. Less common now.")]
        ],
        box: {t: b("জরুরি ফাইলের একটা কপি সবসময় আরেক জায়গায় রাখো। একটা যন্ত্র নষ্ট হলে বা হারালেও তখন তথ্য হারাবে না। একে বলে ব্যাকআপ।", "Always keep a copy of important files somewhere else. Then nothing is lost if one device breaks or goes missing. This is called a backup.")}},

      {id: "threeSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("তিন দলে ভাগ করো", "Split into three groups"),
        buckets: [b("ইনপুট", "Input"), b("আউটপুট", "Output"), b("সংরক্ষণ", "Storage")],
        items: [
          {t: b("ওয়েবক্যাম", "Webcam"), b: 0},
          {t: b("পেনড্রাইভ", "Pen drive"), b: 2},
          {t: b("হেডফোন", "Headphones"), b: 1},
          {t: b("হার্ডডিস্ক", "Hard disk"), b: 2},
          {t: b("স্ক্যানার", "Scanner"), b: 0},
          {t: b("মেমোরি কার্ড", "Memory card"), b: 2},
          {t: b("মনিটর", "Monitor"), b: 1}
        ]},

      {id: "others", type: "lesson", tag: b("আরও কিছু যন্ত্র", "More devices"),
        h: b("এক যন্ত্রে অনেক কাজ", "Many jobs in one device"),
        p: b("কিছু যন্ত্র একাই ইনপুট, প্রক্রিয়া, আউটপুট আর সংরক্ষণ সব করে।", "Some devices do input, processing, output and storage all by themselves."),
        terms: [
          [b("মোবাইল ফোন", "Mobile phone"), b("টাচস্ক্রিন আর মাইক্রোফোন দিয়ে ইনপুট, পর্দা আর স্পিকারে আউটপুট, ভেতরে চিপ আর মেমোরি। আসলে পকেটের একটা ছোট কম্পিউটার।", "Touchscreen and microphone for input, screen and speaker for output, and a chip and memory inside. It's really a small pocket computer.")],
          [b("ডিজিটাল ক্যামেরা", "Digital camera"), b("লেন্স দিয়ে ছবি নেয়, মেমোরি কার্ডে রাখে, পর্দায় দেখায়।", "Takes in the picture through the lens, keeps it on a memory card and shows it on its screen.")],
          [b("টাচস্ক্রিন", "Touchscreen"), b("একই পর্দায় দেখা (আউটপুট) আর আঙুলে চাপ দেওয়া (ইনপুট)। তাই এটা ইনপুট ও আউটপুট দুটোই।", "One screen for seeing (output) and tapping (input), so it's both input and output.")],
          [b("মাল্টিমিডিয়া প্রজেক্টর", "Multimedia projector"), b("কম্পিউটারের পর্দা দেয়ালে বা সাদা পর্দায় বড় করে দেখায়; ক্লাসরুমে খুব কাজের।", "Shows the computer screen large on a wall or white screen; very useful in classrooms.")]
        ]},

      {id: "pick", type: "choice", tag: b("সিদ্ধান্ত নাও", "Decide"),
        h: b("পুরো ক্লাসকে দেখাতে হবে", "Showing the whole class"),
        p: b("তোমাদের দল কম্পিউটারে নদী দূষণ নিয়ে ছবি আর লেখা দিয়ে একটা উপস্থাপনা বানিয়েছে। এখন ক্লাসের ৫০ জনকে একসাথে দেখাতে হবে।", "Your group made a presentation about river pollution on the computer, with pictures and text. Now you have to show it to all 50 classmates at once."),
        q: b("কোন যন্ত্রটা সবচেয়ে কাজে লাগবে?", "Which device would help most?"),
        opts: [
          {t: b("প্রিন্টার", "A printer"), s: 1,
            res: b("ছাপানো যায় ঠিকই, কিন্তু ৫০টা কপি ছাপাতে অনেক কাগজ, কালি আর টাকা লাগবে।", "You could print it, but 50 copies would cost a lot of paper, ink and money.")},
          {t: b("মাল্টিমিডিয়া প্রজেক্টর", "A multimedia projector"), s: 2,
            res: b("ঠিক। প্রজেক্টর কম্পিউটারের পর্দা বড় করে দেয়ালে দেখায়, তাই সবাই একসাথে দেখতে পায়। এটা একটা আউটপুট যন্ত্র।", "Right. A projector shows the computer screen large on the wall so everyone sees it at once. It's an output device.")},
          {t: b("স্ক্যানার", "A scanner"), s: 0,
            res: b("স্ক্যানার কাগজের ছবি কম্পিউটারে তোলে, অর্থাৎ ইনপুট যন্ত্র। দেখানোর কাজে এটা লাগে না।", "A scanner copies paper into the computer, so it's an input device. It won't help you show anything.")}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কম্পিউটারের মস্তিষ্ক বলা হয় কোনটিকে?", "What is called the computer's brain?"),
            o: [b("মনিটর", "Monitor"), b("কি-বোর্ড", "Keyboard"), b("সিপিইউ", "CPU"), b("মাউস", "Mouse")], a: 2,
            why: b("সিপিইউ সব হিসাব আর প্রক্রিয়ার কাজ করে।", "The CPU does all the working out.")},
          {q: b("নিচের কোনটি ইনপুট যন্ত্র?", "Which of these is an input device?"),
            o: [b("স্ক্যানার", "Scanner"), b("প্রিন্টার", "Printer"), b("স্পিকার", "Speaker"), b("প্রজেক্টর", "Projector")], a: 0,
            why: b("স্ক্যানার কাগজের তথ্য কম্পিউটারে ঢোকায়।", "A scanner puts paper information into the computer.")},
          {q: b("কাজের ফল কাগজে ছাপায় কোন যন্ত্র?", "Which device prints results on paper?"),
            o: [b("মাউস", "Mouse"), b("ওয়েবক্যাম", "Webcam"), b("মাইক্রোফোন", "Microphone"), b("প্রিন্টার", "Printer")], a: 3,
            why: b("প্রিন্টার একটি আউটপুট যন্ত্র।", "A printer is an output device.")},
          {q: b("ভিডিও কলে কথা বলতে কোন ইনপুট যন্ত্র লাগে?", "Which input device do you need to talk on a video call?"),
            o: [b("স্পিকার", "Speaker"), b("মাইক্রোফোন", "Microphone"), b("প্রিন্টার", "Printer"), b("মনিটর", "Monitor")], a: 1,
            why: b("মাইক্রোফোন কণ্ঠ কম্পিউটারে নেয়।", "A microphone takes your voice into the computer.")},
          {q: b("এক কম্পিউটার থেকে আরেক কম্পিউটারে ফাইল নিতে কোনটি সবচেয়ে সুবিধাজনক?", "What's handiest for carrying a file from one computer to another?"),
            o: [b("মনিটর", "Monitor"), b("কি-বোর্ড", "Keyboard"), b("পেনড্রাইভ", "Pen drive"), b("স্পিকার", "Speaker")], a: 2,
            why: b("পেনড্রাইভ ছোট আর বহনযোগ্য সংরক্ষণ যন্ত্র।", "A pen drive is a small, portable storage device.")},
          {q: b("CPU-এর পূর্ণরূপ কী?", "What does CPU stand for?"),
            o: [b("Central Processing Unit", "Central Processing Unit"), b("Computer Personal Unit", "Computer Personal Unit"), b("Central Program Unit", "Central Program Unit"), b("Control Print Unit", "Control Print Unit")], a: 0,
            why: b("কেন্দ্রীয় প্রক্রিয়াকরণ অংশ।", "The central processing unit.")},
          {q: b("টাচস্ক্রিন কোন ধরনের যন্ত্র?", "What kind of device is a touchscreen?"),
            o: [b("শুধু ইনপুট", "Input only"), b("শুধু আউটপুট", "Output only"), b("শুধু সংরক্ষণ", "Storage only"), b("ইনপুট ও আউটপুট দুটোই", "Both input and output")], a: 3,
            why: b("দেখায়ও, আঙুলের চাপও নেয়।", "It shows things and takes your taps.")},
          {q: b("জরুরি ফাইলের আরেকটি কপি আলাদা জায়গায় রাখাকে কী বলে?", "What do we call keeping a second copy of important files somewhere else?"),
            o: [b("প্রিন্ট", "Printing"), b("ব্যাকআপ", "Backup"), b("স্ক্যান", "Scanning"), b("ইনপুট", "Input")], a: 1,
            why: b("একটা হারালেও আরেকটা থাকে।", "If one is lost, the other remains.")}
        ]},

      {id: "cq", type: "cq", h: b("তিশার স্কুলের প্রকল্প", "Tisha's school project"),
        stem: [b("তিশা হাতে আঁকা একটা মানচিত্র স্ক্যানারে কম্পিউটারে তুলল। তারপর তাতে কি-বোর্ড দিয়ে নাম লিখে মনিটরে দেখে নিল সব ঠিক আছে কি না। শেষে ফাইলটা পেনড্রাইভে নিয়ে স্কুলে গেল, আর শিক্ষক সেটা প্রজেক্টরে সবাইকে দেখালেন।", "Tisha scanned a hand-drawn map into the computer. Then she typed names on it with the keyboard and checked on the monitor that everything looked right. Finally she took the file to school on a pen drive, and her teacher showed it to everyone on the projector.")],
        parts: [
          {lv: "k", m: 1, q: b("আউটপুট যন্ত্র কাকে বলে?", "What is an output device?"),
            ans: b("যে যন্ত্র কম্পিউটারের কাজের ফল দেখায়, শোনায় বা ছাপায়, তাকে আউটপুট যন্ত্র বলে।", "A device that shows, plays or prints the result of the computer's work is an output device.")},
          {lv: "u", m: 2, q: b("সিপিইউকে কম্পিউটারের মস্তিষ্ক বলা হয় কেন?", "Why is the CPU called the computer's brain?"),
            ans: b("মানুষের মস্তিষ্ক যেমন সব চিন্তা আর সিদ্ধান্তের কাজ করে, সিপিইউ তেমনি কম্পিউটারের সব হিসাব ও প্রক্রিয়ার কাজ করে আর অন্য অংশগুলোকে নিয়ন্ত্রণ করে। তাই একে মস্তিষ্ক বলা হয়।", "Just as the human brain does all the thinking and deciding, the CPU does all the computer's working out and controls its other parts. That's why it's called the brain."),
            pts: [b("হিসাব ও প্রক্রিয়ার কাজ", "Does the working out"), b("অন্য অংশ নিয়ন্ত্রণ", "Controls the other parts")]},
          {lv: "a", m: 3, q: b("তিশার ব্যবহার করা যন্ত্রগুলোকে ইনপুট, আউটপুট ও সংরক্ষণ যন্ত্রে ভাগ করো।", "Sort the devices Tisha used into input, output and storage."),
            ans: b("ইনপুট যন্ত্র: স্ক্যানার (মানচিত্র তুলেছে) ও কি-বোর্ড (নাম লিখেছে)। আউটপুট যন্ত্র: মনিটর (তিশা ফল দেখেছে) ও প্রজেক্টর (শিক্ষক সবাইকে দেখিয়েছেন)। সংরক্ষণ যন্ত্র: পেনড্রাইভ (ফাইল নিয়ে গেছে)।", "Input: the scanner (copied the map in) and the keyboard (typed the names). Output: the monitor (Tisha checked the result) and the projector (the teacher showed everyone). Storage: the pen drive (carried the file)."),
            pts: [b("ইনপুট দুটি", "The two input devices"), b("আউটপুট দুটি", "The two output devices"), b("সংরক্ষণ যন্ত্র", "The storage device")]},
          {lv: "h", m: 4, q: b("তিশার কাজে পেনড্রাইভের বদলে অন্য কোনো উপায় ভালো হতো কি? মত দাও।", "Would something other than a pen drive have worked better for Tisha? Give your view."),
            ans: [b("পেনড্রাইভ সহজ আর দ্রুত, ইন্টারনেট লাগে না। তবে এটা হারিয়ে যেতে পারে, আর স্কুলের কম্পিউটারে অন্যের পেনড্রাইভ থেকে ভাইরাস ছড়ানোর ঝুঁকিও থাকে।", "A pen drive is simple and quick and needs no internet. But it can get lost, and shared school computers can pass viruses through other people's pen drives."),
              b("ইমেইলে ফাইলটা শিক্ষককে পাঠিয়ে দিলে হারানোর ভয় থাকত না। তাই আমার মতে সবচেয়ে ভালো হতো দুটোই করা: পেনড্রাইভে নেওয়া আর ইমেইলে একটা কপি পাঠানো। তাহলে একটা ব্যর্থ হলেও অন্যটা থাকত, যেটা ব্যাকআপের ধারণা।", "Emailing the file to the teacher would remove the risk of losing it. So in my view the best plan was to do both: carry it on the pen drive and email a copy. If one failed, the other would still be there, which is the idea of a backup.")],
            pts: [b("পেনড্রাইভের সুবিধা", "Pen drive's strengths"), b("ঝুঁকি", "Its risks"), b("বিকল্প উপায়", "An alternative"), b("যুক্তিসহ নিজের মত", "A reasoned view")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
