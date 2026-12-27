# TallyVeil

[Try TallyVeil](https://modgass.github.io/tallyveil/) · [Mohamed Gassama’s portfolio](https://modgass.github.io/)

Did a prompt change improve your chatbot’s answers? TallyVeil shuffles the old and new answers for each question so you can score them before seeing which is which.

## Run a review

1. Try the eight fictional campus help desk questions, or choose **New evaluation** to import a CSV or enter your own pairs.
2. Read the expected behavior. Score each answer **Fail**, **Partial** or **Pass**. Flag uncertain pairs and add notes as you go.
3. Check your flags, then select **Review results** to lock the scores and reveal the versions.
4. Inspect the changes, print a summary or export all scores, answers and notes as a CSV.

## Input format

Use a UTF-8 CSV with the columns `Question`, `Expected behavior`, `Old answer` and `New answer`. An optional `Title` column supplies short names for the review queue. You can download a template from **New evaluation**. Each file can contain up to 250 pairs and 1 MB.

## Privacy

The app works with answers you supply. It doesn't call a model or upload reviews. It saves them in your browser’s local storage, which is accessible to other people using that profile and to scripts on the same web origin. Use non-sensitive examples. Export your results before clearing browser data.

## Local use

Run `node preview.mjs` and open [the local app](http://127.0.0.1:5180/). Use HTTP for the browser's integrity checks. The app uses plain HTML, CSS and JavaScript. Inter is bundled under the [SIL Open Font License](fonts/inter-LICENSE.txt).

## Security and data handling

[Open a temporary workspace](https://modgass.github.io/tallyveil/?temporary) to work in one tab without reading or writing saved reviews. Reloading or closing that tab discards the session. Exports, printouts and clipboard copies can outlive the tab. Both modes are intended for non-sensitive examples.

TallyVeil checks saved reviews before displaying them. If validation fails it leaves the original data in place and works in memory. CSV imports require UTF-8, at most 64 columns, and one unambiguous column for each required field. Exports quote each cell and prefix possible spreadsheet formulas with an apostrophe. Import untrusted CSV columns as text in your spreadsheet.

The document policy blocks network connections from scripts and disallows inline scripts, form posts and embedded content. TallyVeil also checks for a top-level window before loading review data. After changing JavaScript or CSS, run `node integrity.mjs` and commit the updated `index.html` together with the assets. Run `node --test` before publishing.

## Reading a result

The transition table shows every score change, with the original score on each row and the revised score in each column. A shift from Fail to Partial improves an answer without changing the pass rate. **Gained pass** and **Lost pass** isolate crossings of the pass threshold. The change in percentage points uses unrounded counts. When pairs are flagged, the report also shows how the result changes if those pairs are excluded.

The sample is for trying the workflow. Generalizing to a deployment requires representative questions and a consistent scoring rubric. Run the offline tests with `node --test` on Node 22+.

