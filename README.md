# Mistake tracker

**Turn the questions you got wrong in mock tests into a study plan.**

You log every wrong answer from your practice exams. The tracker shows you where your mistakes cluster and why you make them. Then it quizzes you on them until the count reaches zero.

It works for any multiple-choice exam: a certification like PRINCE2, a language test, a driving theory test… You choose the topics and the types of mistakes.

**[Open the tracker](https://luciana-matos.github.io/mistake-tracker/)**: it works in any browser, on a computer, phone or tablet.

![The tracker's overview: progress, mistakes by topic and test, and types of error](docs/images/overview.png)

*The screenshots on this page use the example from [`examples/french-a2-b1-example.xlsx`](examples/french-a2-b1-example.xlsx): an English speaker learning French at A2–B1 level.*

---

## How it helps you study

```mermaid
flowchart LR
    A["📝 Take a mock test"] --> B["✍️ Log your wrong answers"]
    B --> C["🔍 See the patterns"]
    C --> D["🎯 Practise in quiz mode"]
    D --> A
```

1. **Take a mock test** as usual.
2. **Log the questions you got wrong**, one by one or all at once from a spreadsheet.
3. **See the patterns.** Which topics keep coming back? Are you getting better from one test to the next? Do you keep making the same *kind* of mistake?
4. **Practise in quiz mode.** Each question you now get right counts as "fixed".
5. Take the next mock test and repeat.

---

## A tour of the tracker

### Your progress at a glance

The four boxes at the top show how many mistakes are **left to fix**, how many you've **fixed**, your **progress**, and the **type of error you make most often**.

### Mistakes by topic and test

The grid shows each topic as a row and each mock test as a column.

- **Darker red** means more mistakes in that test. **Green** means none.
- **Trend** compares your first and latest tests: *Better*, *Fixed* or *Still there*.
- **Left to fix** goes down as you fix questions in quiz mode.
- Click a topic or a test to see only those questions.

In the example above, **Articles** went from 2 mistakes to 0 (fixed!), while **Subjonctif** is still there in every test. That's where to focus next.

### Why you got it wrong

Knowing the topic isn't enough. Knowing *why* you got it wrong helps you stop repeating it. Every mistake is tagged with a **type of error**, like *Missed trigger* or *Faux ami*. Click **What do these mean?** to see the definitions, or click a type to see only those questions.

### Your mistakes as cards

Each wrong answer is a card, colour-coded by topic.

![Mistake cards with topic, error type and trigger words](docs/images/cards.png)

Click a card to open it. You'll see the full question, the answer you picked in the mock test (red), the correct answer (green) and an explanation.

![An open card showing the question, your pick in red and the correct answer in green](docs/images/card-open.png)

**Trigger words** are the words in the question that give the answer away. Learning to spot them is half the battle.

### Quiz mode

Tick **Quiz mode** and the answers are hidden. Pick an option:

- **Right answer:** the card turns green, is marked *Fixed*, and the "left to fix" count goes down.
- **Wrong answer:** you can read the trigger words again and retry.

| Before you answer | After you get it right |
|---|---|
| ![A question in quiz mode with the answers hidden](docs/images/quiz-question.png) | ![The same question marked as fixed](docs/images/quiz-correct.png) |

Tick **Hide fixed** to see only what's left to work on.

---

## Set it up for your exam

Click **Settings** to make the tracker yours:

- the **title**
- the number of **answer options** (2 to 6)
- your **mock tests**
- your **topics**, each with a colour
- your **types of error**, each with a short explanation

![The Settings panel with tests and topics](docs/images/settings.png)

You can't delete a topic or test that questions still use, so nothing gets lost by accident.

<details>
<summary><b>Ideas for types of error</b></summary>

**For a certification exam (like PRINCE2):**

- Missed key word
- Wrong order (picked an earlier or later step)
- Wrong owner (picked the wrong role)
- Umbrella term (picked the broad term instead of the precise one)
- NOT question (forgot the question asked for the odd one out)

**For a language exam (like the French example):**

- English interference (translated word for word)
- Faux ami (a word that looks English but means something else)
- Missed trigger (a word like *il faut que* that decides the tense)
- Agreement (gender, plural)
- Look-alike forms (*ou/où*)

</details>

---

## Getting your mistakes in

There are three ways to add your mistakes:

```mermaid
flowchart LR
    A["✍️ One at a time<br/>Add question form"] --> P["👀 Check"]
    B["📊 Many at once<br/>Excel or Google Sheets"] --> P
    C["💬 Ask Claude<br/>Paste your results"] --> P
    P --> T["✅ In your tracker"]
```

### One at a time

Click **Add question** and fill in the form. Only the **test**, **question number**, **topic** and **type of error** are required. Add the question and the options if you want to quiz yourself on it later.

![The Add question form](docs/images/add-question.png)

### Many at once, from a spreadsheet

Click **Import**:

1. Download the **Excel template**, or the **CSV template** for Google Sheets.
2. Fill in one row per wrong answer.
3. Upload the file, or copy the rows and paste them in.
4. Check the **preview**, then click **Import**.

![The Import panel with the preview](docs/images/import-panel.png)

**What the template looks like.** The orange columns are required. The rest are optional.

![The Mistakes tab of the Excel template, filled in with the French example](docs/images/excel-template.png)

In Excel, the **Test**, **Topic** and **Error type** columns have **dropdowns** with your own lists. The **Lists** tab shows them with their meanings:

![The Lists tab with tests, topics and error types](docs/images/excel-lists.png)

**The preview** shows what will happen before anything is saved:

- how many rows are ready to import
- any rows with a problem, and why (for example "the correct answer is E, but there are only 4 options")
- **new** topics, error types or tests in the file, with the option to add them to your settings
- questions you already have, with the choice to **update** them or **keep yours**

**Export my mistakes to Excel** gives you all your mistakes in the same format, so you can edit them in Excel and import them back.

> 💡 **Want to try it?** Download [the French example](examples/french-a2-b1-example.xlsx) and import it into the tracker.

### Ask Claude

Paste your mock test results (or a screenshot) into a chat with Claude and ask for them to be turned into the import file.

---

## Use it on all your devices, and share it

Click **Sign in** and create an account with your email and a password. Your settings, mistakes and progress are then saved to your account. They show up on your **computer, phone and tablet**: just sign in with the same email.

![The sign-in panel](docs/images/sign-in.png)

You can **share the link** with friends or colleagues. Everyone creates their own account and sees **only their own** mistakes.

```mermaid
flowchart TB
    subgraph you["Your account"]
        L["💻 Laptop"]
        P["📱 Phone"]
        I["📱 iPad"]
    end
    subgraph friend["A friend's account"]
        F["💻 Their laptop"]
    end
    L <--> D[("☁️ Online database")]
    P <--> D
    I <--> D
    F <--> D
```

On a phone, the tracker fits the screen. To open it like an app, use **Share → Add to Home Screen** on iPhone or iPad, or **⋮ → Add to Home screen** on Android.

<img src="docs/images/mobile.png" alt="The tracker on a phone" width="300">

**Without an account,** the tracker still works, but everything stays in that one browser.

---

## Frequently asked questions

<details>
<summary><b>Is it free?</b></summary>

Yes. The page is hosted for free on GitHub Pages, and the database uses Supabase's free plan.

</details>

<details>
<summary><b>Who can see my mistakes?</b></summary>

Other users can't: each person only ever sees their own data. The **owner of the tracker** (whoever set up the database) can see everyone's data in the database's admin dashboard. Passwords are never visible to anyone.

</details>

<details>
<summary><b>How do I delete my account?</b></summary>

Click **Account → Delete my account** and type DELETE to confirm. Your account, settings, mistakes and progress are permanently deleted from every device. To keep a copy of your mistakes, first use **Import → Export my mistakes to Excel**.

</details>

<details>
<summary><b>Does it work offline?</b></summary>

Yes. Changes are saved on your device first and sent to your account when you're back online. A small line under the title shows whether everything is synced.

</details>

<details>
<summary><b>I forgot my password.</b></summary>

There's no "forgot password" button yet. Ask the owner of the tracker to reset it for you.

</details>

<details>
<summary><b>What if I use two devices at the same time?</b></summary>

Use one device at a time. If you make changes on two devices at once (for example, one of them offline), the device that syncs last wins, and the other device's changes are lost.

</details>

<details>
<summary><b>Can I make my own copy for a different exam?</b></summary>

Yes. Each person can already set their own topics and error types in **Settings**. If you want a completely separate tracker with its own link and database, see the [technical guide](docs/TECHNICAL.md).

</details>

---

## What's behind it

You don't need to know this to use the tracker, but if you're curious:

```mermaid
flowchart LR
    G["📁 GitHub<br/>stores the page"] -->|sends the page| B["🌐 Your browser<br/>runs the tracker"]
    B <-->|your data| S["☁️ Supabase<br/>logins and database"]
    B <-->|offline copy| D["💾 Your device"]
```

- **GitHub** stores the files that make up the tracker and publishes them as a website. It never sees your data.
- **Your browser** runs the tracker. Everything you see and click happens there.
- **Supabase** is an online database with a login system. It keeps one row per person, and a security rule makes sure each person can only read and change their own row.
- **Your device** keeps a copy of your data, so the tracker works offline and opens quickly.

**How it was made:** the tracker started as a PRINCE2 study page. It was then rebuilt with Claude, an AI assistant, so it could be reused for any exam, sync across devices, and import from Excel.

For setup and the technical details, see the **[technical guide](docs/TECHNICAL.md)**.
