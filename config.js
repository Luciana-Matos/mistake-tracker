// Mistake tracker: settings for your exam.
//
// Edit this file to set up the tracker for a new exam, or use the Settings
// panel in the page and then "Export config.js" to replace this file.
//
// Fields:
//   title     Page title
//   subtitle  One line under the title
//   options   Number of answer options per question (2 to 6). Default 4 (a-d)
//   tests     Your mock tests, in order. id = short label shown in the heatmap
//             ("MT1"), name = longer label. A test with no mistakes still shows.
//   topics    Exam topics. id = short code used in questions.js, name, color
//   errors    Types of error. id = short code used in questions.js, name,
//             color, meaning (shown under "What do these mean?")
//   supabaseUrl, supabaseAnonKey
//             Optional. Fill both to turn on accounts and sync across devices
//             (see "Accounts and sync" in README.md). Leave empty to keep data in the browser.
//             The anon key is public by design; never put the service_role key here.

window.TRACKER_CONFIG = {
  supabaseUrl: "https://fcblxnxzuyrhjoefmevz.supabase.co",
  supabaseAnonKey: "sb_publishable_zGQ8Pvdn1lEUdnotbRP7Xw_ylQjgBME",


  title: "My mistake tracker",
  subtitle: "Every wrong answer from my mock tests, by topic and by type of error. Turn on quiz mode and get a question right to bring the count down.",
  options: 4,

  tests: [
    { id: "MT1", name: "Mock test 1" }
  ],

  topics: [
    { id: "topic1", name: "Topic 1", color: "#D85A30" },
    { id: "topic2", name: "Topic 2", color: "#7F77DD" },
    { id: "topic3", name: "Topic 3", color: "#1D9E75" }
  ],

  errors: [
    { id: "keyword",   name: "Missed key word",    color: "#1d4ed8", meaning: "Missed the word in the question that gives the answer" },
    { id: "oneword",   name: "One wrong word",     color: "#b91c1c", meaning: "Missed the word that made an option wrong" },
    { id: "notasked",  name: "True but not asked", color: "#be185d", meaning: "Picked a true statement about something else" },
    { id: "lookalike", name: "Look-alike term",    color: "#0e7490", meaning: "Mixed up two similar-sounding terms" },
    { id: "umbrella",  name: "Umbrella term",      color: "#7c3aed", meaning: "Picked the broad term instead of the precise one" },
    { id: "timing",    name: "Wrong order",        color: "#c2410c", meaning: "Picked an earlier or later step" },
    { id: "notq",      name: "NOT question",       color: "#4b5563", meaning: "Forgot the question asked for the odd one out" },
    { id: "unknown",   name: "Didn't know",        color: "#15803d", meaning: "Hadn't learned this yet" }
  ]
};
