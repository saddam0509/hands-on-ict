/* Class 6, Chapter 6 (new in the 2027 book): Solving problems through programming.
   Built from news reports of the 2027 book's plan (story steps and Scratch). Original teaching text written for this site,
   not copied from the NCTB book. Check against the printed book once NCTB posts it. */
(function () {
  function b(bn, en) { return {bn: bn, en: en}; }

  window.ICT.chapters["6-6"] = {
    cls: "6", n: 6, mins: 90,
    title: b("প্রোগ্রামিংয়ের মাধ্যমে সমস্যা সমাধান", "Solving problems through programming"),
    blurb: b("একটা সমস্যাকে ছোট ছোট ধাপে ভাঙা, ধাপগুলো ঠিক ক্রমে সাজানো (অ্যালগরিদম), ব্লক দিয়ে রোবট চালানো, লুপ দিয়ে কাজ ছোট করা, আর স্ক্র্যাচে প্রথম প্রোগ্রাম।",
      "Breaking a problem into small steps, putting them in the right order (an algorithm), steering a robot with blocks, shortening work with loops, and a first program in Scratch."),
    outcomes: [
      b("একটা সমস্যাকে ছোট ছোট ধাপে ভাগ করতে পারবে", "Break a problem into small steps"),
      b("অ্যালগরিদম কী তা বলতে আর সহজ অ্যালগরিদম লিখতে পারবে", "Say what an algorithm is and write a simple one"),
      b("ব্লক জুড়ে নির্দেশ দিয়ে একটা কাজ করাতে পারবে", "Get a job done by joining instruction blocks"),
      b("লুপ দিয়ে একই কাজ বারবার করাতে পারবে", "Use a loop to repeat a job"),
      b("স্ক্র্যাচের স্টেজ, স্প্রাইট আর ব্লক চিনবে", "Recognise Scratch's stage, sprites and blocks"),
      b("প্রোগ্রামের ভুল খুঁজে ঠিক করতে (ডিবাগ করতে) পারবে", "Find and fix a mistake in a program (debug it)")
    ],
    summary: [
      b("কোনো কাজ শেষ করার জন্য ঠিক ক্রমে সাজানো ধাপগুলোকে অ্যালগরিদম বলে।", "An algorithm is the list of steps, in the right order, for finishing a job."),
      b("কম্পিউটার নিজে কিছু ভেবে নেয় না; তাকে স্পষ্ট আর ঠিক ক্রমের নির্দেশ দিতে হয়।", "A computer doesn't guess; it needs clear instructions in the right order."),
      b("কম্পিউটারের বোঝার মতো করে লেখা নির্দেশের তালিকাই প্রোগ্রাম।", "A program is a list of instructions written so a computer can follow them."),
      b("একই কাজ বারবার করাতে লুপ (পুনরাবৃত্তি) ব্যবহার করা হয়; এতে প্রোগ্রাম ছোট হয়।", "A loop repeats a job, which keeps a program short."),
      b("স্ক্র্যাচে টাইপ না করে রঙিন ব্লক জুড়ে প্রোগ্রাম বানানো যায়।", "In Scratch you build programs by joining coloured blocks instead of typing."),
      b("প্রোগ্রামের ভুলকে বাগ, আর ভুল খুঁজে ঠিক করাকে ডিবাগিং বলে।", "A mistake in a program is a bug; finding and fixing it is debugging.")
    ],
    teacher: {
      flow: [
        {m: 8, t: b("শুরুর প্রশ্ন: খেলনা রোবটকে নির্দেশ দেওয়া। একজন শিক্ষার্থীকে \"রোবট\" বানিয়ে ক্লাসে হাঁটিয়ে দেখান: \"বলটা নিয়ে এসো\" বললে সে কী করবে?", "Opening question: giving a toy robot orders. Make one student the \"robot\" and walk them across the room: what happens when you only say \"fetch the ball\"?")},
        {m: 12, t: b("সমস্যা সমাধানের চার ধাপ, তারপর ডিম সেদ্ধর ধাপ মেলানো। বোর্ডে ভুল ক্রম লিখে জিজ্ঞেস করুন কী হবে।", "The four problem-solving steps, then ordering the egg-boiling steps. Write a wrong order on the board and ask what would happen.")},
        {m: 20, t: b("রোবট খেলা, প্রথম তিন লেভেল। প্রজেক্টরে খুলে পুরো ক্লাসকে দিয়ে ব্লক বলিয়ে নিন, তারপর জোড়ায় খেলতে দিন।", "The robot game, first three levels. Open it on the projector and let the class call out the blocks, then let pairs play.")},
        {m: 12, t: b("লুপ: \"১০ বার হাততালি দাও\" দিয়ে শুরু করুন। তারপর লুপের লেভেলগুলো।", "Loops: start with \"clap 10 times\". Then the loop levels.")},
        {m: 15, t: b("স্ক্র্যাচ পরিচিতি, ব্লক বাছাই আর শব্দ মেলানো। কম্পিউটার থাকলে scratch.mit.edu খুলে একটা স্প্রাইট নড়িয়ে দেখান।", "Meet Scratch, block sorting and word matching. If there's a computer, open scratch.mit.edu and move a sprite.")},
        {m: 23, t: b("বাগ খোঁজা, সত্য-মিথ্যার রেস (দল করে), তারপর বহুনির্বাচনি আর সৃজনশীল প্রশ্ন।", "Bug hunting, the true-or-false race (in teams), then MCQs and the creative question.")}
      ],
      discuss: [
        b("সকালে ঘুম থেকে উঠে স্কুলে আসা পর্যন্ত তুমি যা যা করো, সেটা কি একটা অ্যালগরিদম? কোন ধাপ আগে-পরে হলে সমস্যা হবে?", "Is everything you do from waking up to reaching school an algorithm? Which steps would cause trouble if swapped?"),
        b("রোবট বা কম্পিউটারকে \"একটু সামনে যাও\" বললে কেন কাজ হয় না?", "Why doesn't \"go forward a bit\" work for a robot or a computer?"),
        b("লুপ না থাকলে ১০০ বার একই কাজ করাতে কী ঝামেলা হতো?", "Without loops, what trouble would it be to repeat a job 100 times?")
      ],
      homework: b("বাসায় চা বা শরবত বানানোর একটা অ্যালগরিদম লেখো (অন্তত ৬টি ধাপ)। এরপর একজন বড় কাউকে শুধু তোমার লেখা ধাপ দেখে কাজটা করতে বলো। কোথাও আটকে গেলে ধাপটা ঠিক করে আবার লেখো।",
        "Write an algorithm for making tea or a cold drink at home (at least 6 steps). Then ask a grown-up to do it using only your steps. Wherever they get stuck, fix that step and write it again.")
    },
    screens: [
      {id: "hook", type: "choice", tag: b("একটা প্রশ্ন", "A question"),
        h: b("মিতুর খেলনা রোবট", "Mitu's toy robot"),
        p: b("স্কুলের বিজ্ঞান মেলায় মিতু একটা খেলনা রোবট পেয়েছে। রোবটটা খুব বাধ্য, কিন্তু একটা সমস্যা আছে: যা বলা হয় ঠিক তা-ই করে, নিজে থেকে কিছু ভেবে নেয় না। ঘরের ওপাশে একটা বল পড়ে আছে।",
          "Mitu got a toy robot at the school science fair. It's very obedient, with one catch: it does exactly what it's told and never works anything out for itself. A ball is lying on the far side of the room."),
        q: b("কোন নির্দেশটা দিলে রোবট ঠিকঠাক বলটা আনতে পারবে?", "Which instruction will get the robot to fetch the ball properly?"),
        opts: [
          {t: b("\"বলটা নিয়ে এসো\"", "\"Fetch the ball\""), s: 0,
            res: b("রোবট জানে না বল কোথায়, কোন দিকে যেতে হবে, কতদূর। সে দাঁড়িয়েই থাকবে।", "The robot doesn't know where the ball is, which way to go or how far. It just stands there.")},
          {t: b("\"৩ ধাপ সামনে যাও, ডানে ঘোরো, ২ ধাপ সামনে যাও, বলটা তোলো\"", "\"Go 3 steps forward, turn right, go 2 steps forward, pick up the ball\""), s: 2,
            res: b("একদম ঠিক। ছোট ছোট, স্পষ্ট ধাপ, ঠিক ক্রমে। কম্পিউটার আর রোবটকে এভাবেই নির্দেশ দিতে হয়। এই অধ্যায়ে আমরা এমন নির্দেশ লেখাই শিখব।", "Exactly. Small, clear steps in the right order. That's how you instruct computers and robots, and it's what this chapter is about.")},
          {t: b("\"তাড়াতাড়ি যাও আর তাড়াতাড়ি ফিরে এসো\"", "\"Go quickly and come back quickly\""), s: 0,
            res: b("কোথায় যাবে, কী আনবে, কিছুই বলা নেই। \"তাড়াতাড়ি\" শুনে রোবট ভুল দিকেও ছুটতে পারে!", "It doesn't say where to go or what to bring. Told to hurry, the robot might race off the wrong way!")}
        ]},

      {id: "steps", type: "lesson", tag: b("সমস্যা সমাধান", "Problem solving"),
        h: b("বড় কাজ, ছোট ছোট ধাপ", "Big job, small steps"),
        p: b("যেকোনো সমস্যা, হোক অঙ্ক বা ঘর গোছানো, এক লাফে সমাধান হয় না। ভালো সমাধানকারীরা কয়েকটা ধাপে এগোয়। প্রোগ্রামাররাও ঠিক এভাবেই কাজ করেন।",
          "No problem, whether it's a sum or tidying a room, gets solved in one jump. Good problem solvers move in a few steps, and programmers work exactly the same way."),
        ordered: true,
        pts: [
          b("**সমস্যাটা বোঝো:** আসলে কী করতে হবে? কী কী আছে, কী লাগবে?", "**Understand the problem:** what exactly has to be done? What do you have, and what do you need?"),
          b("**ছোট ভাগে ভাঙো:** বড় কাজটাকে কয়েকটা ছোট কাজে ভাগ করো।", "**Break it down:** split the big job into a few small ones."),
          b("**ধাপগুলো সাজাও:** কোনটার পর কোনটা, ঠিক ক্রমে লেখো। এটাই অ্যালগরিদম।", "**Put the steps in order:** write which comes after which. That's an algorithm."),
          b("**করে দেখো, ভুল হলে ঠিক করো:** ধাপ মেনে কাজটা করো, কোথাও আটকালে ধাপটা বদলাও।", "**Try it, fix what's wrong:** follow the steps, and change any step where you get stuck.")
        ],
        box: {t: b("**অ্যালগরিদম** মানে কোনো কাজ শেষ করার জন্য ঠিক ক্রমে সাজানো ধাপের তালিকা। রান্নার রেসিপিও একরকম অ্যালগরিদম!", "An **algorithm** is a list of steps, in the right order, for finishing a job. A recipe is a kind of algorithm too!")}},

      {id: "egg", type: "order", tag: b("ধাপ মেলাও", "Put in order"),
        h: b("ডিম সেদ্ধর অ্যালগরিদম", "An algorithm for boiling an egg"),
        p: b("বড়দের সাথে রান্নাঘরে ডিম সেদ্ধ করবে। ধাপগুলো এলোমেলো হয়ে গেছে। ঠিক ক্রমে সাজাও।", "You're boiling an egg in the kitchen with a grown-up. The steps got jumbled. Put them in order."),
        steps: [
          b("হাঁড়িতে পানি নাও", "Put water in a pot"),
          b("পানিতে ডিমটা আস্তে করে রাখো", "Gently put the egg in the water"),
          b("চুলা জ্বালাও", "Light the stove"),
          b("১০ মিনিট সেদ্ধ হতে দাও", "Let it boil for 10 minutes"),
          b("চুলা বন্ধ করো", "Turn off the stove"),
          b("ডিমটা ঠান্ডা পানিতে তুলে রাখো", "Move the egg into cold water")
        ],
        after: b("চুলা বন্ধ করার ধাপটা আগে চলে এলে ডিম সেদ্ধই হতো না, আর ভুলে গেলে বিপদ! অ্যালগরিদমে ধাপের ক্রম তাই খুব জরুরি।", "If \"turn off the stove\" came too early the egg would never cook, and forgetting it is dangerous! That's why order matters so much in an algorithm.")},

      {id: "prog", type: "lesson", tag: b("প্রোগ্রাম", "Programs"),
        h: b("অ্যালগরিদম থেকে প্রোগ্রাম", "From algorithm to program"),
        p: b("কম্পিউটার আমাদের মুখের ভাষা বোঝে না। তাই অ্যালগরিদমটাকে এমনভাবে লিখতে হয় যেন কম্পিউটার বুঝতে পারে। কম্পিউটারের জন্য লেখা এই নির্দেশের তালিকাকে বলে **প্রোগ্রাম**, আর লেখার কাজটাকে **প্রোগ্রামিং**।",
          "A computer doesn't understand the way we talk. So the algorithm has to be written in a way the computer can follow. That list of instructions is a **program**, and writing it is **programming**."),
        terms: [
          [b("নির্দেশ", "Instruction"), b("একটা ছোট আদেশ, যেমন \"এক ধাপ এগোও\"", "One small command, like \"move one step\"")],
          [b("প্রোগ্রাম", "Program"), b("কম্পিউটারের জন্য ঠিক ক্রমে সাজানো নির্দেশের তালিকা", "A list of instructions, in order, for a computer")],
          [b("ব্লক প্রোগ্রামিং", "Block programming"), b("টাইপ না করে রঙিন ব্লক জুড়ে নির্দেশ দেওয়া; নতুনদের জন্য সবচেয়ে সহজ", "Giving instructions by joining coloured blocks instead of typing; the easiest way to start")]
        ],
        box: {t: b("পরের খেলায় তুমি রোবটের প্রোগ্রামার। ব্লক বেছে প্রোগ্রাম বানাবে, তারপর \"চালাও\" চাপলে রোবট ঠিক সেটাই করবে, একটুও বেশি-কম না।", "In the next game you're the robot's programmer. Pick blocks to build a program, press Run, and the robot does exactly that, no more and no less.")}},

      {id: "robo1", type: "game", game: "robot", tag: b("খেলা", "Game"),
        h: b("রোবটকে পতাকায় পৌঁছে দাও", "Get the robot to the flag"),
        how: b("ব্লকে চাপ দিয়ে প্রোগ্রাম বানাও, তারপর ▶ চালাও। তীরচিহ্ন দেখায় রোবট কোন দিকে মুখ করে আছে। গাছে ধাক্কা লাগলে চলবে না!", "Tap blocks to build a program, then press ▶ Run. The arrow shows which way the robot faces. Don't bump into the trees!"),
        levels: [
          {map: ["S...G"], dir: 1, hint: b("রোবট ডান দিকে মুখ করে আছে। পতাকা কয় ঘর দূরে?", "The robot faces right. How many squares away is the flag?")},
          {map: ["S..", "#..", "G.."], dir: 1, hint: b("নিচে নামতে হলে আগে ঘুরতে হবে। ডানে ঘুরলে রোবটের মুখ কোন দিকে যায়?", "To go down you'll have to turn first. Which way does the robot face after turning right?")},
          {map: ["S.#..", "#.#.#", "#...G"], dir: 1, hint: b("আঙুল দিয়ে পথটা আগে দেখে নাও, তারপর ব্লক সাজাও।", "Trace the path with your finger first, then lay out the blocks.")}
        ],
        tnote: b("ব্লক ছাড়াই আগে খেলুন: একজন শিক্ষার্থী রোবট, বাকিরা প্রোগ্রামার। \"এগোও, ডানে ঘোরো\" বললে রোবট-শিক্ষার্থী শুধু তা-ই করবে।", "Play it unplugged first: one student is the robot, the rest are programmers. When they say \"forward, turn right\", the robot-student does only that.")},

      {id: "loop", type: "lesson", tag: b("লুপ", "Loops"),
        h: b("একই কাজ বারবার: লুপ", "The same job again and again: loops"),
        p: b("শিক্ষক বললেন, \"১০ বার হাততালি দাও।\" তিনি তো ১০ বার \"হাততালি দাও, হাততালি দাও…\" বলেননি! একবার কাজটা বলে কতবার করতে হবে বলে দিয়েছেন। প্রোগ্রামেও এভাবে একই নির্দেশ বারবার চালানো যায়। একে বলে **লুপ** বা পুনরাবৃত্তি।",
          "Your teacher says \"clap 10 times\". They don't say \"clap, clap, clap…\" ten times! They name the job once and say how many times to do it. A program can repeat instructions the same way. That's called a **loop**."),
        mock: {type: "table", cols: [b("লুপ ছাড়া", "Without a loop"), b("লুপ দিয়ে", "With a loop")], rows: [
          [b("এগোও, এগোও, এগোও, এগোও, এগোও, এগোও (৬টি ব্লক)", "forward ×6 written out (6 blocks)"), b("🔁 ৬ বার: এগোও (২টি ব্লক)", "🔁 6 times: forward (2 blocks)")]
        ]},
        box: {t: b("পরের খেলায় ব্লকের সংখ্যা বাঁধা। লুপ ছাড়া পারবে না! \"লুপ শুরু\" চাপো, ভেতরের ব্লক দাও, তারপর \"লুপ শেষ\"। লুপ ব্লকে চাপ দিলে কতবার ঘুরবে তা বদলায়।", "In the next game the number of blocks is limited, so you'll need a loop! Press Start loop, add the blocks inside, then End loop. Tap the loop block to change how many times it repeats.")}},

      {id: "robo2", type: "game", game: "robot", tag: b("খেলা", "Game"),
        h: b("লুপ দিয়ে ছোট প্রোগ্রাম", "Short programs with loops"),
        how: b("এবার ব্লক গুনে গুনে দিতে হবে। একই ধাপ বারবার এলে লুপে ভরে দাও।", "Blocks are limited now. When the same steps repeat, put them in a loop."),
        levels: [
          {map: ["S.......G"], dir: 1, max: 3, loop: true, hint: b("৮ ঘর যেতে হবে, কিন্তু ব্লক মাত্র ৩টি।", "8 squares to go, but only 3 blocks.")},
          {map: ["S..#", "....", "#...", ".#.G"], dir: 1, max: 5, loop: true, hint: b("সিঁড়ির মতো পথ: এগোও, ডানে ঘোরো, এগোও, বাঁয়ে ঘোরো… কোন অংশটা বারবার আসছে?", "A staircase: forward, turn right, forward, turn left… which part keeps repeating?")}
        ],
        tnote: b("দ্বিতীয় লেভেলে শিক্ষার্থীরা আটকালে বোর্ডে লুপ ছাড়া পুরো পথ লিখে দেখান, তারপর জিজ্ঞেস করুন কোন চারটা ব্লক বারবার আসছে।", "If students get stuck on the second level, write the whole path without a loop on the board and ask which four blocks keep repeating.")},

      {id: "scratch", type: "lesson", tag: b("স্ক্র্যাচ", "Scratch"),
        h: b("স্ক্র্যাচের সাথে পরিচয়", "Meet Scratch"),
        p: b("স্ক্র্যাচ হলো ব্লক জুড়ে প্রোগ্রাম বানানোর একটা বিনা মূল্যের সফটওয়্যার। এটা বানিয়েছে আমেরিকার এমআইটি মিডিয়া ল্যাব। স্ক্র্যাচ দিয়ে গল্প, অ্যানিমেশন আর ছোট গেম বানানো যায়।",
          "Scratch is free software for building programs out of blocks, made by the MIT Media Lab in the US. You can make stories, animations and small games with it."),
        fig: "scratch",
        terms: [
          [b("স্টেজ", "Stage"), b("যে জায়গায় তোমার প্রোগ্রাম চলতে দেখা যায়", "Where you see your program running")],
          [b("স্প্রাইট", "Sprite"), b("স্টেজের চরিত্র বা জিনিস, যেমন বিড়ালটা; একে নড়ানো, কথা বলানো যায়", "A character or object on the stage, like the cat; you can make it move and talk")],
          [b("ব্লক", "Block"), b("একেকটা নির্দেশ; রং দেখে বোঝা যায় কোন দলের, যেমন নীল = গতি, বেগুনি = চেহারা, কমলা = নিয়ন্ত্রণ", "One instruction; its colour shows its group, e.g. blue = motion, purple = looks, orange = control")],
          [b("স্ক্রিপ্ট", "Script"), b("একসাথে জোড়া লাগানো কয়েকটা ব্লক, অর্থাৎ একটা ছোট প্রোগ্রাম", "Several blocks snapped together, a small program")]
        ],
        box: {t: b("ইন্টারনেট থাকলে ব্রাউজারে scratch.mit.edu খুলেই স্ক্র্যাচ চালানো যায়। ইন্টারনেট ছাড়া চালাতে চাইলে বড়দের সাহায্যে \"স্ক্র্যাচ অ্যাপ\" নামিয়ে নেওয়া যায়।", "With internet you can run Scratch by opening scratch.mit.edu in a browser. To use it offline, a grown-up can help you download the Scratch app.")}},

      {id: "blockSort", type: "sort", tag: b("বাছাই খেলা", "Sorting game"),
        h: b("কোন ব্লক কোন দলের?", "Which group does each block belong to?"),
        buckets: [b("গতি (নীল)", "Motion (blue)"), b("চেহারা (বেগুনি)", "Looks (purple)"), b("নিয়ন্ত্রণ (কমলা)", "Control (orange)")],
        items: [
          {t: b("১০ ধাপ এগোও", "move 10 steps"), b: 0},
          {t: b("১৫ ডিগ্রি ঘোরো", "turn 15 degrees"), b: 0},
          {t: b("মাউসের দিকে মুখ করো", "point towards the mouse"), b: 0},
          {t: b("\"হ্যালো!\" বলো", "say \"Hello!\""), b: 1},
          {t: b("রং বদলাও", "change colour"), b: 1},
          {t: b("লুকিয়ে যাও", "hide"), b: 1},
          {t: b("১০ বার পুনরাবৃত্তি করো", "repeat 10"), b: 2},
          {t: b("১ সেকেন্ড অপেক্ষা করো", "wait 1 second"), b: 2}
        ]},

      {id: "words", type: "game", game: "match", tag: b("খেলা", "Game"),
        h: b("জোড়া মেলাও", "Match the pairs"),
        how: b("দুটো কার্ড উল্টাও। শব্দ আর তার মানে মিললে কার্ড দুটো খোলা থাকবে। কম চালে সব মেলাতে পারো?", "Flip two cards. If a word and its meaning match, they stay open. Can you match them all in few moves?"),
        pairs: [
          [b("অ্যালগরিদম", "Algorithm"), b("কাজ শেষ করার সাজানো ধাপ", "Ordered steps to finish a job")],
          [b("প্রোগ্রাম", "Program"), b("কম্পিউটারের জন্য লেখা নির্দেশ", "Instructions written for a computer")],
          [b("লুপ", "Loop"), b("একই কাজ বারবার করা", "Doing a job again and again")],
          [b("বাগ", "Bug"), b("প্রোগ্রামের ভুল", "A mistake in a program")],
          [b("স্প্রাইট", "Sprite"), b("স্ক্র্যাচের চরিত্র", "A character in Scratch")],
          [b("স্টেজ", "Stage"), b("যেখানে প্রোগ্রাম চলতে দেখা যায়", "Where the program is seen running")]
        ]},

      {id: "bug", type: "choice", tag: b("বাগ খোঁজো", "Bug hunt"),
        h: b("রাফির বর্গ হচ্ছে না", "Rafi's square won't close"),
        p: b("রাফি স্ক্র্যাচে বিড়ালকে দিয়ে একটা বর্গ আঁকাতে চায়। সে লিখল: \"৪ বার পুনরাবৃত্তি করো: ১০০ ধাপ এগোও, ৬০ ডিগ্রি ঘোরো\"। চালিয়ে দেখল, দাগগুলো জোড়া লাগছে না, বর্গ হচ্ছে না।",
          "Rafi wants the Scratch cat to draw a square. He wrote: \"repeat 4: move 100 steps, turn 60 degrees\". When he ran it, the lines didn't meet and there was no square."),
        q: b("রাফির প্রোগ্রামে বাগটা কোথায়?", "Where is the bug in Rafi's program?"),
        opts: [
          {t: b("৪ বারের বদলে ৫ বার পুনরাবৃত্তি করতে হবে", "It should repeat 5 times, not 4"), s: 0,
            res: b("বর্গের বাহু চারটা, তাই ৪ বারই ঠিক। সমস্যা অন্য জায়গায়।", "A square has four sides, so 4 is right. The problem is somewhere else.")},
          {t: b("প্রতি কোণে ৬০ নয়, ৯০ ডিগ্রি ঘুরতে হবে", "Each corner needs a 90-degree turn, not 60"), s: 2,
            res: b("ঠিক ধরেছ! বর্গের প্রতিটা কোণ ৯০ ডিগ্রি। ভুলটা খুঁজে ঠিক করার এই কাজকে বলে ডিবাগিং। প্রোগ্রামাররা প্রতিদিনই এটা করেন।", "Spot on! Every corner of a square is 90 degrees. Finding and fixing a mistake like this is called debugging, and programmers do it every day.")},
          {t: b("কম্পিউটারটা নষ্ট", "The computer is broken"), s: 0,
            res: b("কম্পিউটার ঠিক তা-ই করেছে যা বলা হয়েছিল। ভুলটা নির্দেশে।", "The computer did exactly what it was told. The mistake is in the instructions.")}
        ]},

      {id: "race", type: "game", game: "race", secs: 12, tag: b("খেলা", "Game"),
        h: b("সত্য না মিথ্যা? রেস!", "True or false? Race!"),
        how: b("প্রতিটা কথা পড়ে তাড়াতাড়ি বলো ঠিক না ভুল। তিনটা হার্ট আছে, ভুল হলে একটা যাবে।", "Read each statement and say quickly whether it's true or false. You have three hearts, and a wrong answer costs one."),
        qs: [
          {t: b("কম্পিউটার নিজে থেকে বুঝে নেয় আমরা কী চাই।", "A computer works out by itself what we want."), a: false, why: b("কম্পিউটার শুধু স্পষ্ট নির্দেশ মানতে পারে।", "A computer can only follow clear instructions.")},
          {t: b("অ্যালগরিদমের ধাপের ক্রম বদলালে ফলও বদলে যেতে পারে।", "Changing the order of an algorithm's steps can change the result."), a: true, why: b("ডিম সেদ্ধর আগেই চুলা বন্ধ করলে কী হয়, মনে আছে?", "Remember what happens if you turn off the stove too early?")},
          {t: b("স্ক্র্যাচে কোড টাইপ না করে ব্লক জুড়ে প্রোগ্রাম বানানো হয়।", "In Scratch you join blocks instead of typing code."), a: true, why: b("এজন্যই নতুনদের জন্য স্ক্র্যাচ সহজ।", "That's why Scratch is easy for beginners.")},
          {t: b("লুপ ব্যবহার করলে প্রোগ্রাম লম্বা হয়ে যায়।", "Using a loop makes a program longer."), a: false, why: b("উল্টো, লুপ প্রোগ্রামকে ছোট করে।", "The opposite: a loop makes it shorter.")},
          {t: b("প্রোগ্রামের ভুল খুঁজে ঠিক করাকে ডিবাগিং বলে।", "Finding and fixing a mistake in a program is called debugging."), a: true},
          {t: b("একটা সমস্যার সমাধান কেবল একভাবেই করা যায়।", "A problem can only ever be solved one way."), a: false, why: b("একই পতাকায় পৌঁছানোর একাধিক পথ থাকতে পারে।", "There can be several paths to the same flag.")},
          {t: b("বড় সমস্যাকে ছোট ছোট ভাগে ভাঙলে সমাধান সহজ হয়।", "Breaking a big problem into small parts makes it easier to solve."), a: true},
          {t: b("স্ক্র্যাচে স্টেজের চরিত্রকে স্প্রাইট বলে।", "In Scratch, a character on the stage is called a sprite."), a: true}
        ],
        tnote: b("ক্লাসে দুই দলে ভাগ করে খেলুন। শিক্ষক মোডে টাইমার বন্ধ থাকে, তাই আলোচনা করে উত্তর দেওয়ার সময় পাবে।", "Play it with the class in two teams. The timer is off in teacher mode, so teams have time to talk it over.")},

      {id: "mcq", type: "mcq", tag: b("পরীক্ষার প্রস্তুতি", "Exam practice"), h: b("বহুনির্বাচনি প্রশ্ন", "Multiple-choice questions"),
        qs: [
          {q: b("কোনো কাজ শেষ করার ঠিক ক্রমে সাজানো ধাপগুলোকে কী বলে?", "What are the ordered steps for finishing a job called?"),
            o: [b("অ্যালগরিদম", "Algorithm"), b("হার্ডওয়্যার", "Hardware"), b("ইন্টারনেট", "Internet"), b("স্প্রাইট", "Sprite")], a: 0,
            why: b("অ্যালগরিদম মানে সাজানো ধাপ।", "An algorithm is a set of ordered steps.")},
          {q: b("একই নির্দেশ বারবার চালাতে কী ব্যবহার করা হয়?", "What is used to run an instruction again and again?"),
            o: [b("বাগ", "A bug"), b("লুপ", "A loop"), b("স্টেজ", "The stage"), b("মাউস", "A mouse")], a: 1,
            why: b("লুপ মানে পুনরাবৃত্তি।", "A loop means repetition.")},
          {q: b("স্ক্র্যাচে প্রোগ্রাম বানানো হয় কীভাবে?", "How are programs made in Scratch?"),
            o: [b("লম্বা কোড টাইপ করে", "By typing long code"), b("ছবি এঁকে", "By drawing pictures"), b("ব্লক জুড়ে", "By joining blocks"), b("কথা বলে", "By speaking")], a: 2,
            why: b("স্ক্র্যাচ ব্লকভিত্তিক।", "Scratch is block-based.")},
          {q: b("প্রোগ্রামের ভুলকে কী বলে?", "What is a mistake in a program called?"),
            o: [b("বাগ", "Bug"), b("লুপ", "Loop"), b("স্ক্রিপ্ট", "Script"), b("ব্লক", "Block")], a: 0,
            why: b("ভুল খুঁজে ঠিক করা হলো ডিবাগিং।", "Fixing it is debugging.")},
          {q: b("বর্গ আঁকতে প্রতিটি কোণে কত ডিগ্রি ঘুরতে হয়?", "How many degrees do you turn at each corner to draw a square?"),
            o: [b("৪৫", "45"), b("৬০", "60"), b("৯০", "90"), b("১৮০", "180")], a: 2,
            why: b("বর্গের প্রতিটি কোণ সমকোণ, ৯০ ডিগ্রি।", "Each corner of a square is a right angle, 90 degrees.")},
          {q: b("সমস্যা সমাধানের প্রথম ধাপ কোনটি?", "What is the first step in solving a problem?"),
            o: [b("প্রোগ্রাম চালানো", "Running the program"), b("সমস্যাটা বোঝা", "Understanding the problem"), b("ভুল ঠিক করা", "Fixing mistakes"), b("লুপ বানানো", "Making a loop")], a: 1,
            why: b("আগে বুঝতে হবে আসলে কী করতে হবে।", "First you must understand what really needs doing.")},
          {q: b("স্ক্র্যাচে নীল রঙের \"১০ ধাপ এগোও\" ব্লকটি কোন দলের?", "Which group does Scratch's blue \"move 10 steps\" block belong to?"),
            o: [b("চেহারা", "Looks"), b("শব্দ", "Sound"), b("নিয়ন্ত্রণ", "Control"), b("গতি", "Motion")], a: 3,
            why: b("নড়াচড়ার ব্লকগুলো গতির দলে।", "Movement blocks are in the Motion group.")}
        ]},

      {id: "cq", type: "cq", h: b("নিশাতের স্কুলব্যাগ", "Nishat's school bag"),
        stem: [b("নিশাত প্রতিদিন সকালে স্কুলব্যাগ গোছাতে গিয়ে কিছু না কিছু ভুলে যায়। তার বড় ভাই বলল, \"রাতে একটা তালিকা বানাও: কী কী লাগবে, কোনটার পর কোনটা ঢোকাবে। তারপর সকালে শুধু তালিকা মেনে চলো।\" নিশাত তালিকা বানাল, আর পরের দিন কিছুই ভুলল না। স্কুলে শিক্ষক বললেন, নিশাতের তালিকাটা আসলে একটা অ্যালগরিদম।",
          "Every morning Nishat forgets something while packing her school bag. Her older brother says, \"Make a list tonight: what you need and what goes in after what. In the morning, just follow the list.\" Nishat makes the list, and the next day she forgets nothing. At school her teacher says Nishat's list is really an algorithm.")],
        parts: [
          {lv: "k", m: 1, q: b("অ্যালগরিদম কী?", "What is an algorithm?"),
            ans: b("কোনো কাজ শেষ করার জন্য ঠিক ক্রমে সাজানো ধাপগুলোর তালিকাকে অ্যালগরিদম বলে।", "An algorithm is a list of steps, in the right order, for finishing a job.")},
          {lv: "u", m: 2, q: b("কম্পিউটারকে কেন স্পষ্ট ও ধাপে ধাপে নির্দেশ দিতে হয়?", "Why must a computer get clear, step-by-step instructions?"),
            ans: b("কম্পিউটার নিজে থেকে কিছু ভেবে নিতে পারে না, যা বলা হয় শুধু তা-ই করে। নির্দেশ অস্পষ্ট হলে বা কোনো ধাপ বাদ পড়লে সে কাজটা ভুল করবে বা থেমে যাবে।",
              "A computer can't work things out for itself; it does only what it's told. If an instruction is vague or a step is missing, it gets the job wrong or stops."),
            pts: [b("নিজে ভাবতে পারে না", "It can't think for itself"), b("অস্পষ্ট হলে ভুল হয়", "Vague instructions cause mistakes")]},
          {lv: "a", m: 3, q: b("নিশাতের জন্য ব্যাগ গোছানোর একটি অ্যালগরিদম লেখো (অন্তত ৫টি ধাপ)।", "Write an algorithm for Nishat to pack her bag (at least 5 steps)."),
            ans: b("১. রুটিন দেখে কাল কোন কোন ক্লাস আছে জেনে নাও। ২. সেই বিষয়ের বই আর খাতা টেবিলে রাখো। ৩. বাড়ির কাজের খাতা আছে কি না দেখে নাও। ৪. কলম, পেনসিল, রাবার পেনসিল বক্সে ভরো। ৫. সব একে একে ব্যাগে ঢোকাও। ৬. পানির বোতল ব্যাগের পাশে রাখো, সকালে ভরে নেবে।",
              "1. Check the timetable for tomorrow's classes. 2. Put those subjects' books and notebooks on the table. 3. Check the homework notebook is there. 4. Fill the pencil box with pens, pencils and an eraser. 5. Put everything in the bag one by one. 6. Leave the water bottle beside the bag to fill in the morning."),
            pts: [b("অন্তত ৫টি ধাপ", "At least 5 steps"), b("ধাপগুলো ঠিক ক্রমে", "Steps in a sensible order"), b("প্রতিটি ধাপ স্পষ্ট", "Each step is clear")]},
          {lv: "h", m: 4, q: b("তালিকা মেনে চলায় নিশাতের সমস্যার সমাধান কেন হলো, বিশ্লেষণ করো। এর সাথে প্রোগ্রামিংয়ের মিল কোথায়?", "Analyse why following the list solved Nishat's problem. How is it like programming?"),
            ans: [b("আগে নিশাত মনে রেখে রেখে কাজ করত, তাই তাড়াহুড়োয় কোনো একটা ধাপ বাদ পড়ত। তালিকায় সব ধাপ ঠিক ক্রমে লেখা থাকায় সকালে আর মনে রাখার দরকার হয়নি; শুধু ধাপ মেনে চললেই কাজ শেষ।",
                "Before, Nishat worked from memory, so in a rush she skipped a step. With every step written down in order, she didn't need to remember anything in the morning; following the steps was enough."),
              b("প্রোগ্রামিংয়েও ঠিক এমনটাই হয়: প্রোগ্রামার আগে থেকে ধাপগুলো সাজিয়ে লিখে রাখেন, কম্পিউটার সেগুলো একটা একটা করে মেনে চলে। কোথাও ভুল হলে নিশাত যেমন তালিকা ঠিক করবে, প্রোগ্রামারও তেমনি প্রোগ্রাম ডিবাগ করেন।",
                "Programming works the same way: the programmer writes the steps in order beforehand, and the computer follows them one at a time. If something goes wrong, just as Nishat would fix her list, the programmer debugs the program.")],
            pts: [b("মনে রাখার ঝামেলা দূর হলো", "No need to remember"), b("ঠিক ক্রমে সব ধাপ", "All steps in order"), b("প্রোগ্রামিংয়ের সাথে মিল", "The link to programming"), b("ভুল হলে ঠিক করা (ডিবাগিং)", "Fixing mistakes (debugging)")]}
        ]},

      {id: "end", type: "end"}
    ]
  };
})();
