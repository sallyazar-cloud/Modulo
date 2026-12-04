# Modulo

Modulo is a colorful English-learning site that can also be packaged as an offline Android and iOS app with Capacitor.

## Use it

Open `index.html` in a modern web browser to visit the hub. No account or internet connection is needed. To run Modulo as a mobile app, see [Mobile app](#mobile-app).

The top-right **Resources** menu is the main navigation: expand KG 1–KG 3 or Grades 1–9 to find that class's activities. Grades 1–9 include Vocabulary, Grammar, Listening, Speaking, Reading, and Writing; KG levels retain Vocabulary, Grammar, Reading, and Writing.

Grade 1 lessons follow the workbook's CP plan, Grade 2 follows CE1, and Grade 3 follows CE2. Grade 4 follows CM1 and Grade 5 follows CM2 in the supplied French programme for foreign and regional languages. Each CM grade covers all 18 competency strands across five periods. Grade 6 maps to sixième, Grade 7 to cinquième, Grade 8 to quatrième, and Grade 9 to troisième in the supplied collège English programme. Their periods follow the cultural axes and display the stage's CEFR targets, objectives, success criteria, suggested tasks, and six competencies: vocabulary, grammar, listening, speaking (including interaction and mediation), reading, and writing. Grades 7–9 include the relevant required country focus: the United Kingdom, Ireland, or the United States. Listening tasks can be played aloud.

### Grade 9 year pathway

The Grade 9 activities provide a differentiated Easy, Medium, and Hard progression across six periods: meeting others; work past, present, and future; journeys and migration; language and media; forms of engagement; and the United States. Each period integrates vocabulary and spelling, grammar in context, reading and listening inference with evidence, structured speaking and interaction, and a writing project with scaffolds and a review checklist. The US period explicitly addresses the programme's required US cultural axis. The national programme requires five of the six cultural axes, including the US axis; this site's pathway includes all six.

The programme specifies end-of-year CEFR targets of A2 for LVB and B1 for LVA. This pathway is an adapted learning resource, not a prescribed national period-by-period sequence; teachers can adjust its order, texts, timings, and projects to their class. Listening uses browser speech synthesis when available, with an accessible transcript fallback. Spoken-task completion is a learner self-reflection, not an automated assessment of speech.

Each period now includes an Easy, Medium, or Hard case-study prompt adapted from the Eduscol implementation examples. The examples include encounters in fiction and art; work organization, gender roles, and teen work; internal migration, destination narratives, and Caribbean tourism; multilingualism and accent; rights advocacy, art, and community service; and Chicago, post-war opportunities, and US media influence. These are optional entry points for the activities, not required works or a fixed sequence. The activity panel links directly to the source PDF.

Period 1 also adapts the supplied “Meeting Others · Troisième P1” lesson into the existing pathway: a fictional Lyon–Boston school exchange supports vocabulary and spelling, grammar in context, inference with a written evidence check, listening, speaking and mediation, and an exchange-blog project. Cultural and school-rule comparisons are framed as the experiences of the fictional students and schools, not claims about every school or person in either country.

Programme references:

- [Ministry of Education, English programme for collège, Annexe 3 (PDF)](https://www.education.gouv.fr/sites/default/files/annexe-3-programme-d-anglais-pour-les-classes-de-coll-ge-440358.pdf) — Grade 9 targets and competencies (pp. 25–29), cultural axes (pp. 25–27).
- [Académie de Versailles, Exemples de mise en œuvre en anglais au collège (PDF)](https://anglais.ac-versailles.fr/IMG/pdf/exemples_mise_en_oeuvre_anglais_college.pdf) — implementation examples.
- [Eduscol, Exemples pour la mise en œuvre des programmes de collège — anglais (PDF)](https://eduscol.education.gouv.fr/sites/default/files/document/exemplesmiseenoeuvreanglaiscollegepdf-111873.pdf) — adaptable third-year examples (PDF pp. 14–18).
- [Académie de Versailles, Annexe 3 (PDF)](https://anglais.ac-versailles.fr/IMG/pdf/ensel621_annexe3.pdf) — supplementary copy of the programme annex.

The home page introduces Modulo and points to the Grade 6 resource library, where the alphabet, colors, school supplies, and classroom commands are grouped under Vocabulary, and the basket-of-fruits story is under Reading. These featured standalone worksheets are linked from Grade 6 only; the grade-specific activity menus remain available for every class. Grade 6 Grammar teaches have/has in Period 1 (people and characters), with a link to the full timed grammar practice.

The seasonal Christmas look is isolated in `assets/christmas-theme.css`, with custom winter banner and app icon artwork in `assets/brand/`. The year-round kid-friendly styling (larger text and buttons, level stars, playful cards) lives in `assets/kids.css`, and `assets/celebrate.js` shows a short confetti burst when a learner gets every answer right (skipped when the device asks for reduced motion).

## Mobile app

Modulo uses Capacitor to package the existing website as a native Android and iOS app. Lessons, styles, images, and fonts are bundled with the app, so the learning activities work offline. The app identifier is `com.modulo.learning`.

Requirements:

- Node.js 22 or newer and npm.
- Android Studio and the Android SDK to build and run Android.
- macOS with Xcode to build and run iOS.

Install the JavaScript dependencies with `npm install`. To add and open the Android project, run `npm run cap:add:android` once, then `npm run android`. On a Mac, use `npm run cap:add:ios` once, then `npm run ios`. The build scripts copy the site pages and assets into `www/` before Capacitor syncs them to the native projects. Keep the generated Android and iOS project folders under version control after adding them.

## Worksheets

- **Basics & Vocabulary:** [The Alphabet](./alphabet.html), [Colors](./colors.html), [School Supplies](./school-supplies.html), and [Classroom Language: Commands & Actions](./classroom-language.html). Each has clearly separated Easy, Medium, and Hard levels, timed question sets and matching games, animated feedback, and drag-and-drop matching with a click-to-match alternative.
- **Grade 6 Grammar:** Period 1 covers have/has for people and characters, with a link to the full timed practice for positive forms, negatives, and questions.
- **Reading Comprehension:** [The Basket of Colorful Fruits](./reading/basket-of-fruits.html) — an original illustrated story, a timed fruit picture matching game, and a comprehension quiz with clearly separated Easy, Medium, and Hard levels and answer feedback.
- **Writing:** the grade activity pages include age-progressive writing prompts with space to draft a response.

The interactive worksheets use short sets, clear instructions, instant feedback, progress tracking, and an optional one-question-at-a-time mode. Grade activities offer clearly separated Easy, Medium, and Hard challenge levels, timed practice, and retry feedback. The site uses the locally hosted Andika typeface, with a clearer Arial capital `I` glyph, distributed under the SIL Open Font License in `assets/fonts/OFL.txt`.
