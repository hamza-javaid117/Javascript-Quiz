let quiz = {
  math: [
    {
      question: "10 + 5 = ?",
      options: ["12", "15", "20"],
      correct: "15"
    },
    {
      question: "9 × 3 = ?",
      options: ["18", "27", "36"],
      correct: "27"
    },
    {
      question: "12 ÷ 4 = ?",
      options: ["2", "3", "4"],
      correct: "3"
    }
  ],
  science: [
    {
      question: "Water formula kya hai?",
      options: ["H2O", "CO2", "O2"],
      correct: "H2O"
    },
    {
      question: "what is sun?",
      options: ["Planet", "Star", "Moon"],
      correct: "Star"
    },
    {
      question: "Human body mein kitni bones hoti hain?",
      options: ["206", "150", "300"],
      correct: "206"
    }
  ]
};
let points = 0;
let choice = prompt("Math or Science").toLowerCase();
let userchoice = quiz[choice];

for (let i = 0; i < userchoice.length; i++) {

    let q = userchoice[i];

    let answer = prompt(q.question + "\n" + q.options.join("\n")).toLowerCase();

    if (answer === q.correct) {
        alert("Correct");
        points ++;
    } else {
        alert("Wrong");
        points --;
    }
    alert("Your points are:" + points)
}
if (points > 1) {
    alert("Good Performance")
} else {
    alert("Bad Performance, Try Again")
}