/* Class 11-12 (HSC), Chapter 4: Web design and HTML.
   Original teaching text written for this site, following the chapter's learning outcomes. Not copied from the NCTB book. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }
  function code() { return Array.prototype.slice.call(arguments).join("\n"); }
  var I2 = [b("i ও ii", "i and ii"), b("i ও iii", "i and iii"), b("ii ও iii", "ii and iii"), b("i, ii ও iii", "i, ii and iii")];

  window.ICT.chapters["1112-4"] = {
    cls: "1112", n: 4, mins: 120,
    title: b("ওয়েব ডিজাইন পরিচিতি এবং HTML", "Web design and HTML"),
    blurb: b("ওয়েবপেজ আসলে কী দিয়ে তৈরি, সাইটের কাঠামো কেমন হয়, নিজের হাতে HTML লিখে সঙ্গে সঙ্গে ফল দেখা, আর সারণির rowspan-colspan।", "What a web page is really made of, how sites are structured, writing HTML by hand and seeing it straight away, and table rowspan and colspan."),
    outcomes: [
      b("ওয়েবসাইট, ওয়েবপেজ, ওয়েব সার্ভার, ডোমেইন ও হোস্টিং ব্যাখ্যা করতে পারবে", "Explain websites, web pages, web servers, domains and hosting"),
      b("স্ট্যাটিক ও ডায়নামিক ওয়েবসাইটের পার্থক্য বলতে পারবে", "Tell static and dynamic websites apart"),
      b("ওয়েবসাইটের কাঠামো চিনতে পারবে", "Identify website structures"),
      b("HTML ডকুমেন্টের মৌলিক গঠন লিখতে পারবে", "Write the basic structure of an HTML document"),
      b("লেখা সাজানো, তালিকা, লিংক, ছবি আর সারণির ট্যাগ ব্যবহার করতে পারবে", "Use tags for text formatting, lists, links, images and tables"),
      b("ওয়েবসাইট প্রকাশের ধাপ বর্ণনা করতে পারবে", "Describe the steps to publish a website")
    ],
    summary: [
      b("ওয়েবপেজ হলো HTML ট্যাগে লেখা একটা টেক্সট ফাইল। ব্রাউজার ট্যাগ পড়ে পাতাটা এঁকে দেখায়।", "A web page is a text file written with HTML tags. The browser reads the tags and draws the page."),
      b("স্ট্যাটিক সাইটে সবাই একই জিনিস দেখে; ডায়নামিক সাইট ডেটাবেজ থেকে প্রতি জনের জন্য আলাদা পাতা তৈরি করে।", "On a static site everyone sees the same thing; a dynamic site builds a different page for each person from a database."),
      b("সাইটের কাঠামো চার রকম: লিনিয়ার, হায়ারার্কিক্যাল, নেটওয়ার্ক (ওয়েব) আর মিশ্র।", "Site structures come in four kinds: linear, hierarchical, network (web) and hybrid."),
      b("বেশির ভাগ ট্যাগ জোড়ায় থাকে (কন্টেইনার), যেমন <p>…</p>; কিছু একা (এম্পটি), যেমন <br>, <img>।", "Most tags come in pairs (container tags), like <p>…</p>; some stand alone (empty tags), like <br> and <img>."),
      b("অ্যাট্রিবিউট ট্যাগকে বাড়তি তথ্য দেয়, যেমন <a href=\"…\">, <img src=\"…\" alt=\"…\">।", "Attributes give a tag extra information, as in <a href=\"…\"> and <img src=\"…\" alt=\"…\">."),
      b("colspan একাধিক কলাম জুড়ে, rowspan একাধিক সারি জুড়ে একটা ঘর ছড়িয়ে দেয়।", "colspan stretches a cell across several columns; rowspan stretches it down several rows."),
      b("প্রকাশ করতে লাগে ডোমেইন নাম আর হোস্টিং সার্ভার; তারপর ফাইল আপলোড।", "To publish you need a domain name and a hosting server, then you upload the files.")
    ],
    teacher: {
      flow: [
        {m: 5, t: b("প্রজেক্টরে যেকোনো সাইটে Ctrl+U চেপে পেজের সোর্স দেখান, তারপর প্রথম প্রশ্ন।", "On the projector, press Ctrl+U on any site to show the page source, then the first question.")},
        {m: 15, t: b("ওয়েবসাইট, সার্ভার, ডোমেইন, স্ট্যাটিক-ডায়নামিক আর কাঠামো।", "Websites, servers, domains, static vs dynamic, and structures.")},
        {m: 20, t: b("HTML গঠন আর ট্যাগ। বোর্ডে একটা পাতার কোড লিখে দেখান।", "HTML structure and tags. Write a page's code on the board.")},
        {m: 30, t: b("লাইভ HTML ল্যাব। জোড়ায় কাজ; যে দল আগে পাঁচটা কাজ শেষ করবে, তারা প্রজেক্টরে দেখাবে।", "The live HTML lab in pairs; the first pair to finish all five tasks shows theirs on the projector.")},
        {m: 15, t: b("সারণি, rowspan-colspan আর প্রকাশের ধাপ।", "Tables, rowspan and colspan, and the publishing steps.")},
        {m: 35, t: b("বহুনির্বাচনি প্রশ্ন একসাথে, সৃজনশীল প্রশ্ন দলে।", "MCQs together; the creative question in groups.")}
      ],
      discuss: [
        b("তোমার কলেজের ওয়েবসাইটে কোন কোন পাতা আছে? কাঠামোটা কেমন?", "Which pages does your college website have? What is its structure?"),
        b("ফেসবুক কি স্ট্যাটিক না ডায়নামিক? কীভাবে বুঝলে?", "Is Facebook static or dynamic? How can you tell?"),
        b("ছবিতে alt লেখা কেন দরকার? দৃষ্টি প্রতিবন্ধী কেউ পাতা পড়লে কী হয়?", "Why does an image need alt text? What happens when a blind person uses the page?")
      ],
      homework: b("নিজের পছন্দের একটা বিষয় (যেমন প্রিয় বই, খেলা বা জেলা) নিয়ে তিন পাতার একটা ছোট সাইট HTML-এ লেখো: হোম, বিস্তারিত আর যোগাযোগ। পাতাগুলো লিংক দিয়ে জোড়ো।", "Write a small three-page site in HTML on a topic you like (a book, a sport or a district): home, details and contact. Link the pages together.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("ওয়েবপেজ আসলে কী?", "What is a web page really?"),
        p: b("সাব্বির কলেজের ওয়েবসাইটে ডান ক্লিক করে \"View page source\" চাপল। ঝকঝকে পাতার বদলে এল এরকম লেখা।", "Sabbir right-clicked on the college website and chose \"View page source\". Instead of the polished page, he saw text like this."),
        mock: {type: "code", file: "view-source", src: code("<h1>রাজশাহী মডেল কলেজ</h1>", "<p>ভর্তি চলছে। <a href=\"admission.html\">বিস্তারিত</a></p>", "<img src=\"campus.jpg\" alt=\"কলেজ ক্যাম্পাস\">")},
        q: b("তাহলে ওয়েবপেজ আসলে কী দিয়ে তৈরি?", "So what is a web page really made of?"),
        opts: [
          {t: b("পুরো পাতার একটা বড় ছবি", "One big picture of the whole page"), s: 0,
            res: b("ছবি হলে লেখা বাছাই করা বা লিংকে চাপ দেওয়া যেত না, আর সার্চ ইঞ্জিনও কিছু পড়তে পারত না।", "If it were a picture you couldn't select text or click links, and search engines couldn't read it.")},
          {t: b("ওয়ার্ড প্রসেসরের একটা ডকুমেন্ট", "A word processor document"), s: 1,
            res: b("কাছাকাছি, দুটোতেই লেখা সাজানো থাকে। কিন্তু ওয়েবপেজ একটা সাধারণ টেক্সট ফাইল, যেটা নোটপ্যাডেও লেখা যায়।", "Close, both hold formatted text. But a web page is a plain text file you could write in Notepad.")},
          {t: b("ট্যাগ দেওয়া সাধারণ লেখা, যা পড়ে ব্রাউজার পাতাটা এঁকে দেখায়", "Plain text with tags, which the browser reads to draw the page"), s: 2,
            res: b("ঠিক। এই ট্যাগের ভাষার নাম HTML। <h1> বলছে শিরোনাম, <a> বলছে লিংক। আজ তুমি নিজেই এভাবে পাতা লিখবে।", "Right. This tag language is HTML. <h1> means a heading and <a> a link. Today you'll write pages like this yourself.")}
        ]},

      {id: "site", type: "lesson", tag: b("ওয়েবসাইট", "Websites"),
        h: b("ওয়েবসাইটের ঘরবাড়ি", "Where a website lives"),
        terms: [
          [b("ওয়েবপেজ ও ওয়েবসাইট", "Web page and website"), b("একটা পাতা ওয়েবপেজ; একই ঠিকানার অধীনে অনেক পাতা মিলে ওয়েবসাইট", "One page is a web page; many pages under one address make a website")],
          [b("হোম পেজ", "Home page"), b("সাইটের প্রথম বা প্রধান পাতা, সাধারণত index.html", "A site's first or main page, usually index.html")],
          [b("ওয়েব সার্ভার", "Web server"), b("যে কম্পিউটার সারাক্ষণ চালু থেকে সাইটের ফাইল সবার কাছে পাঠায়", "A computer that stays on and sends the site's files to everyone who asks")],
          [b("ডোমেইন নাম", "Domain name"), b("সাইটের সহজ নাম, যেমন example.com.bd। আসলে এর পেছনে থাকে সার্ভারের IP ঠিকানা", "A site's easy name, such as example.com.bd; behind it is the server's IP address")],
          [b("হোস্টিং", "Hosting"), b("টাকার বিনিময়ে বা বিনা মূল্যে সার্ভারে সাইটের জায়গা ভাড়া নেওয়া", "Renting space for a site on a server, paid or free")]
        ],
        mock: {type: "table", cols: ["", b("স্ট্যাটিক", "Static"), b("ডায়নামিক", "Dynamic")], rows: [
          [b("কী দেখায়", "Shows"), b("সবাই একই পাতা দেখে", "Everyone sees the same page"), b("প্রতি জনের জন্য আলাদা পাতা", "A different page for each person")],
          [b("তৈরি", "Made with"), "HTML, CSS", b("HTML-এর সাথে PHP, Python ইত্যাদি আর ডেটাবেজ", "HTML plus PHP, Python and so on, and a database")],
          [b("উদাহরণ", "Example"), b("ছোট প্রতিষ্ঠানের পরিচিতি পাতা", "A small organisation's about page"), b("পরীক্ষার ফলাফল, ফেসবুক, অনলাইন ব্যাংকিং", "Exam results, Facebook, online banking")]
        ]}},

      {id: "structure", type: "lesson", tag: b("কাঠামো", "Structure"),
        h: b("পাতাগুলো কীভাবে জোড়া", "How the pages connect"),
        p: b("কোন পাতা থেকে কোন পাতায় যাওয়া যায়, সেই সাজানোকে ওয়েবসাইটের কাঠামো বলে।", "The way pages lead to one another is the site's structure."),
        mock: {type: "table", cols: [b("কাঠামো", "Structure"), b("কেমন", "Shape"), b("কোথায় মানায়", "Suits")], rows: [
          [b("লিনিয়ার", "Linear"), b("একটার পর একটা, সোজা লাইনে", "One after another in a line"), b("ধাপে ধাপে ফর্ম, টিউটোরিয়াল", "Step-by-step forms, tutorials")],
          [b("হায়ারার্কিক্যাল", "Hierarchical"), b("গাছের মতো: হোম থেকে শাখা-প্রশাখা", "Like a tree: branches from home"), b("প্রতিষ্ঠানের সাইট, সংবাদপত্র", "Organisation and newspaper sites")],
          [b("নেটওয়ার্ক (ওয়েব)", "Network (web)"), b("যেকোনো পাতা যেকোনো পাতার সাথে যুক্ত", "Any page links to any other"), b("উইকিপিডিয়ার মতো বিশ্বকোষ", "Encyclopedias like Wikipedia")],
          [b("মিশ্র (হাইব্রিড)", "Hybrid"), b("ওপরের কয়েকটার মিশ্রণ", "A mix of the others"), b("বেশির ভাগ বড় সাইট", "Most large sites")]
        ]}},

      {id: "structSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন সাইট কোন কাঠামো?", "Which structure is it?"),
        buckets: [b("লিনিয়ার", "Linear"), b("হায়ারার্কিক্যাল", "Hierarchical"), b("নেটওয়ার্ক", "Network")],
        items: [
          {t: b("অনলাইন ভর্তি ফর্ম: ধাপ ১ → ধাপ ২ → ধাপ ৩ → জমা", "Online admission form: step 1 → step 2 → step 3 → submit"), b: 0},
          {t: b("১০ পাতার একটা অনলাইন গল্প, প্রতিটির শেষে \"পরের পাতা\"", "A 10-page online story with \"next page\" at the end of each"), b: 0},
          {t: b("কলেজের সাইট: হোম → বিভাগ → প্রতিটি বিভাগের শিক্ষকদের পাতা", "College site: home → departments → each department's teachers"), b: 1},
          {t: b("সংবাদপত্রের সাইট: হোম → খেলা, রাজনীতি, বিনোদন → প্রতিটি খবর", "Newspaper site: home → sport, politics, entertainment → each story"), b: 1},
          {t: b("বিশ্বকোষ, যেখানে প্রতিটি লেখার ভেতরের শব্দ অন্য লেখার লিংক", "An encyclopedia where words inside every article link to other articles"), b: 2},
          {t: b("বন্ধুদের ব্লগ, যেখানে সবার পোস্ট একে অপরের পোস্টে লিংক করে", "Friends' blogs where everyone's posts link to each other's"), b: 2}
        ]},

      {id: "html", type: "lesson", tag: b("HTML", "HTML"),
        h: b("HTML ডকুমেন্টের গঠন", "The shape of an HTML document"),
        p: b("HTML মানে HyperText Markup Language। এটা প্রোগ্রামিং ভাষা নয়, **মার্কআপ ভাষা**: লেখার কোন অংশ কী, তা ট্যাগ দিয়ে চিহ্নিত করে।", "HTML stands for HyperText Markup Language. It isn't a programming language but a **markup language**: tags label what each part of the text is."),
        mock: {type: "code", file: "index.html", src: code("<!DOCTYPE html>", "<html>", "  <head>", "    <title>পাতার নাম (ট্যাবে দেখায়)</title>", "  </head>", "  <body>", "    <h1>যা পাতায় দেখা যাবে</h1>", "    <p>সব দৃশ্যমান লেখা body-র ভেতরে।</p>", "  </body>", "</html>")},
        terms: [
          [b("ট্যাগ", "Tag"), b("কোণ বন্ধনীর ভেতরের নির্দেশ, যেমন <p>। শেষ ট্যাগে / থাকে: </p>", "An instruction inside angle brackets, like <p>. The end tag has a /: </p>")],
          [b("কন্টেইনার ট্যাগ", "Container tag"), b("শুরু আর শেষ দুটোই থাকে: <b>লেখা</b>", "Has a start and an end: <b>text</b>")],
          [b("এম্পটি ট্যাগ", "Empty tag"), b("শেষ ট্যাগ নেই: <br>, <hr>, <img>", "No end tag: <br>, <hr>, <img>")],
          [b("অ্যাট্রিবিউট", "Attribute"), b("শুরুর ট্যাগে বাড়তি তথ্য: <img src=\"a.jpg\" width=\"200\">", "Extra information in the start tag: <img src=\"a.jpg\" width=\"200\">")]
        ]},

      {id: "tags", type: "lesson", tag: b("জরুরি ট্যাগ", "Key tags"),
        h: b("যে ট্যাগগুলো সবচেয়ে বেশি লাগে", "The tags you'll use most"),
        mock: {type: "table", cols: [b("ট্যাগ", "Tag"), b("কাজ", "What it does")], rows: [
          ["`<h1>` … `<h6>`", b("শিরোনাম, h1 সবচেয়ে বড়", "Headings; h1 is the largest")],
          ["`<p>`, `<br>`, `<hr>`", b("অনুচ্ছেদ, নতুন লাইন, আড়াআড়ি দাগ", "Paragraph, line break, horizontal rule")],
          ["`<b>`, `<i>`, `<u>`", b("মোটা, বাঁকা, নিচে দাগ", "Bold, italic, underline")],
          ["`<sub>`, `<sup>`", b("নিচে ছোট (H₂O), ওপরে ছোট (x²)", "Subscript (H₂O), superscript (x²)")],
          ["`<ul>`, `<ol>`, `<li>`", b("বুলেট তালিকা, নম্বর তালিকা, তালিকার আইটেম", "Bulleted list, numbered list, list item")],
          ["`<a href=\"…\">`", b("লিংক; target=\"_blank\" দিলে নতুন ট্যাবে খোলে", "A link; target=\"_blank\" opens a new tab")],
          ["`<img src=\"…\" alt=\"…\">`", b("ছবি; alt হলো ছবির লিখিত বর্ণনা", "An image; alt is a written description of it")],
          ["`<table>`, `<tr>`, `<th>`, `<td>`", b("সারণি, সারি, শিরোনাম ঘর, সাধারণ ঘর", "Table, row, header cell, data cell")]
        ]},
        box: {t: b("ছবিতে alt দিতে ভুলো না। ছবি লোড না হলে বা কেউ স্ক্রিন রিডার দিয়ে পাতা শুনলে alt-এর লেখাটাই পড়া হয়।", "Always give images alt text. If the picture doesn't load, or someone listens with a screen reader, the alt text is what they get.")}},

      {id: "htLab", type: "lab", lab: "html", gate: true, tag: b("ল্যাব", "Lab"),
        h: b("নিজের হাতে ওয়েবপেজ", "A web page by hand"),
        tnote: b("ভুল ট্যাগ বন্ধ না করলে কী হয়, ইচ্ছে করে দেখান: </b> বাদ দিলে বাকি পাতা মোটা হয়ে যায়।", "Show what happens with an unclosed tag: leave out </b> and the rest of the page turns bold.")},

      {id: "tables", type: "lesson", tag: b("সারণি", "Tables"),
        h: b("rowspan আর colspan", "rowspan and colspan"),
        p: b("একটা ঘরকে পাশের কয়েকটা কলাম জুড়ে ছড়াতে colspan, নিচের কয়েকটা সারি জুড়ে ছড়াতে rowspan দাও।", "Use colspan to stretch a cell across several columns, and rowspan to stretch it down several rows."),
        mock: {type: "code", file: "routine.html", src: code("<table border=\"1\">", "  <tr>", "    <th rowspan=\"2\">দিন</th>", "    <th colspan=\"2\">ক্লাস</th>", "  </tr>", "  <tr>", "    <th>১ম</th>  <th>২য়</th>", "  </tr>", "  <tr>", "    <td>রবি</td>  <td>ICT</td>  <td>পদার্থ</td>", "  </tr>", "</table>")},
        p2: b("এখানে \"দিন\" ঘরটা দুই সারি জুড়ে (rowspan=\"2\"), আর \"ক্লাস\" দুই কলাম জুড়ে (colspan=\"2\")। তাই দ্বিতীয় সারিতে মাত্র দুটি ঘর লিখতে হয়েছে।", "Here \"Day\" spans two rows (rowspan=\"2\") and \"Classes\" spans two columns (colspan=\"2\"). So the second row needs only two cells."),
        tnote: b("এই কোড লাইভ ল্যাবে বসিয়ে দেখান। তারপর rowspan বদলে কী হয়, শিক্ষার্থীরা অনুমান করুক।", "Paste this code into the live lab. Then let students predict what changes when rowspan changes.")},

      {id: "imgCase", type: "choice", tag: b("একটা ঘটনা", "A situation"),
        h: b("নিজের কম্পিউটারে আছে, সার্ভারে নেই", "Works on my computer, not on the server"),
        p: b("লামিয়া পাতায় লিখেছে <img src=\"Campus.JPG\">। নিজের ল্যাপটপে ছবি ঠিকঠাক এল, কিন্তু হোস্টিং সার্ভারে আপলোডের পর ছবির জায়গা ফাঁকা। সার্ভারে ফাইলের নাম campus.jpg।", "Lamia wrote <img src=\"Campus.JPG\">. The picture showed on her laptop, but after uploading to the hosting server the space is empty. On the server the file is called campus.jpg."),
        q: b("সমস্যাটা কোথায়?", "What's the problem?"),
        opts: [
          {t: b("সার্ভারে ইন্টারনেট ধীর", "The server's internet is slow"), s: 0,
            res: b("ধীর হলে ছবি দেরিতে আসত, একদম ফাঁকা থাকত না।", "Slow internet would delay the picture, not leave it blank.")},
          {t: b("JPG ফরম্যাট ওয়েবে চলে না", "JPG doesn't work on the web"), s: 1,
            res: b("JPG ওয়েবের সবচেয়ে প্রচলিত ফরম্যাটগুলোর একটা। সমস্যা অন্যখানে।", "JPG is one of the most common web formats. The problem is elsewhere.")},
          {t: b("বড়-ছোট হাতের অক্ষর মেলেনি; বেশির ভাগ সার্ভারে Campus.JPG আর campus.jpg আলাদা ফাইল", "The capital letters don't match; most servers treat Campus.JPG and campus.jpg as different files"), s: 2,
            res: b("ঠিক। উইন্ডোজ বড়-ছোট হাতের পার্থক্য প্রায় ধরে না, কিন্তু বেশির ভাগ ওয়েব সার্ভার ধরে। তাই ফাইলের নাম সবসময় ছোট হাতের অক্ষরে, ফাঁকা জায়গা ছাড়া রাখা নিরাপদ।", "Right. Windows mostly ignores letter case, but most web servers don't. Keep file names lowercase with no spaces to be safe.")}
        ]},

      {id: "publish", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("ওয়েবসাইট প্রকাশের ধাপ", "Steps to publish a website"),
        p: b("কলেজের বিজ্ঞান ক্লাবের সাইট সবার জন্য খুলে দিতে চাও। ধাপগুলো সাজাও।", "You want to put the college science club's site online. Order the steps."),
        steps: [
          b("কোন কোন পাতা থাকবে আর কাঠামো কেমন হবে, পরিকল্পনা", "Plan the pages and the structure"),
          b("HTML-এ পাতাগুলো লেখা", "Write the pages in HTML"),
          b("কয়েকটা ব্রাউজার আর ফোনে পরীক্ষা", "Test in several browsers and on a phone"),
          b("ডোমেইন নাম নিবন্ধন", "Register a domain name"),
          b("হোস্টিং সার্ভারে জায়গা নেওয়া", "Get space on a hosting server"),
          b("ফাইলগুলো সার্ভারে আপলোড", "Upload the files to the server"),
          b("আসল ঠিকানায় খুলে সব লিংক যাচাই", "Open the real address and check every link")],
        after: b("ডোমেইন আর হোস্টিং আগে-পরে নেওয়া যায়, তবে পাতাগুলো নিজের কম্পিউটারে পরীক্ষা করে নেওয়াটা সবসময় আপলোডের আগে।", "Domain and hosting can be done in either order, but always test the pages on your own computer before uploading.")},

      {id: "tagCatch", type: "game", game: "catch", need: 5, tag: b("খেলা", "Game"),
        h: b("সঠিক HTML ট্যাগ ধরো!", "Catch the real HTML tags!"),
        how: b("ওপর থেকে ট্যাগ পড়ছে। যেগুলো আসল HTML ট্যাগ, শুধু সেগুলোতে চাপ দাও। ৫টা ধরলেই জয়!", "Tags are falling. Tap only the real HTML tags. Catch 5 to win!"),
        target: b("আসল HTML ট্যাগ", "Real HTML tags"),
        items: [
          {t: "<p>", ok: true}, {t: "<img>", ok: true}, {t: "<table>", ok: true}, {t: "<a>", ok: true},
          {t: "<br>", ok: true}, {t: "<h1>", ok: true}, {t: "<li>", ok: true},
          {t: "<para>", ok: false}, {t: "<bold>", ok: false}, {t: "<heading>", ok: false}, {t: "<colour>", ok: false}
        ]},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("HTML এর পূর্ণরূপ কী?", "What does HTML stand for?"),
            o: ["Hyper Transfer Markup Language", "HyperText Markup Language", "High Text Making Language", "HyperText Machine Language"], a: 1, why: b("হাইপারটেক্সট মানে লিংকওয়ালা লেখা।", "Hypertext means text with links.")},
          {q: b("কোনটি এম্পটি ট্যাগ?", "Which is an empty tag?"),
            o: ["<p>", "<b>", "<br>", "<li>"], a: 2, why: b("<br>-এর কোনো শেষ ট্যাগ নেই।", "<br> has no end tag.")},
          {q: b("H₂O লিখতে কোন ট্যাগ লাগে?", "Which tag writes H₂O?"),
            o: ["<sub>", "<sup>", "<small>", "<u>"], a: 0, why: b("২ নিচে বসাতে subscript।", "Subscript puts the 2 below.")},
          {q: b("লিংক নতুন ট্যাবে খুলতে কোন অ্যাট্রিবিউট?", "Which attribute opens a link in a new tab?"),
            o: ["href=\"_new\"", "src=\"_blank\"", "alt=\"_blank\"", "target=\"_blank\""], a: 3, why: b("target বলে কোথায় খুলবে।", "target says where to open it.")},
          {q: b("একটা ঘরকে তিন কলাম জুড়ে ছড়াতে কোনটি?", "Which stretches a cell across three columns?"),
            o: ["rowspan=\"3\"", "colspan=\"3\"", "cols=\"3\"", "span=\"3\""], a: 1, why: b("col মানে কলাম।", "col means column.")},
          {q: b("সাইটের প্রথম পাতার ফাইলের নাম সাধারণত কী হয়?", "What is a site's first page usually named?"),
            o: ["home.doc", "start.htm", "index.html", "main.txt"], a: 2, why: b("সার্ভার ঠিকানায় index.html আগে খোঁজে।", "Servers look for index.html first.")},
          {q: b("উইকিপিডিয়ার মতো সাইটের কাঠামো কোনটি?", "What structure does a site like Wikipedia have?"),
            o: [b("লিনিয়ার", "Linear"), b("হায়ারার্কিক্যাল", "Hierarchical"), b("নেটওয়ার্ক", "Network"), b("কোনোটিই না", "None")], a: 2, why: b("যেকোনো লেখা যেকোনো লেখার সাথে যুক্ত।", "Any article links to any other.")},
          {q: b("পরীক্ষার ফল দেখার সাইট কোন ধরনের?", "A site that shows exam results is:"),
            o: [b("ডায়নামিক", "Dynamic"), b("স্ট্যাটিক", "Static"), b("লিনিয়ার", "Linear"), b("অফলাইন", "Offline")], a: 0, why: b("রোল নম্বর অনুযায়ী ডেটাবেজ থেকে আলাদা ফল দেখায়।", "It shows a different result from a database for each roll number.")},
          {q: b("<img> ট্যাগ সম্পর্কে—", "About the <img> tag:"),
            st: [b("এটি একটি এম্পটি ট্যাগ", "it is an empty tag"), b("src অ্যাট্রিবিউট ছবির ঠিকানা দেয়", "the src attribute gives the picture's address"), b("alt অ্যাট্রিবিউট ছবির আকার ঠিক করে", "the alt attribute sets the picture's size")],
            o: I2, a: 0, why: b("আকার ঠিক করে width আর height; alt হলো বর্ণনা।", "width and height set the size; alt is the description.")},
          {q: b("ওয়েবসাইট প্রকাশ করতে প্রয়োজন—", "To publish a website you need:"),
            st: [b("ডোমেইন নাম", "a domain name"), b("ওয়েব হোস্টিং", "web hosting"), b("সাইটের ফাইল", "the site's files")],
            o: I2, a: 3, why: b("তিনটিই লাগে।", "All three are needed.")}
        ],
        tnote: b("প্রতিটি ট্যাগের প্রশ্নের পর লাইভ ল্যাবে লিখে মিলিয়ে দেখা যায়।", "After each tag question, students can try it in the live lab.")},

      {id: "cq", type: "cq", h: b("সুমাইয়ার রুটিন পাতা", "Sumaiya's timetable page"),
        stem: [b("সুমাইয়া কলেজের ক্লাস রুটিনের জন্য নিচের কোডটি লিখেছে। সে চায় পাতার ওপরে কলেজের লোগো আর নিচে কলেজের সাইটের একটা লিংক থাকুক।", "Sumaiya wrote the code below for her college class timetable. She wants the college logo at the top of the page and a link to the college site at the bottom.")],
        code: code("<table border=\"1\">", "  <tr><th rowspan=\"2\">দিন</th><th colspan=\"2\">ক্লাস</th></tr>", "  <tr><th>১ম</th><th>২য়</th></tr>", "  <tr><td>রবি</td><td>ICT</td><td>রসায়ন</td></tr>", "</table>"),
        parts: [
          {lv: "k", m: 1, q: b("ওয়েব হোস্টিং কী?", "What is web hosting?"),
            ans: b("ওয়েবসাইটের ফাইলগুলো সবসময় চালু থাকা সার্ভারে রাখার সেবাকে ওয়েব হোস্টিং বলে, যাতে ইন্টারনেট থেকে যে কেউ সাইটটা দেখতে পারে।", "Web hosting is the service of keeping a website's files on an always-on server so anyone on the internet can view the site.")},
          {lv: "u", m: 2, q: b("কন্টেইনার ট্যাগ আর এম্পটি ট্যাগের পার্থক্য উদাহরণসহ ব্যাখ্যা করো।", "Explain the difference between container and empty tags, with examples."),
            ans: b("কন্টেইনার ট্যাগের শুরু ও শেষ দুটো অংশ থাকে, মাঝখানের লেখাকে প্রভাবিত করে, যেমন <b>লেখা</b>। এম্পটি ট্যাগের শেষ অংশ থাকে না, নিজেই একটা কাজ করে, যেমন <br> নতুন লাইন আনে।", "A container tag has a start and an end and affects the text between, as in <b>text</b>. An empty tag has no end tag and does one job by itself, as <br> starts a new line."),
            pts: [b("কন্টেইনার ট্যাগ ব্যাখ্যা ও উদাহরণ", "Container tag explained with example"), b("এম্পটি ট্যাগ ব্যাখ্যা ও উদাহরণ", "Empty tag explained with example")]},
          {lv: "a", m: 3, q: b("সুমাইয়ার চাওয়া অনুযায়ী লোগো আর লিংক যোগ করতে কোড লেখো। লিংকটা যেন নতুন ট্যাবে খোলে।", "Write code to add the logo and the link Sumaiya wants. The link should open in a new tab."),
            ans: b("ওপরে লোগোর জন্য <img> ট্যাগ (alt সহ), আর নিচে নতুন ট্যাবে খোলা লিংকের জন্য target=\"_blank\" সহ <a> ট্যাগ:", "An <img> tag (with alt) for the logo at the top, and an <a> tag with target=\"_blank\" at the bottom:"),
            code: code("<img src=\"logo.png\" alt=\"কলেজের লোগো\" width=\"120\">", "<!-- রুটিনের সারণি এখানে -->", "<a href=\"https://college.example.edu.bd\" target=\"_blank\">কলেজের সাইট</a>"),
            pts: [b("img ট্যাগ, src ও alt", "img tag with src and alt"), b("a ট্যাগ ও href", "a tag with href"), b("target=\"_blank\"", "target=\"_blank\"")]},
          {lv: "h", m: 4, q: b("কোডটি ব্রাউজারে কেমন দেখাবে, বিশ্লেষণ করো। শনিবারের দুটি ক্লাস যোগ করতে হলে কী পরিবর্তন লাগবে?", "Analyse how the code will look in a browser. What change is needed to add Saturday's two classes?"),
            ans: [b("প্রথম সারির \"দিন\" ঘরটি rowspan=\"2\" হওয়ায় দুই সারি জুড়ে থাকবে, আর \"ক্লাস\" ঘরটি colspan=\"2\" হওয়ায় দুই কলাম জুড়ে। দ্বিতীয় সারিতে \"দিন\"-এর নিচে জায়গা আগেই ভরা, তাই শুধু \"১ম\" আর \"২য়\" দুটি ঘর বসে। তৃতীয় সারিতে রবিবারের তিনটি ঘর: রবি, ICT, রসায়ন। সারণিটা তিন কলাম আর তিন সারির দেখাবে, চারপাশে দাগ থাকবে (border=\"1\")।", "\"Day\" in the first row spans two rows (rowspan=\"2\") and \"Classes\" spans two columns (colspan=\"2\"). In the second row the space under \"Day\" is already filled, so only \"1st\" and \"2nd\" sit there. The third row has Sunday's three cells: Sunday, ICT, Chemistry. The table shows three columns and three rows with borders (border=\"1\")."),
              b("শনিবার যোগ করতে </table>-এর আগে একটা নতুন সারি লাগবে: <tr><td>শনি</td><td>বাংলা</td><td>গণিত</td></tr>। তিনটি td দরকার, কারণ এই সারিতে কোনো ঘর ওপর থেকে ছড়িয়ে আসেনি।", "To add Saturday, insert a new row before </table>: <tr><td>Saturday</td><td>Bangla</td><td>Maths</td></tr>. It needs three td cells because no cell spans into this row from above.")],
            pts: [b("rowspan-এর প্রভাব", "Effect of rowspan"), b("colspan-এর প্রভাব", "Effect of colspan"), b("সারণির চেহারা বর্ণনা", "Describes the table's look"), b("নতুন সারির সঠিক কোড ও যুক্তি", "Correct new row code and reason")]}
        ],
        tnote: b("সৃজনশীল প্রশ্নের নম্বর বিভাজন: জ্ঞান ১, অনুধাবন ২, প্রয়োগ ৩, উচ্চতর দক্ষতা ৪। কোডটি লাইভ ল্যাবে বসিয়ে উত্তর যাচাই করা যায়।", "Marks: knowledge 1, understanding 2, application 3, higher skills 4. Students can paste the code into the live lab to check.")},

      {id: "end", type: "end"}
    ]
  };
})();
