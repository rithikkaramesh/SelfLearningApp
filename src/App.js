import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const languages = {
    Java: ["Variables", "OOP", "Loops", "Exceptions", "Collections"],
    Python: ["Variables", "Functions", "Loops", "OOP", "Modules"],
    JavaScript: ["Variables", "Functions", "DOM", "Events", "Promises"],
    C: ["Variables", "Pointers", "Loops", "Functions", "Structures"]
  };

  const [page, setPage] = useState("landing");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedConcept, setSelectedConcept] = useState("");
  const [conceptDetails, setConceptDetails] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [timer, setTimer] = useState(15);
  const [darkMode, setDarkMode] = useState(false);

  const correctSound = new Audio("/correct.mp3");
  const wrongSound = new Audio("/wrong.mp3");

  // TIMER
  useEffect(() => {
    if (page === "quiz" && timer > 0) {
      const interval = setInterval(() => {
        setTimer(timer - 1);
      }, 1000);
      return () => clearInterval(interval);
    }

    if (timer === 0 && page === "quiz") {
      nextQuestion();
    }

  }, [timer, page]);

  function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  function generateConceptDetails(language, concept) {
    return [
      `${concept} in ${language} is a core programming principle used in real-world applications.`,
      `Mastering ${concept} improves structured development practices.`,
      `It builds strong problem-solving skills and logical thinking.`,
      `${concept} is frequently asked in technical interviews.`,
      `Understanding ${concept} allows scalable and maintainable code.`,
      `Professional systems heavily rely on ${concept}.`,
      `Continuous practice ensures mastery of ${concept}.`
    ];
  }

  function generateQuestionBank(language, topic) {
    return shuffle([
      {
        q: `What is ${topic} in ${language}?`,
        correct: "A core programming concept",
        options: shuffle([
          "A core programming concept",
          "A hardware device",
          "A cooking method",
          "A networking cable"
        ])
      },
      {
        q: `Why is ${topic} important?`,
        correct: "Improves code structure",
        options: shuffle([
          "Improves code structure",
          "Deletes programs",
          "Stops compilation",
          "Increases screen size"
        ])
      },
      {
        q: `${topic} helps in?`,
        correct: "Logical thinking",
        options: shuffle([
          "Logical thinking",
          "Gaming performance",
          "Camera zoom",
          "Internet browsing"
        ])
      },
      {
        q: `Incorrect use of ${topic} causes?`,
        correct: "Logical errors",
        options: shuffle([
          "Logical errors",
          "Better UI",
          "Faster laptop",
          "More RAM"
        ])
      },
      {
        q: `Best way to learn ${topic}?`,
        correct: "Practice coding",
        options: shuffle([
          "Practice coding",
          "Avoid coding",
          "Ignore syntax",
          "Memorize blindly"
        ])
      }
    ]);
  }

  function startQuiz(language, topic) {
    const bank = generateQuestionBank(language, topic);
    setQuestions(bank.slice(0, 5));
    setScore(0);
    setCurrentQ(0);
    setTimer(15);
    setPage("quiz");
  }

  function handleAnswer(option) {
    setSelectedOption(option);

    if (option === questions[currentQ].correct) {
      setScore(score + 1);
      correctSound.play();
    } else {
      wrongSound.play();
    }

    setTimeout(() => {
      nextQuestion();
    }, 1000);
  }

  function nextQuestion() {
    setSelectedOption(null);
    setTimer(15);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      speakResult();
      setPage("result");
    }
  }

  function speakResult() {
    const speech = new SpeechSynthesisUtterance(
      `You scored ${score} out of 5`
    );
    window.speechSynthesis.speak(speech);
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>

      <div className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️" : "🌙"}
      </div>

      {page === "landing" && (
        <div className="glass-card">
          <h1>Programming Learning Hub</h1>
          <p>Master programming concepts with structured theory and interactive quizzes.</p>
          <button onClick={() => setPage("home")}>Start Learning</button>
        </div>
      )}

      {page === "home" && (
        <div className="glass-card">
          <h2>Select Language</h2>
          {Object.keys(languages).map((lang) => (
            <button key={lang} onClick={() => {
              setSelectedLanguage(lang);
              setPage("concepts");
            }}>
              {lang}
            </button>
          ))}
        </div>
      )}

      {page === "concepts" && (
        <div className="glass-card">
          <h2>{selectedLanguage} Concepts</h2>
          {languages[selectedLanguage].map((concept) => (
            <button key={concept} onClick={() => {
              setSelectedConcept(concept);
              setConceptDetails(generateConceptDetails(selectedLanguage, concept));
              setPage("details");
            }}>
              {concept}
            </button>
          ))}
        </div>
      )}

      {page === "details" && (
        <div className="glass-card">
          <h2>{selectedConcept}</h2>
          {conceptDetails.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <button onClick={() => startQuiz(selectedLanguage, selectedConcept)}>
            Start Quiz
          </button>
        </div>
      )}

      {page === "quiz" && questions.length > 0 && (
        <div className="glass-card">
          <h3>⏳ {timer}s</h3>
          <h2>{questions[currentQ].q}</h2>
          {questions[currentQ].options.map((opt, i) => (
            <button
              key={i}
              className={
                selectedOption
                  ? opt === questions[currentQ].correct
                    ? "correct"
                    : opt === selectedOption
                    ? "wrong"
                    : ""
                  : ""
              }
              onClick={() => handleAnswer(opt)}
              disabled={selectedOption}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {page === "result" && (
        <div className="glass-card">
          <h1>Your Score: {score}/5</h1>
          <button onClick={() => setPage("landing")}>Restart</button>
        </div>
      )}

    </div>
  );
}

export default App;
