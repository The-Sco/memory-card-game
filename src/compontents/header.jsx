import HeaderButtons from "./header-buttons";
import HeaderInfo from "./header-info";
import { useState } from "react";

export default function Header({
  score,
  restart,
  changeNumberOfCards,
  numberOfCards,
}) {
  const [bestScore, setBestScore] = useState(0);

  if (score > bestScore) {
    setBestScore(score);
  }

  return (
    <header className="header">
      <div className="header__left">
        <div className="header__title-wrapper">
          <h1 className="header__title">Memory cards game!</h1>
          <HeaderButtons
            restart={restart}
            changeNumberOfCards={changeNumberOfCards}
            numberOfCards={numberOfCards}
          ></HeaderButtons>
        </div>
        <HeaderInfo></HeaderInfo>
      </div>

      <div className="header__score-wrapper">
        <p className="header__score header__current-score">Score: {score}</p>
        <p className="header__score header__best-score">
          Best score: {bestScore}
        </p>
      </div>
    </header>
  );
}
