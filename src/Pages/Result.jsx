import React from "react";

function Result({ score, totalQuestions, onRestart }) {
  return (
    <div className="text-center mt-5 text-black">
      <h2>🎉 Quiz Completed!</h2>
      <h4>Your Score: {score} / {totalQuestions}</h4>

      {onRestart && (
        <button
          className="btn btn-warning mt-4 fw-semibold"
          onClick={onRestart}
        >
          Restart Quiz
        </button>
      )}
    </div>
  );
}

export default Result;

