// Cache DOM elements
const questionText = document.getElementById("questionText");
const answerButtons = document.querySelectorAll(".answerBtn");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

// Office trivia questions (correctAnswer is a STRING; answers will be shuffled)
const questions = [
  {
    question: "📄 What company do they work for?",
    answers: ["Dunder Mifflin", "Wernham Hogg", "Pied Piper", "Vance Refrigeration"],
    correctAnswer: "Dunder Mifflin",
  },
  {
    question: "🔥 Who actually started the fire?",
    answers: ["Ryan", "Dwight", "Michael", "Creed"],
    correctAnswer: "Ryan",
  },
  {
    question: "🥨 What’s Stanley’s favorite day?",
    answers: ["Pretzel Day", "Casual Friday", "Beach Day", "Diversity Day"],
    correctAnswer: "Pretzel Day",
  },
  {
    question: "🎬 What is Michael’s movie called?",
    answers: ["Threat Level Midnight", "Agent Scarn", "Scranton Nights", "Midnight Danger"],
    correctAnswer: "Threat Level Midnight",
  },
  {
    question: "🧊 What prank does Jim famously do to Dwight?",
    answers: ["Stapler in Jell-O", "Replaces chair wheels", "Steals his phone", "Hides his glasses"],
    correctAnswer: "Stapler in Jell-O",
  },
  {
    question: "🧑‍💼 Dwight’s title is…",
    answers: ["Assistant Regional Manager", "Assistant to the Regional Manager", "Regional Manager", "Assistant Manager"],
    correctAnswer: "Assistant to the Regional Manager",
  },
  {
    question: "💍 Who does Pam marry?",
    answers: ["Jim", "Roy", "Andy", "Dwight"],
    correctAnswer: "Jim",
  },
  {
    question: "🎤 Michael performs which song as a ringtone?",
    answers: ["My Humps", "Single Ladies", "Bye Bye Bye", "Toxic"],
    correctAnswer: "My Humps",
  }
];

// Spicy lines (used at the end if you miss even one)
const noSnackLines = [
  'No snacks. 😐\n"Did I stutter?"',
  'No snacks. 😐\n"This meeting could have been an email."',
  'No snacks. 😐\n"That was very Toby of you."',
  'No snacks. 😐\n"I’m not superstitious, but I am a little stitious."',
  'No snacks. 😐\n"Identity theft is not a joke, Jim!"'
];

// Winner lines (perfect score)
const snackLines = [
  'Perfect score. Snacks approved. 🏆🍿\n"I am Beyoncé, always."',
  'Perfect score. Snacks approved. 🏆🍿\n"Fact. This is a fact."',
  'Perfect score. Snacks approved. 🏆🍿\n"Assistant to the Regional Manager energy."'
];

let currentQuestionIndex = 0;
let score = 0;

// Fisher-Yates shuffle (clean + reliable)
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadQuestion() {
  // Enable Next during quiz
  nextBtn.disabled = false;

  const current = questions[currentQuestionIndex];

  // Set question text
  questionText.textContent = current.question;

  // Shuffle answers and compute correct index after shuffle
  const shuffledAnswers = shuffleArray(current.answers);
  current.correctIndex = shuffledAnswers.indexOf(current.correctAnswer);

  // Fill buttons
  answerButtons.forEach((btn, i) => {
    btn.textContent = shuffledAnswers[i];
    btn.disabled = false;
  });

  // Clear feedback
  feedback.textContent = "";
}

function handleAnswerClick(event) {
  const clickedIndex = Number(event.target.dataset.index);
  const current = questions[currentQuestionIndex];

  // Disable all answer buttons after selection
  answerButtons.forEach(btn => (btn.disabled = true));

  if (clickedIndex === current.correctIndex) {
    feedback.textContent = "✅ Correct bestie 😌";
    score++;
  } else {
    const correctText = current.correctAnswer;
    feedback.textContent = `❌ Nope.\nCorrect answer: "${correctText}"`;
  }
}

answerButtons.forEach(btn => {
  btn.addEventListener("click", handleAnswerClick);
});

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;

  // More questions left -> load next
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
    return;
  }

  // End of quiz
  questionText.textContent = "🏁 Quiz Complete!";
  answerButtons.forEach(btn => (btn.disabled = true));
  nextBtn.disabled = true;

  // Perfect score only gets snacks
  if (score === questions.length) {
    const line = snackLines[Math.floor(Math.random() * snackLines.length)];
    feedback.textContent = line + `\n\nFinal Score: ${score}/${questions.length}`;
  } else {
    const line = noSnackLines[Math.floor(Math.random() * noSnackLines.length)];
    feedback.textContent = line + `\n\nFinal Score: ${score}/${questions.length}`;
  }
});

// Load first question on page load
loadQuestion();
 
