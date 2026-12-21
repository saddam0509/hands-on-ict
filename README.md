<div align="center">

<img src="assets/icon.svg" width="96" alt="Tuni the bird, the site's mascot">

# হাতে-কলমে আইসিটি · Hands-on ICT

**মুখস্থ নয়, হাতে-কলমে শেখো।**
Free, interactive ICT lessons for Bangladeshi students, following the NCTB syllabus from Class 6 to Class 12.

Bangla first, English on one tap · No accounts · Works offline · Made for phones and classroom projectors

[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Lessons: CC BY-SA 4.0](https://img.shields.io/badge/lessons-CC%20BY--SA%204.0-lightgrey.svg)](LICENSE-CONTENT.md)
![No build step](https://img.shields.io/badge/build-none-brightgreen.svg)

<img src="docs/screenshots/home.png" alt="Home page in Bangla, with Tuni the bird on a laptop and the class picker" width="860">

</div>

## What it is

Every chapter of the ICT book becomes a short run of screens: a real-life story to start, a quick explanation, a game or a hands-on lab, then board-style questions with model answers. Students practise on their own. Teachers get a lesson plan for each chapter and a full-screen Present mode for the classroom.

It's a static site with no build step, no server code and no tracking. Progress is saved only in the student's own browser.

## Courses

A switch on the home page picks the course.

| Course | Classes | Chapters |
|---|---|---|
| **General** (school and college) | 6, 7, 8, 9-10, 11-12 (HSC) | 27 chapters, written for this site |
| **Madrasa** (Dakhil and Alim) | Dakhil 6, 7, 8, 9-10 and Alim | Same as general, plus two chapters only in the Dakhil 9-10 book: *the internet in my education* and *using databases* |
| **Technical** (SSC Vocational) | Class 9 Computer Application-1, Class 10 Computer Application-2 | Chapters that fit the topics, until the books' own chapter lists are matched |

## Screenshots

| Pick a course and class | A real-life story to start |
|---|---|
| <img src="docs/screenshots/courses.png" alt="Course switch set to Madrasa, showing Dakhil classes and Alim"> | <img src="docs/screenshots/scenario.png" alt="A fake virus warning popup with three choices to pick from"> |
| **Database lab** (Dakhil 9-10) | **Live HTML editor** (HSC) |
| <img src="docs/screenshots/lab-database.png" alt="A student table with a data entry form, sorting and filtering"> | <img src="docs/screenshots/lab-html.png" alt="HTML code on the left and the rendered page on the right"> |
| **Present mode** for teachers | **On a phone** |
| <img src="docs/screenshots/present-mode.png" alt="A sorting game shown full screen with large text and clicker controls"> | <img src="docs/screenshots/mobile.png" alt="A lesson screen on a narrow phone screen" width="300"> |

## Features

- **Bangla by default, English switch.** Every word on screen is in both languages. Code (Python, C, HTML, SQL) and its output stay in English.
- **Student mode:** one screen at a time. Some screens unlock Next only after the student tries them.
- **Teacher mode:** a lesson plan before each chapter (timings, discussion questions, homework), notes for the teacher, a "show all answers" button, and Next is never locked.
- **Present mode:** one step fills the screen for a projector. Move with a clicker or the arrow keys; `N` shows notes, `B` blanks the screen, `Esc` leaves.
- **Printable worksheet** for each chapter, with MCQs, the creative question and an answer key on a separate page.
- **Games:** scenario choices, sorting, putting steps in order, a loop tracer, board-style MCQs (including i/ii/iii) and creative questions (ক খ গ ঘ) with model answers.
- **Labs:** uninstall vs delete, troubleshooting, password strength, a spreadsheet with real formulas, pixels and resolution, binary switches, logic gates and a half adder, a live HTML editor, an SQL lab, network topologies, a word processor, an email lab and a database lab.
- **Real Python in the browser** ([Pyodide](https://pyodide.org)), served from the site itself, loaded only when a code screen opens, and stopped after 6 seconds if a loop never ends.
- **Works offline** after the first visit, through a service worker.
- **Private by design:** no accounts, no analytics, no outside fonts or scripts. "Clear my data" on the home page wipes the saved progress.

## Run it locally

Any static web server works:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080. Opening `index.html` straight from disk also works, except for Python and offline mode.

## Deploy

The repository root is the site. On Cloudflare Pages (or any static host), use no build command and `/` as the output directory. Bump `VERSION` in `sw.js` on every release so returning visitors get the new files.

## Tests

```bash
npm install
npm test
```

- `tests/ui.test.mjs` opens all 2,326 screen views (29 chapter files × Bangla and English × student and teacher, plus Present mode). It plays every game and lab, checks the course switch, and opens every worksheet.
- `tests/py.test.mjs` runs every Python exercise with real Python. Each solution passes its tests, each starter fails them, and the code in exam questions prints what the answer key says.

## Project layout

```
index.html            the app shell
sw.js                 offline support
assets/engine.js      screens, navigation, modes, Present mode
assets/labs.js        the interactive labs
assets/style.css      the design
assets/art.js         icons and Tuni the bird
assets/py/            Pyodide (Python in the browser)
assets/fonts/         Baloo Da 2 and Hind Siliguri
data/course.js        courses, classes and chapter lists
data/ui.js            interface text in Bangla and English
data/c<class>-<n>.js  one file per chapter (cd910-*.js are the Dakhil-only chapters)
tests/                the test suites
```

## Add a chapter

Copy `data/c910-2.js`, change the key (`"<class>-<chapter>"`), then add a `<script>` line in `index.html` and the file name in `sw.js`. Class and chapter names live in `data/course.js`. A chapter shows as playable as soon as its file registers.

## About the content

The teaching text is original, written for this site from each chapter's stated learning outcomes. It is not copied from the NCTB textbooks. This is an independent practice site, not an official NCTB or government publication. The textbooks themselves are free on NCTB's website.

Corrections from teachers are very welcome, especially on the Bangla wording and the exam-style questions. Please open an issue.

## License

- **Code:** [MIT](LICENSE)
- **Lesson content** (text, questions, answers, lesson plans): [CC BY-SA 4.0](LICENSE-CONTENT.md)
- **Third-party files** keep their own licences: Pyodide (MPL 2.0), the Python standard library (PSF), and the fonts (SIL OFL 1.1). See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

© 2026 Md. Saddam Hossain
