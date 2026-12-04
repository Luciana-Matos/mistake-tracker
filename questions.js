// Mistake tracker: question data.
//
// Every wrong answer from your mock tests lives here. It starts empty.
// Add questions with the "Add question" form in the page, then use
// Data → "Export questions.js" to replace this file. Or add entries by hand.
//
// Fields:
//   test      Test id from config.js, e.g. "MT1"
//   q         Question number in that test
//   topic     Topic id from config.js
//   error     Error type id from config.js
//   trigger   The words in the question that give the answer away
//   question  Full question text ("" if not saved)
//   options   Array of options ([] if not saved)
//   pick      Index (0 = a) of the option you chose, -1 if unknown
//   correct   Index (0 = a) of the correct option, -1 if unknown
//   why       One-line explanation / concept to remember
//   estimated true if the error type was guessed (shown as "est.")
//
// Example:
//   {test:"MT1",q:12,topic:"topic1",error:"keyword",trigger:"first step",
//    question:"What is the first step of ...?",options:["...","...","...","..."],
//    pick:2,correct:0,why:"The first step is always ..."}

window.TRACKER_QUESTIONS = [
];
