import { useContext, useState } from "react";
import QuestionsData from "../data/QuestionsData";
import { DataContext } from "../App";

const Quiz = () => {
  // console.log(QuestionsData)
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const { setScore, setAppState } = useContext(DataContext);

  const selectChoice = (choice) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [current]: choice,
    }));
  };

  const nextQuestion = () => {
    if (current === QuestionsData.length - 1) {
      const totalScore = QuestionsData.reduce(
        (result, question, index) =>
          result + (answers[index] === question.answer ? 1 : 0),
        0
      );
      setScore(totalScore);
      setAppState("score");
    } else {
      setCurrent(current + 1);
    }
  };

  const previousQuestion = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const selectedChoice = answers[current];

  return (
    <div className="quiz">
      <h1>{QuestionsData[current].question}</h1>
      <div className="choices">
        <button
          className={selectedChoice === "A" ? "selected" : ""}
          onClick={() => selectChoice("A")}
        >
          {QuestionsData[current].A}
        </button>
        <button
          className={selectedChoice === "B" ? "selected" : ""}
          onClick={() => selectChoice("B")}
        >
          {QuestionsData[current].B}
        </button>
        <button
          className={selectedChoice === "C" ? "selected" : ""}
          onClick={() => selectChoice("C")}
        >
          {QuestionsData[current].C}
        </button>
        <button
          className={selectedChoice === "D" ? "selected" : ""}
          onClick={() => selectChoice("D")}
        >
          {QuestionsData[current].D}
        </button>
      </div>
      <p>{`${current + 1} / ${QuestionsData.length}`}</p>
      <div className="navigation">
        <button onClick={previousQuestion} disabled={current === 0}>
          ย้อนกลับ
        </button>
        <button onClick={nextQuestion}>
          {current === QuestionsData.length - 1 ? "ส่งคำตอบ" : "ถัดไป"}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
