
import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../Firebase";
import Result from "./Result";

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [quizEnd, setQuizEnd] = useState(false);

  // Fetch data from Firestore
  useEffect(() => {
    const fetchData = async () => {
      const qSnap = await getDocs(collection(db, "Questions"));
      const aSnap = await getDocs(collection(db, "Answers"));

      const questionList = qSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const answerList = aSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Sort by numeric ID (since Firestore stores IDs as strings like "1", "2", "10")
      questionList.sort((a, b) => Number(a.id) - Number(b.id));
      answerList.sort((a, b) => Number(a.id) - Number(b.id));

      setQuestions(questionList);
      setAnswers(answerList);
    };

    fetchData();
  }, []);

  const handleNext = () => {
    const currentAnswer = answers.find(
      (a) => a.id === questions[currentQuestion].id
    );

    // Read the selected option text safely
    const selectedText = q[`Option ${selectedOption.split(" ")[1]}`];

    if (currentAnswer && selectedText.trim() === currentAnswer.Answer.trim()) {
      setScore(prev => prev + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption("");
    } else {
      setQuizEnd("true");
    }
  };


  if (questions.length === 0) {
    return <h3 className="text-center mt-5 text-black">Loading questions...</h3>;
  }

  if (quizEnd) {
    return (
      <Result
        score={score}
        totalQuestions={questions.length}
        onRestart={() => {
          setCurrentQuestion(0);
          setScore(0);
          setQuizEnd(false);
        }}
      />
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="d-flex flex-column align-items-center mt-5 text-black">
      <h3 className="mb-3">{q.question}</h3>

      <div className="d-flex flex-column gap-2">
        {[1, 2, 3, 4].map((num) => (
          q[`Option ${num}`] && (
            <label key={num} className="form-check-label">
              <input
                type="radio"
                name="option"
                value={`Option ${num}`}
                className="form-check-input me-2"
                checked={selectedOption === `Option ${num}`}
                onChange={(e) => setSelectedOption(e.target.value)}
              />
              {q[`Option ${num}`]}
            </label>
          )
        ))}
      </div>

      <button
        className="btn btn-warning mt-3 fw-semibold"
        onClick={handleNext}
        disabled={!selectedOption}
      >
        {currentQuestion + 1 === questions.length ? "Finish Quiz" : "Next"}
      </button>
    </div>
  );
}

export default Quiz;


