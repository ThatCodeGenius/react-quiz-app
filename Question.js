import Options from "./Options";

function Question({
  question,
  dispatch,
  answer,
  index,
  numQuestions,
  options,
}) {
  return (
    <div>
      <h4>{question.question}</h4>
      <Options
        question={question}
        dispatch={dispatch}
        answer={answer}
        options={options}
      />
    </div>
  );
}

export default Question;
