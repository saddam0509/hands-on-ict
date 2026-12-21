/* Class 9-10, Chapter 5: Multimedia and graphics.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["910-5"] = {
    cls: "910", n: 5, mins: 80,
    title: b("মাল্টিমিডিয়া ও গ্রাফিক্স", "Multimedia and graphics"),
    blurb: b("ভালো স্লাইড কেমন হয়, পতাকার ছবি কেন খোপ খোপ হয়ে যায়, লোগো কেন ভেক্টরে বানাতে হয়, আর অন্যের ছবি কখন ব্যবহার করা যায়।", "What makes a good slide, why a flag picture turns blocky, why logos are made as vectors, and when you may use someone else's picture."),
    outcomes: [
      b("মাল্টিমিডিয়ার উপাদান আর ব্যবহার বর্ণনা করতে পারবে", "Describe the parts and uses of multimedia"),
      b("প্রেজেন্টেশন সফটওয়্যারে পরিষ্কার, কাজের স্লাইড বানাতে পারবে", "Make clear, useful slides in presentation software"),
      b("পিক্সেল, রেজোলিউশন আর ফাইলের আকারের সম্পর্ক ব্যাখ্যা করতে পারবে", "Explain how pixels, resolution and file size relate"),
      b("রাস্টার আর ভেক্টর ছবির পার্থক্য বলতে পারবে", "Tell raster and vector images apart"),
      b("ছবি, শব্দ ও ভিডিওর প্রচলিত ফাইল ফরম্যাট চিনতে পারবে", "Recognise common image, audio and video file formats"),
      b("অ্যানিমেশন কীভাবে তৈরি হয়, বুঝিয়ে বলতে পারবে", "Explain how animation works"),
      b("অন্যের ছবি বা লেখা ব্যবহারে কপিরাইট মেনে চলতে পারবে", "Respect copyright when using other people's pictures and work")
    ],
    summary: [
      b("লেখা, ছবি, শব্দ, ভিডিও আর অ্যানিমেশন একসাথে মিলিয়ে তথ্য উপস্থাপনকে মাল্টিমিডিয়া বলে।", "Multimedia combines text, pictures, sound, video and animation to present information."),
      b("ভালো স্লাইডে কম লেখা, বড় অক্ষর আর একটাই মূল ভাবনা থাকে। বাকিটা মুখে বলো।", "A good slide has few words, large text and one main idea. Say the rest out loud."),
      b("ডিজিটাল ছবি পিক্সেলের জাল। পিক্সেল যত বেশি (রেজোলিউশন যত বেশি), ছবি তত পরিষ্কার, ফাইলও তত বড়।", "A digital picture is a grid of pixels. More pixels (higher resolution) means a clearer picture and a bigger file."),
      b("রাস্টার ছবি বড় করলে খোপ খোপ হয়। ভেক্টর ছবি রেখা ও আকৃতির গাণিতিক বর্ণনা, তাই যত বড়ই করো ঝকঝকে থাকে।", "Raster images turn blocky when enlarged. Vector images describe lines and shapes mathematically, so they stay sharp at any size."),
      b("ছবি: JPG, PNG, GIF, SVG। শব্দ: MP3, WAV। ভিডিও: MP4।", "Images: JPG, PNG, GIF, SVG. Sound: MP3, WAV. Video: MP4."),
      b("অ্যানিমেশন হলো একটু একটু আলাদা অনেকগুলো ছবি দ্রুত পরপর দেখানো।", "Animation is many slightly different pictures shown quickly one after another."),
      b("ইন্টারনেটে পাওয়া মানেই যেকোনোভাবে ব্যবহারের অনুমতি নয়। উন্মুক্ত লাইসেন্সের ছবি নাও বা নিজে তোলো, আর কৃতজ্ঞতা জানাও।", "Found online doesn't mean free to use. Use openly licensed pictures or your own, and give credit.")
    ],
    teacher: {
      flow: [
        {m: 5, t: b("আরিফের ভিড়ে ঠাসা স্লাইড দিয়ে শুরু। পেছনের বেঞ্চ থেকে কেউ পড়তে পারে কি না দেখুন।", "Open with Arif's crowded slide. Check whether anyone at the back can read it.")},
        {m: 15, t: b("মাল্টিমিডিয়া, প্রেজেন্টেশন আর স্লাইড বানানোর ধাপ।", "Multimedia, presentations and the steps to make slides.")},
        {m: 20, t: b("পিক্সেল ও রেজোলিউশন ল্যাব, তারপর রাস্টার বনাম ভেক্টর বাছাই খেলা।", "The pixel and resolution lab, then the raster vs vector sorting game.")},
        {m: 15, t: b("শব্দ, ভিডিও, ফাইলের আকার আর অ্যানিমেশন। চাইলে খাতার কোণে ফ্লিপবুক বানাতে দিন।", "Sound, video, file size and animation. Let students draw a flip book in a notebook corner if there's time.")},
        {m: 10, t: b("কপিরাইটের ঘটনা।", "The copyright situation.")},
        {m: 15, t: b("বহুনির্বাচনি প্রশ্ন একসাথে, সৃজনশীল প্রশ্ন বাড়ির কাজ।", "MCQs together; the creative question as homework.")}
      ],
      discuss: [
        b("সবচেয়ে ভালো লাগা কোনো ক্লাস প্রেজেন্টেশন বা ভিডিও কেমন ছিল? কেন মনে আছে?", "Think of the best presentation or video you've seen in class. Why do you remember it?"),
        b("ফোনের ক্যামেরা \"৫০ মেগাপিক্সেল\" বললে আসলে কী বোঝায়? বেশি মানেই কি ভালো?", "What does a \"50 megapixel\" phone camera really mean? Is more always better?"),
        b("বন্ধুর ছবি তার অনুমতি ছাড়া পোস্ট করা কি ঠিক? কেন?", "Is it right to post a friend's photo without asking? Why?")
      ],
      homework: b("নিজের এলাকার একটা দর্শনীয় জায়গা নিয়ে ৫ স্লাইডের প্রেজেন্টেশন বানাও। প্রতিটি স্লাইডে একটা মূল কথা আর নিজের তোলা বা উন্মুক্ত লাইসেন্সের ছবি রাখো, শেষ স্লাইডে ছবির উৎস লেখো।", "Make a 5-slide presentation about a place worth visiting near you. Give each slide one main point and a photo you took or an openly licensed one, and list picture sources on the last slide.")
    },
    screens: [
      {id: "slide", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("আরিফের স্লাইড", "Arif's slide"),
        p: b("বিজ্ঞান মেলায় আরিফ সৌরশক্তি নিয়ে বলবে। তার তৃতীয় স্লাইডটা দেখো।", "Arif will talk about solar power at the science fair. Look at his third slide."),
        mock: {type: "post", who: b("স্লাইড ৩ · সৌরশক্তির সুবিধা", "Slide 3 · Benefits of solar power"), when: b("১২ লাইন, অক্ষরের আকার ১২, চারটা অ্যানিমেশন", "12 lines, font size 12, four animations"),
          t: b("সৌরশক্তি একটি নবায়নযোগ্য শক্তি যা সূর্য থেকে পাওয়া যায় এবং এটি পরিবেশবান্ধব কারণ এতে কার্বন নিঃসরণ হয় না এবং বাংলাদেশে বছরের বেশির ভাগ সময় রোদ থাকে বলে এটি খুবই উপযোগী এবং গ্রামের অনেক বাড়িতে সোলার হোম সিস্টেম ব্যবহার করা হয় এবং এতে বিদ্যুৎ বিল কমে এবং…", "Solar power is a renewable energy obtained from the sun and it is environmentally friendly because it produces no carbon emissions and since Bangladesh has sunshine most of the year it is very suitable and many village homes use solar home systems and this reduces electricity bills and…")},
        q: b("স্লাইডটা ভালো করতে আরিফের কী করা উচিত?", "What should Arif do to improve this slide?"),
        opts: [
          {t: b("আরও কয়েকটা অ্যানিমেশন দেবে, যাতে সবাই মনোযোগ দেয়", "Add more animations to hold attention"), s: 0,
            res: b("বেশি নড়াচড়ায় চোখ ক্লান্ত হয়, আসল কথাটা হারিয়ে যায়।", "Too much movement tires the eyes and the real message gets lost.")},
          {t: b("অক্ষর আরও ছোট করবে, যাতে সব লেখা ধরে যায়", "Make the text smaller so it all fits"), s: 1,
            res: b("সব কথা ধরবে ঠিকই, কিন্তু পেছনের বেঞ্চ থেকে কেউ পড়তেই পারবে না।", "It will all fit, but nobody at the back will be able to read it.")},
          {t: b("তিনটা ছোট মূল কথা, বড় অক্ষর আর একটা সোলার প্যানেলের ছবি রাখবে, বাকিটা মুখে বলবে", "Keep three short key points, big text and one solar panel photo, and say the rest"), s: 2,
            res: b("ঠিক। স্লাইড বক্তার সহকারী, বক্তার বদলি নয়। শ্রোতারা পড়বে কম, শুনবে বেশি।", "Right. The slide supports the speaker; it doesn't replace him. The audience reads less and listens more.")}
        ]},

      {id: "mm", type: "lesson", tag: b("মাল্টিমিডিয়া", "Multimedia"),
        h: b("অনেক মাধ্যম একসাথে", "Many media together"),
        p: b("শুধু লেখা পড়ার চেয়ে ছবি দেখে, শব্দ শুনে আর নিজে কিছু করে শিখলে অনেক বেশি মনে থাকে। এই মিশ্রণটাই মাল্টিমিডিয়া।", "We remember far more when we see pictures, hear sounds and do things, than from reading text alone. That mix is multimedia."),
        terms: [
          [b("লেখা", "Text"), b("শিরোনাম, ব্যাখ্যা, ক্যাপশন", "Headings, explanations, captions")],
          [b("ছবি ও গ্রাফিক্স", "Images and graphics"), b("ছবি, আঁকা, ডায়াগ্রাম, চার্ট", "Photos, drawings, diagrams, charts")],
          [b("শব্দ", "Sound"), b("কথা, গান, আবহ সংগীত, শব্দ-প্রভাব", "Speech, music, background music, sound effects")],
          [b("ভিডিও", "Video"), b("ক্যামেরায় ধারণ করা চলমান দৃশ্য", "Moving pictures recorded on camera")],
          [b("অ্যানিমেশন", "Animation"), b("আঁকা বা তৈরি করা ছবিকে নড়াচড়া করানো", "Drawn or made pictures brought to life")]
        ],
        pts: [
          b("ব্যবহার: মাল্টিমিডিয়া ক্লাসরুম, শিক্ষামূলক ভিডিও, গেম, বিজ্ঞাপন, জাদুঘরের তথ্যকেন্দ্র", "Used in multimedia classrooms, educational videos, games, adverts and museum information points"),
          b("ব্যবহারকারী নিজে বেছে নিয়ে চালাতে পারলে তাকে **ইন্টারঅ্যাকটিভ মাল্টিমিডিয়া** বলে। যে সাইটে তুমি এখন আছ, সেটাও তা-ই", "When the user can choose and control it, it's **interactive multimedia**. The site you're using now is one")
        ]},

      {id: "present", type: "lesson", tag: b("প্রেজেন্টেশন", "Presentations"),
        h: b("স্লাইড দিয়ে কথা বলা", "Speaking with slides"),
        p: b("প্রেজেন্টেশন সফটওয়্যার দিয়ে একের পর এক পাতা বা স্লাইড বানিয়ে বড় পর্দায় দেখানো যায়। যেমন MS PowerPoint, LibreOffice Impress, Google Slides।", "Presentation software makes a series of pages, called slides, to show on a big screen. Examples are MS PowerPoint, LibreOffice Impress and Google Slides."),
        terms: [
          [b("লেআউট", "Layout"), b("স্লাইডে শিরোনাম, লেখা আর ছবির জায়গা কোথায় থাকবে", "Where the title, text and pictures sit on a slide")],
          [b("ট্রানজিশন", "Transition"), b("এক স্লাইড থেকে পরের স্লাইডে যাওয়ার ধরন", "How one slide changes to the next")],
          [b("অ্যানিমেশন (স্লাইডে)", "Animation (on a slide)"), b("স্লাইডের ভেতরের কোনো লেখা বা ছবির আসা-যাওয়া", "How an item inside a slide appears or moves")],
          [b("স্লাইড শো", "Slide show"), b("পুরো পর্দায় দেখানোর অবস্থা। সাধারণত F5 চাপলে শুরু হয়", "Full-screen presenting mode, usually started with F5")]
        ],
        box: {h: b("ভালো স্লাইডের নিয়ম", "Rules for a good slide"), t: [b("এক স্লাইডে একটা মূল ভাবনা", "One main idea per slide"), b("লেখা কম: ছয় লাইনের বেশি নয়, প্রতি লাইনে অল্প কয়েকটা শব্দ", "Few words: no more than six lines, a few words per line"), b("অক্ষর বড়, যাতে পেছন থেকেও পড়া যায়", "Large text, readable from the back"), b("হালকা পটভূমিতে গাঢ় লেখা, বা উল্টোটা", "Dark text on a light background, or the reverse")]}},

      {id: "steps", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("প্রেজেন্টেশন তৈরির ধাপ", "Steps to a presentation"),
        p: b("শুরু থেকে শেষ পর্যন্ত ধাপগুলো ঠিক ক্রমে সাজাও।", "Put the steps in order from start to finish."),
        steps: [
          b("বিষয় আর শ্রোতা কারা, ঠিক করা", "Decide the topic and who the audience is"),
          b("খাতায় মূল পয়েন্টগুলোর খসড়া", "Outline the key points on paper"),
          b("সরল একটা নকশা বা থিম বাছাই", "Pick a simple design or theme"),
          b("প্রতিটি পয়েন্টের জন্য স্লাইড, ছবি আর মূল শব্দ", "Make a slide for each point, with a picture and key words"),
          b("অল্প, শান্ত ট্রানজিশন যোগ", "Add a few calm transitions"),
          b("স্লাইড শো চালিয়ে জোরে জোরে মহড়া", "Rehearse out loud in slide show mode"),
          b("শ্রোতার সামনে উপস্থাপন", "Present to the audience")],
        after: b("সবচেয়ে বেশি বাদ পড়ে মহড়ার ধাপ। একবার জোরে বলে দেখলেই বোঝা যায় কোথায় আটকাচ্ছ আর সময় কত লাগছে।", "Rehearsal is the step most people skip. Saying it out loud once shows where you stumble and how long it takes.")},

      {id: "pix", type: "lesson", tag: b("পিক্সেল", "Pixels"),
        h: b("ছবি আসলে খোপের জাল", "A picture is a grid of squares"),
        p: b("ফোন বা কম্পিউটারের যেকোনো ছবি খুব কাছ থেকে দেখলে ছোট ছোট রঙিন বর্গ দেখা যায়। প্রতিটি বর্গ একটা **পিক্সেল** (picture element)।", "Look very closely at any picture on a phone or computer and you'll see tiny coloured squares. Each one is a **pixel** (picture element)."),
        terms: [
          [b("রেজোলিউশন", "Resolution"), b("ছবিতে পাশাপাশি আর ওপর-নিচে কত পিক্সেল। যেমন ১৯২০ × ১০৮০", "How many pixels across and down, such as 1920 × 1080")],
          [b("মেগাপিক্সেল", "Megapixel"), b("দশ লাখ পিক্সেল। ১৯২০ × ১০৮০ ছবিতে প্রায় ২ মেগাপিক্সেল", "A million pixels. A 1920 × 1080 picture has about 2 megapixels")],
          [b("RGB", "RGB"), b("প্রতিটি পিক্সেলের রং তৈরি হয় লাল, সবুজ আর নীল আলো মিশিয়ে", "Each pixel's colour mixes red, green and blue light")]
        ],
        box: {t: b("পিক্সেল দ্বিগুণ লম্বা ও দ্বিগুণ চওড়া করলে মোট পিক্সেল হয় চার গুণ, ফাইলও প্রায় চার গুণ ভারী।", "Double the width and the height and you get four times the pixels, and roughly four times the file size.")}},

      {id: "pxLab", type: "lab", lab: "pixel", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("রেজোলিউশন বদলে দেখো", "Change the resolution"),
        tnote: b("প্রজেক্টরে ১০×৬ থেকে ৩০০×১৮০ পর্যন্ত একে একে দেখান। জিজ্ঞেস করুন: পতাকার বৃত্তটা কোন রেজোলিউশনে প্রথম গোল লাগে?", "On the projector, step from 10×6 up to 300×180. Ask: at which resolution does the circle first look round?")},

      {id: "rv", type: "lesson", tag: b("রাস্টার ও ভেক্টর", "Raster and vector"),
        h: b("দুই রকম ছবি", "Two kinds of picture"),
        mock: {type: "table", cols: ["", b("রাস্টার (বিটম্যাপ)", "Raster (bitmap)"), b("ভেক্টর", "Vector")], rows: [
          [b("কী দিয়ে তৈরি", "Made of"), b("পিক্সেলের জাল", "A grid of pixels"), b("রেখা, বক্ররেখা, আকৃতির গাণিতিক বর্ণনা", "Maths describing lines, curves and shapes")],
          [b("বড় করলে", "When enlarged"), b("খোপ খোপ, ঝাপসা", "Blocky and blurry"), b("সবসময় ঝকঝকে", "Always sharp")],
          [b("কাজে লাগে", "Good for"), b("ক্যামেরার ছবি, স্ক্যান", "Camera photos, scans"), b("লোগো, আইকন, নকশা, ফন্ট", "Logos, icons, designs, fonts")],
          [b("ফরম্যাট", "Formats"), "JPG, PNG, GIF", "SVG, AI, EPS"],
          [b("সফটওয়্যার", "Software"), b("GIMP (বিনা মূল্যে), Photoshop", "GIMP (free), Photoshop"), b("Inkscape (বিনা মূল্যে), Illustrator", "Inkscape (free), Illustrator")]
        ]},
        pts: [
          b("JPG ছবিকে ছোট করতে কিছু খুঁটিনাটি ফেলে দেয়। ফোনের ছবির জন্য ভালো", "JPG drops some detail to make files small. Good for phone photos"),
          b("PNG কোনো খুঁটিনাটি হারায় না, স্বচ্ছ পটভূমিও রাখতে পারে। স্ক্রিনশট আর লেখাওয়ালা ছবির জন্য ভালো", "PNG loses no detail and can keep a transparent background. Good for screenshots and pictures with text"),
          b("GIF ছোট, সরল অ্যানিমেশন রাখতে পারে, তবে রং কম", "GIF can hold short simple animations, but with few colours")
        ]},

      {id: "rvSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("রাস্টার না ভেক্টর?", "Raster or vector?"),
        buckets: [b("রাস্টার", "Raster"), b("ভেক্টর", "Vector")],
        items: [
          {t: b("ফোনে তোলা পিকনিকের ছবি", "A picnic photo taken on a phone"), b: 0},
          {t: b("স্ক্যান করা জন্মসনদ", "A scanned birth certificate"), b: 0},
          {t: b("কম্পিউটারের স্ক্রিনশট", "A computer screenshot"), b: 0},
          {t: b("স্কুলের লোগো, যা ব্যাজ থেকে বড় ব্যানার সব মাপে ছাপা হবে", "The school logo, printed at every size from a badge to a big banner"), b: 1},
          {t: b("কম্পিউটারের ফন্টের অক্ষর", "The letters of a computer font"), b: 1, why: b("ফন্টের প্রতিটি অক্ষর রেখার বর্ণনা, তাই যেকোনো আকারে ঝকঝকে থাকে।", "Each letter in a font is described by outlines, so it stays sharp at any size.")},
          {t: b("মানচিত্রের ছোট আইকন, যা জুম করলেও ঝাপসা হয় না", "A small map icon that stays sharp when you zoom in"), b: 1}
        ]},

      {id: "av", type: "lesson", tag: b("শব্দ ও ভিডিও", "Sound and video"),
        h: b("শব্দ, ভিডিও আর ফাইলের আকার", "Sound, video and file size"),
        p: b("শব্দ আর ভিডিওর ফাইল খুব দ্রুত ভারী হয়ে যায়। তাই বেশির ভাগ ফরম্যাট ফাইলকে **সংকোচন** (কম্প্রেস) করে রাখে।", "Sound and video files get heavy very fast, so most formats **compress** them."),
        mock: {type: "table", cols: [b("ফরম্যাট", "Format"), b("কী", "What"), b("বৈশিষ্ট্য", "Notes")], rows: [
          ["MP3", b("শব্দ", "Sound"), b("ছোট ফাইল, কানে প্রায় পার্থক্য বোঝা যায় না", "Small files; the difference is hard to hear")],
          ["WAV", b("শব্দ", "Sound"), b("সংকোচন ছাড়া, খাঁটি মান, ফাইল অনেক বড়", "Uncompressed, full quality, very large")],
          ["MP4", b("ভিডিও", "Video"), b("ফোন, ইউটিউব সবখানে চলে", "Plays almost everywhere, phones and YouTube included")]
        ]},
        terms: [
          [b("ফ্রেম রেট (fps)", "Frame rate (fps)"), b("প্রতি সেকেন্ডে কতগুলো ছবি দেখানো হয়। সিনেমায় সাধারণত ২৪, ফোনের ভিডিওতে ৩০ বা ৬০", "How many pictures are shown each second. Films usually use 24; phone video 30 or 60")],
          [b("লসি সংকোচন", "Lossy compression"), b("কিছু খুঁটিনাটি ফেলে দিয়ে ফাইল ছোট করা। যেমন JPG, MP3", "Shrinks files by dropping some detail, as JPG and MP3 do")],
          [b("লসলেস সংকোচন", "Lossless compression"), b("কিছু না হারিয়ে ফাইল ছোট করা। যেমন PNG, ZIP", "Shrinks files without losing anything, as PNG and ZIP do")]
        ]},

      {id: "anim", type: "lesson", tag: b("অ্যানিমেশন", "Animation"),
        h: b("স্থির ছবিতে প্রাণ", "Bringing still pictures to life"),
        p: b("খাতার কোণে প্রতি পাতায় একটা বল একটু একটু নিচে এঁকে দ্রুত পাতা উল্টাও, বলটা লাফাচ্ছে মনে হবে। চোখ প্রতিটি ছবি সামান্য সময় ধরে রাখে, তাই দ্রুত পরপর দেখালে নড়াচড়া মনে হয়। এটাই অ্যানিমেশনের মূল কথা।", "Draw a ball a little lower on each page in a notebook corner, then flip fast: the ball seems to bounce. The eye holds each picture for a moment, so pictures shown quickly in a row look like movement. That's the core of animation."),
        terms: [
          [b("ফ্রেম", "Frame"), b("অ্যানিমেশনের একটা একক ছবি", "One single picture in an animation")],
          [b("২ডি অ্যানিমেশন", "2D animation"), b("সমতল ছবি দিয়ে, যেমন কার্টুন", "Made with flat pictures, like cartoons")],
          [b("৩ডি অ্যানিমেশন", "3D animation"), b("কম্পিউটারে তৈরি ত্রিমাত্রিক মডেল নাড়িয়ে, যেমন অনেক সিনেমা আর গেম", "Made by moving 3D models built on a computer, as in many films and games")]
        ],
        pts: [
          b("বিজ্ঞাপন, কার্টুন, শিক্ষামূলক ভিডিও, গেম আর স্থাপত্যের নকশা দেখাতে অ্যানিমেশন ব্যবহার হয়", "Animation is used in adverts, cartoons, educational videos, games and architectural designs"),
          b("বিনা মূল্যের সফটওয়্যার: Blender (৩ডি), Pencil2D, Krita (২ডি)", "Free software: Blender (3D), Pencil2D and Krita (2D)")
        ],
        tnote: b("পাঁচ মিনিটে খাতার কোণে ১০ পাতার ফ্লিপবুক বানাতে দিন। কার অ্যানিমেশন সবচেয়ে মসৃণ, ক্লাস ভোট দিক।", "Give five minutes to make a 10-page flip book in a notebook corner. Let the class vote on the smoothest one.")},

      {id: "share", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("২ জিবির পিকনিক ভিডিও", "A 2 GB picnic video"),
        p: b("ক্লাস পিকনিকের পুরো ভিডিও তোমার ফোনে, আকার ২ জিবি। ক্লাসের সবাই চাইছে। ইমেইলে সাধারণত ২৫ এমবির বেশি সংযুক্তি পাঠানো যায় না।", "The whole class picnic video is on your phone, and it's 2 GB. Everyone in class wants it. Email usually can't send attachments over 25 MB."),
        q: b("কীভাবে সবার সাথে ভাগ করবে?", "How will you share it with everyone?"),
        opts: [
          {t: b("ইমেইলে সংযুক্ত করে সবাইকে পাঠাবে", "Attach it to an email to everyone"), s: 0,
            res: b("২ জিবি ফাইল ইমেইলে যাবেই না, সীমা অনেক নিচে।", "A 2 GB file won't go by email at all; the limit is far lower.")},
          {t: b("একটা অ্যাপে কম্প্রেস করে মানের অনেকটা কমিয়ে পাঠাবে", "Compress it heavily in an app, losing a lot of quality"), s: 1,
            res: b("পাঠানো যাবে, তবে ভিডিও ঝাপসা হবে। দরকার হলে ঠিক আছে, কিন্তু আরও ভালো উপায় আছে।", "It will send, but the video will be blurry. Fine if needed, but there's a better way.")},
          {t: b("ক্লাউড ড্রাইভে রেখে শুধু ক্লাসের গ্রুপে লিংক দেবে, সবার জন্য উন্মুক্ত নয়", "Put it on a cloud drive and share the link only in the class group, not with everyone"), s: 2,
            res: b("ঠিক। মান ঠিক থাকে, আর ভিডিওতে বন্ধুদের মুখ আছে বলে লিংকটা শুধু ক্লাসের মধ্যেই থাকে।", "Right. Quality stays, and since friends' faces are in it, the link stays within the class.")}
        ]},

      {id: "copy", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("প্রেজেন্টেশনের জন্য ছবি", "A picture for the presentation"),
        p: b("সুন্দরবন নিয়ে প্রেজেন্টেশনে রয়েল বেঙ্গল টাইগারের ছবি লাগবে। সার্চে প্রথম যে দারুণ ছবিটা এল, তার কোণে একজন আলোকচিত্রীর নাম আর জলছাপ (ওয়াটারমার্ক)।", "Your Sundarbans presentation needs a Royal Bengal tiger picture. The best one in the search results has a photographer's name and a watermark in the corner."),
        q: b("কী করবে?", "What will you do?"),
        opts: [
          {t: b("জলছাপটা কেটে বাদ দিয়ে ছবিটা ব্যবহার করবে", "Crop out the watermark and use it"), s: 0,
            res: b("জলছাপ মানে আলোকচিত্রী অনুমতি ছাড়া ব্যবহার চান না। কেটে ফেলা মানে তাঁর কাজ নিজের বলে চালানো।", "A watermark means the photographer doesn't want it used without permission. Cropping it passes off their work as yours.")},
          {t: b("ছবিটা যেমন আছে রেখে নিচে আলোকচিত্রীর নাম লিখবে", "Use it as it is and write the photographer's name under it"), s: 1,
            res: b("কৃতজ্ঞতা জানানো ভালো অভ্যাস, কিন্তু অনুমতি না থাকলে নাম লিখলেও ব্যবহারের অধিকার আসে না।", "Giving credit is a good habit, but credit alone doesn't give you the right to use it.")},
          {t: b("উইকিমিডিয়া কমন্সের মতো উন্মুক্ত লাইসেন্সের সাইট থেকে ছবি নিয়ে উৎস উল্লেখ করবে", "Use an openly licensed picture, for example from Wikimedia Commons, and credit the source"), s: 2,
            res: b("একদম ঠিক। এসব সাইটে কোন শর্তে ব্যবহার করা যাবে তা লেখা থাকে। শর্ত মেনে উৎস লিখে দিলেই হলো।", "Exactly. These sites state the terms of use. Follow them and credit the source.")}
        ],
        box: {t: b("নিজের লেখা, আঁকা, তোলা ছবি বা বানানো গানের ওপর অধিকারকে **কপিরাইট** বলে। তুমি নিজে যা বানাও, তার কপিরাইটও তোমার।", "The right over your own writing, drawings, photos or songs is called **copyright**. What you make is your copyright too.")}},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("নিচের কোনটি প্রেজেন্টেশন সফটওয়্যার?", "Which of these is presentation software?"),
            o: ["MS Excel", "Google Slides", "GIMP", "MS Access"], a: 1, why: b("Google Slides দিয়ে স্লাইড বানানো হয়।", "Google Slides makes slides.")},
          {q: b("ডিজিটাল ছবির ক্ষুদ্রতম একককে কী বলে?", "What is the smallest unit of a digital picture called?"),
            o: [b("বিট", "Bit"), b("ফ্রেম", "Frame"), b("ফন্ট", "Font"), b("পিক্সেল", "Pixel")], a: 3, why: b("পিক্সেল মানে picture element।", "Pixel stands for picture element.")},
          {q: b("কোন ছবি বড় করলেও ঝকঝকে থাকে?", "Which kind of image stays sharp when enlarged?"),
            o: [b("ভেক্টর", "Vector"), b("রাস্টার", "Raster"), b("বিটম্যাপ", "Bitmap"), b("JPG", "JPG")], a: 0, why: b("ভেক্টর ছবি গাণিতিক বর্ণনা, পিক্সেলের জাল নয়।", "A vector image is a mathematical description, not a pixel grid.")},
          {q: b("১০০ × ৬০ পিক্সেলের ছবিতে মোট কতটি পিক্সেল?", "How many pixels are in a 100 × 60 image?"),
            o: [b("১৬০", "160"), b("৬,০০০", "6,000"), b("৬০০", "600"), b("৬০,০০০", "60,000")], a: 1, why: b("১০০ × ৬০ = ৬,০০০।", "100 × 60 = 6,000.")},
          {q: b("কোনটি শব্দ বা অডিও ফাইলের ফরম্যাট?", "Which is an audio file format?"),
            o: ["SVG", "PNG", "MP3", "DOCX"], a: 2, why: b("MP3 গান বা শব্দ রাখার ফরম্যাট।", "MP3 stores music and sound.")},
          {q: b("সিনেমায় সাধারণত প্রতি সেকেন্ডে কতটি ফ্রেম দেখানো হয়?", "How many frames per second do films usually show?"),
            o: [b("৪", "4"), b("১০", "10"), b("২৪", "24"), b("১০০০", "1000")], a: 2, why: b("সাধারণত ২৪ fps।", "Usually 24 fps.")},
          {q: b("স্কুলের লোগো বানানোর জন্য সবচেয়ে উপযুক্ত সফটওয়্যার কোনটি?", "Which software suits designing a school logo best?"),
            o: ["Inkscape", "MS Word", "Audacity", "Notepad"], a: 0, why: b("Inkscape ভেক্টর নকশার সফটওয়্যার, লোগো যেকোনো আকারে ছাপা যাবে।", "Inkscape is vector design software, so the logo prints at any size.")},
          {q: b("PNG ফরম্যাট সম্পর্কে—", "About the PNG format:"),
            st: [b("ছবির কোনো খুঁটিনাটি হারায় না", "it loses no detail"), b("স্বচ্ছ পটভূমি রাখতে পারে", "it can keep a transparent background"), b("এটি একটি ভেক্টর ফরম্যাট", "it is a vector format")],
            o: I2, a: 0, why: b("PNG রাস্টার ফরম্যাট, তাই iii ভুল।", "PNG is a raster format, so iii is wrong.")},
          {q: b("ভালো স্লাইডের বৈশিষ্ট্য—", "Features of a good slide:"),
            st: [b("একটা মূল ভাবনা", "one main idea"), b("বড়, পড়ার উপযোগী অক্ষর", "large, readable text"), b("বক্তা যা বলবেন, তার সব লেখা", "everything the speaker will say")],
            o: I2, a: 0, why: b("সব কথা স্লাইডে লিখলে শ্রোতা পড়তে ব্যস্ত থাকে, শোনে না। তাই iii ভুল।", "If every word is on the slide, the audience reads instead of listening, so iii is wrong.")},
          {q: b("ছবির রেজোলিউশন দ্বিগুণ লম্বা ও দ্বিগুণ চওড়া করলে সংকোচন ছাড়া ফাইলের আকার প্রায়—", "Doubling both the width and height of an image makes the uncompressed file about:"),
            o: [b("একই থাকে", "the same"), b("দ্বিগুণ হয়", "twice as big"), b("চার গুণ হয়", "four times as big"), b("অর্ধেক হয়", "half the size")], a: 2, why: b("পিক্সেল ২ × ২ = ৪ গুণ।", "Pixels go up 2 × 2 = 4 times.")}
        ],
        tnote: b("৮ ও ৯ নম্বর প্রশ্ন বোর্ড পরীক্ষার ধাঁচে। ৪ ও ১০ নম্বরের হিসাব বোর্ডে করে দেখান।", "Questions 8 and 9 follow the board-exam style. Work through questions 4 and 10 on the board.")},

      {id: "cq", type: "cq", h: b("ফারহানার সুন্দরবন প্রেজেন্টেশন", "Farhana's Sundarbans presentation"),
        stem: [b("ফারহানা সুন্দরবন নিয়ে একটা প্রেজেন্টেশন বানাচ্ছে। সে নিজের ফোনে তোলা হরিণের ছবি (৪০০০ × ৩০০০ পিক্সেল) রেখেছে, আর বাঘের গর্জনের একটা অডিও ও নৌকাভ্রমণের ছোট ভিডিও যোগ করেছে। ক্লাব থেকে বলা হয়েছে, প্রেজেন্টেশনের শেষে সুন্দরবন সংরক্ষণ ক্লাবের একটা লোগোও বানিয়ে দিতে হবে, যা টি-শার্ট থেকে বড় ব্যানার সব জায়গায় ছাপা হবে।",
          "Farhana is making a presentation about the Sundarbans. She has used a deer photo from her own phone (4000 × 3000 pixels), and added a tiger roar audio clip and a short boat trip video. The club has also asked her to design a logo for the Sundarbans conservation club, to be printed on everything from T-shirts to large banners.")],
        parts: [
          {lv: "k", m: 1, q: b("মাল্টিমিডিয়া কী?", "What is multimedia?"),
            ans: b("লেখা, ছবি, শব্দ, ভিডিও ও অ্যানিমেশন একসাথে মিলিয়ে তথ্য উপস্থাপনকে মাল্টিমিডিয়া বলে।", "Multimedia is presenting information by combining text, pictures, sound, video and animation.")},
          {lv: "u", m: 2, q: b("ফারহানার হরিণের ছবিটা কত মেগাপিক্সেলের? ব্যাখ্যা করো।", "How many megapixels is Farhana's deer photo? Explain."),
            ans: b("ছবিতে মোট পিক্সেল ৪০০০ × ৩০০০ = ১,২০,০০,০০০। দশ লাখ পিক্সেলে এক মেগাপিক্সেল, তাই ছবিটা ১২ মেগাপিক্সেলের।", "The photo has 4000 × 3000 = 12,000,000 pixels. One megapixel is a million pixels, so it's a 12 megapixel photo."),
            pts: [b("মোট পিক্সেলের হিসাব", "Works out the total pixels"), b("মেগাপিক্সেলে রূপান্তর", "Converts to megapixels")]},
          {lv: "a", m: 3, q: b("ফারহানার প্রেজেন্টেশন কেন মাল্টিমিডিয়ার উদাহরণ? প্রতিটি উপাদানের জন্য উপযুক্ত ফাইল ফরম্যাট উল্লেখ করো।", "Why is Farhana's presentation an example of multimedia? Name a suitable file format for each element."),
            ans: [b("এতে লেখা (স্লাইড), ছবি (হরিণ), শব্দ (বাঘের গর্জন) আর ভিডিও (নৌকাভ্রমণ) একসাথে আছে, তাই এটি মাল্টিমিডিয়া।", "It combines text (the slides), a picture (the deer), sound (the tiger roar) and video (the boat trip), so it's multimedia."),
              b("উপযুক্ত ফরম্যাট: হরিণের ছবি JPG, গর্জন MP3, ভিডিও MP4। আর প্রেজেন্টেশনের ফাইল PPTX বা ODP।", "Suitable formats: JPG for the deer photo, MP3 for the roar, MP4 for the video, and PPTX or ODP for the presentation file.")],
            pts: [b("উপাদানগুলো চিহ্নিত", "Identifies the elements"), b("মাল্টিমিডিয়ার সাথে মিল", "Links them to multimedia"), b("প্রতিটির সঠিক ফরম্যাট", "Correct format for each")]},
          {lv: "h", m: 4, q: b("ক্লাবের লোগোটি রাস্টার না ভেক্টর পদ্ধতিতে বানানো উচিত? যুক্তিসহ বিশ্লেষণ করো।", "Should the club logo be made as raster or vector? Analyse with reasons."),
            ans: [b("লোগোটি ভেক্টর পদ্ধতিতে বানানো উচিত। লোগো টি-শার্টের ছোট আকার থেকে বিশাল ব্যানার পর্যন্ত ছাপা হবে। রাস্টার ছবি পিক্সেলের জাল, বড় করলে পিক্সেলও বড় হয়ে খোপ খোপ আর ঝাপসা দেখায়।", "The logo should be made as a vector. It will be printed from a small T-shirt size up to a huge banner. A raster image is a grid of pixels; enlarged, the pixels grow and it looks blocky and blurry."),
              b("ভেক্টর ছবি রেখা ও আকৃতির গাণিতিক বর্ণনা, তাই যেকোনো আকারে ঝকঝকে থাকে, ফাইলও ছোট থাকে। এজন্য Inkscape-এর মতো ভেক্টর সফটওয়্যারে বানিয়ে SVG ফরম্যাটে রাখা ভালো। তাই ভেক্টরই সঠিক সিদ্ধান্ত।", "A vector image describes lines and shapes mathematically, so it stays sharp at any size and the file stays small. So it's best made in vector software such as Inkscape and saved as SVG. Vector is the right choice.")],
            pts: [b("ভেক্টর বাছাই", "Chooses vector"), b("রাস্টার বড় করলে সমস্যা", "Problem with enlarging raster"), b("ভেক্টরের সুবিধা", "Advantage of vector"), b("সফটওয়্যার/ফরম্যাট ও সিদ্ধান্ত", "Software or format, and a conclusion")]}
        ],
        tnote: b("সৃজনশীল প্রশ্নের নম্বর বিভাজন: জ্ঞান ১, অনুধাবন ২, প্রয়োগ ৩, উচ্চতর দক্ষতা ৪। অনুধাবনের হিসাবটা বোর্ডে করে দেখালে সুবিধা হয়।", "Marks: knowledge 1, understanding 2, application 3, higher skills 4. Working the understanding question's sum on the board helps.")},

      {id: "end", type: "end"}
    ]
  };
})();
