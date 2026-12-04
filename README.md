# Mistake tracker

A study page for any multiple-choice exam. Log every wrong answer from your mock tests, see where the mistakes cluster (by topic, by test and by type of error), then quiz yourself until the count reaches zero.

It started as my PRINCE2 7 Foundation tracker and is now set up so it can be reused for any exam.

## Set it up for a new exam

1. **Copy this repo.** Click **Use this template** (or **Fork**), or download the files.
2. **Turn on GitHub Pages:** Settings → Pages → *Deploy from a branch* → `main` / `(root)` → Save. The page will be at `https://<your-user>.github.io/<repo-name>/`.
3. **Open the page and click Settings.** Set:
   - the **title** and **subtitle**
   - the number of **answer options** (2 to 6)
   - your **tests** (short label like `MT1` for the heatmap, plus a longer name)
   - your **topics** (name and color)
   - your **types of error** (name, color and what it means)
4. Click **Save and export config.js**, and replace `config.js` in the repo with the downloaded file.

You can also edit `config.js` directly. Each field is explained at the top of the file.

## Log a mock test

1. Add the test in **Settings** if it's new.
2. Click **Add question** for each wrong answer: test, question number, topic and type of error. Add the question, options, your pick and the correct answer if you want to quiz yourself on it later.
3. When you're done, open **Data** → **Export questions.js** and replace `questions.js` in the repo. Then click **Discard my unsaved edits** so the browser copy and the file don't double up.

Or paste your results into a chat with Claude and ask for them to be added to the repo.

## What the page does

- **Heatmap:** mistakes per topic in each test, with a trend from the first to the latest test.
- **Left to fix:** goes down when you answer a question correctly in quiz mode.
- **Type of error:** click a type to filter. "What do these mean?" shows the meanings from your settings.
- **Cards:** click one to see the full question, your pick, the correct answer and why.
- **Quiz mode:** hides the answers. Pick an option to check it. Cards without saved options let you self-check with "I knew it" / "Not yet".
- **Repeat warning:** a question you got wrong in more than one test is flagged "Same Q, wrong 2x".

## Where things are saved

| What | Where | Permanent? |
| --- | --- | --- |
| Settings (title, tests, topics, error types) | `config.js` | Yes, once you replace the file in the repo |
| Questions | `questions.js` | Yes, once you replace the file in the repo |
| Quiz progress (what you've fixed) | Your browser | Only in that browser |

Edits you make in the page are saved in your browser straight away, so nothing is lost before you export. Each copy of the tracker keeps its own browser data, so several trackers on the same GitHub Pages site don't mix.

Settings can't delete a topic, error type or test that questions still use: move those questions first (edit the card and pick another topic). A test label that questions use can't be changed, but its name can.

## Files

- `index.html`: the page.
- `config.js`: title, tests, topics and types of error.
- `questions.js`: your wrong answers. It starts empty, and each field is explained at the top of the file.

## Question fields

| Field | Meaning |
| --- | --- |
| `test` | Test label from `config.js`, e.g. `"MT1"` |
| `q` | Question number in that test |
| `topic` | Topic id from `config.js` |
| `error` | Error type id from `config.js` |
| `trigger` | The words in the question that give the answer away |
| `question` | Full question text (`""` if not saved) |
| `options` | List of options (`[]` if not saved) |
| `pick` | Index of the option you chose (0 = a), `-1` if unknown |
| `correct` | Index of the correct option (0 = a), `-1` if unknown |
| `why` | One-line explanation or concept to remember |
| `estimated` | `true` if the error type is a guess (shown as "est.") |
