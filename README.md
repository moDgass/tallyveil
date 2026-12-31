# TallyVeil

[Try TallyVeil](https://tallyveil.pages.dev/app) · [GitHub Pages copy](https://modgass.github.io/tallyveil/) · [Mohamed Gassama’s portfolio](https://modgass.github.io/)

Did a prompt change improve your chatbot’s answers? TallyVeil shuffles the old and new answers for each question so you can score them before seeing which is which.

## Run a review

1. Try the eight fictional campus help desk questions, or choose **New evaluation** to import a CSV or enter your own pairs.
2. Read the expected behavior and grade each reply independently. **Pass** means it meets the criteria, **Partial** means it covers some of them, and **Fail** means it misses a required outcome. Both replies can earn the same grade.
3. Choose **Highlight differences** to compare wording. Flag uncertain pairs or add notes. **Continue** moves to the next pair.
4. After scoring every pair, choose **Review results** and check your flags. **Reveal results** locks the scores and shows the version labels.
5. Inspect the changes, print a summary or export all scores, answers and notes as a CSV.
6. Review failed and partially correct answers. Flag any critical issues, record a proposed fix and grade the revised reply separately. The original scores and pass rates stay locked.

In the [fictional store example](https://modgass.github.io/tallyveil/?temporary=release), the pass rate improves but a refund promise still breaks the store’s policy. Select **Review issue** to test the revised response. A passing retest resolves that case only. Choose **Export retest CSV** to run another blind comparison through **New evaluation**. The CSV includes the review details, even though the scoring view hides them.

Choose **Allow autosave** to save grades in this browser or resume earlier work. Otherwise changes last for the current tab only. Before revealing results, select a different grade to change it or click the selected grade again to clear it. [Practice without saving](https://modgass.github.io/tallyveil/?temporary=sample) to try a fresh sample that resets on reload and leaves saved reviews untouched.

[Mohamed Gassama’s chatbot review](https://tallyveil.pages.dev/) covers 20 replies across 10 questions, with specific fixes and tests to run afterward.

## Input format

Use a UTF-8 CSV with the columns `Question`, `Expected behavior`, `Old answer` and `New answer`. An optional `Title` column supplies short names for the review queue. You can download a template from **New evaluation**. Each file can contain up to 250 pairs and 1 MB.

## Privacy

The app works with answers you supply. It doesn't call a model or upload reviews. With permission it saves them in local storage, accessible to other people using that profile and scripts on the same web origin. Use fictional examples. **Cookie settings** changes the preference. **Delete local data** erases the saved reviews and preference for this origin and browser profile after confirmation. Export any results you want to keep first.

The [Cloudflare app](https://tallyveil.pages.dev/app) and GitHub Pages store data separately. Read the [privacy policy](https://tallyveil.pages.dev/privacy) and [cookie policy](https://tallyveil.pages.dev/cookies) for details.

## Local use

Run `node preview.mjs` and open [the local app](http://127.0.0.1:5180/). Use HTTP for the browser's integrity checks. The app uses plain HTML, CSS and JavaScript. Inter is bundled under the [SIL Open Font License](fonts/inter-LICENSE.txt).

## Security and data handling

[Open a temporary workspace](https://modgass.github.io/tallyveil/?temporary) to work in one tab without reading or writing saved reviews. Reloading or closing that tab discards the session. Exports, printouts and clipboard copies can outlive the tab. Both modes are intended for non-sensitive examples.

TallyVeil checks saved reviews before displaying them. If validation fails it leaves the original data in place and works in memory. CSV imports require UTF-8, at most 64 columns, and one unambiguous column for each required field. Exports quote each cell and prefix possible spreadsheet formulas with an apostrophe. Import untrusted CSV columns as text in your spreadsheet.

The document policy blocks network connections from scripts and disallows inline scripts, form posts and embedded content. TallyVeil also checks for a top-level window before loading review data. After changing JavaScript or CSS, run `node integrity.mjs` and commit the updated `index.html` together with the assets. Run `node --test` before publishing.

## Reading a result

The transition table shows every score change, with the original score on each row and the revised score in each column. A shift from Fail to Partial improves an answer without changing the pass rate. **Gained pass** and **Lost pass** isolate crossings of the pass threshold. The change in percentage points uses unrounded counts. When pairs are flagged, the report also shows how the result changes if those pairs are excluded.

The sample is for trying the workflow. Generalizing to a deployment requires representative questions and a consistent scoring rubric. Run the offline tests with `node --test` on Node 22+.

### How much do disputed grades matter?

After revealing the scores, **Where scores moved** shows how the result changes if every flagged question could become either a gained or lost pass. The denominator stays fixed. In a review of 20 questions, one disputed pair with three net gains among the remaining 19 gives a range of +10 to +20 percentage points. The original scores stay locked.

**How strong is the paired evidence?** uses the two-sided exact McNemar test. Conditional on the number of pairs that cross the pass threshold, the null model assigns equal probability to either direction. Pairs with no crossing contribute to the overall pass rates but stay out of this test. A review with zero crossings has no test result. Interpret the value cautiously for related questions or a convenience sample.
