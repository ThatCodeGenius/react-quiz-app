function Options({ question, dispatch, answer, options }) {
  const hasAnswered = answer != null;

  return (
    <div>
      {question.options.map((option, index) => (
        <button
          className={`btn btn-option ${index === answer ? "answer" : ""} ${
            hasAnswered
              ? index === question.correctOption
                ? "correct"
                : "wrong"
              : ""
          }`}
          key={option}
          disabled={hasAnswered}
          onClick={() =>
            dispatch({ type: "newAnswer", payload: index, options })
          }
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Options;
