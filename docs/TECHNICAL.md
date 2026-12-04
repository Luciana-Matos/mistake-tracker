# Mistake tracker: technical guide

This page is for setting up your own copy and for the details behind the scenes. For a friendly overview, see the [main README](../README.md).

A study page for any multiple-choice exam. Log every wrong answer from your mock tests, see where the mistakes cluster (by topic, by test and by type of error), then quiz yourself until the count reaches zero.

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

## Import many questions at once

Click **Import** in the page.

1. **Get the template:** an **Excel template** (with dropdowns for your tests, topics and error types, a Lists tab with their meanings, and a How to tab), or a **CSV template** for Google Sheets.
2. **Fill it in:** one row per wrong answer. Only **Test**, **Question number**, **Topic** and **Error type** are required. Write them by name, as they appear in Settings. Answers are letters (A, B, C…). Put `yes` in **Guess?** if you're not sure about the error type.
3. **Upload it** (`.xlsx` or `.csv`), or copy the rows in Excel or Google Sheets, including the header row, and paste them into the box.
4. **Check the preview** before anything is saved. It shows:
   - how many rows are ready, and which can't be imported and why
   - new tests, topics or error types it found, with the option to add them to your settings
   - questions that already exist, with the choice to update them or keep yours

**Export my mistakes to Excel** gives you all your mistakes in the same format, so you can edit them in Excel and import them back.

Columns can be in any order, extra columns are ignored, and some other header names work too (for example `Q`, `Answer` or `Explanation`).

## What the page does

- **Heatmap:** mistakes per topic in each test, with a trend from the first to the latest test.
- **Left to fix:** goes down when you answer a question correctly in quiz mode.
- **Type of error:** click a type to filter. "What do these mean?" shows the meanings from your settings.
- **Cards:** click one to see the full question, your pick, the correct answer and why.
- **Quiz mode:** hides the answers. Pick an option to check it. Cards without saved options let you self-check with "I knew it" / "Not yet".
- **Repeat warning:** a question you got wrong in more than one test is flagged "Same Q, wrong 2x".

## Where things are saved

**With an account (sync turned on):** settings, questions and progress are saved to your account in Supabase and show up on every device where you sign in. Each person only sees their own data. A copy is kept on the device, so the page still works offline and syncs when you reconnect.

**Without an account:** everything is saved in that browser only.

`config.js` and `questions.js` in the repo are the starting point for everyone: the default settings, and any questions everyone should start with. Your own changes sit on top of them.

Each copy of the tracker keeps its own browser data, so several trackers on the same GitHub Pages site don't mix.

## Accounts and sync

Sync uses [Supabase](https://supabase.com) (free plan). People sign in with an email and password. To set it up for your copy:

1. Create a Supabase project.
2. In **SQL Editor**, run [`supabase/setup.sql`](../supabase/setup.sql). It creates one table, with security rules so each person can only read and change their own row.
3. In **Authentication → Sign In / Providers → Email**, turn off **Confirm email**. Supabase's free email service only sends to the project owner, so confirmation emails wouldn't reach anyone else.
4. In **Project Settings → API**, copy the **Project URL** and the **anon public key** into `supabaseUrl` and `supabaseAnonKey` in `config.js`.

The anon key is meant to be public, and the security rules protect the data. Never put the `service_role` key or the database password in the repo.

The first time someone creates an account, any data already in their browser moves into the account. If the same person edits on two devices at the same time, the last change saved wins.

Supabase pauses free projects after a week with no activity. If sign-in stops working, open the project in Supabase and click **Restore**.

People can delete their own account from **Account → Delete my account**. This calls the `delete_my_account()` database function in `setup.sql`, which deletes their login and, through the cascade, their data row. The function only ever deletes the signed-in person's own account.

There's no "forgot password" button yet. The project owner can reset a password in Supabase under **Authentication → Users**.

Settings can't delete a topic, error type or test that questions still use: move those questions first (edit the card and pick another topic). A test label that questions use can't be changed, but its name can.

## Files

- `index.html`: the page.
- `config.js`: title, tests, topics, types of error and the Supabase connection.
- `supabase/setup.sql`: the database table and security rules for sync.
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
