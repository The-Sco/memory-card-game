import { useState } from "react";

export default function HeaderButtons({
  changeNumberOfCards,
  restart,
  numberOfCards,
}) {
  const [isDisabled, setIsDisabled] = useState(false);

  const handleClick = (n) => {
    if (n === numberOfCards) return;
    return ({ target }) => {
      document.querySelectorAll(".header__button").forEach((button) => {
        button.classList.remove("active");
      });
      target.classList.add("active");
      changeNumberOfCards(n);
      setIsDisabled(true);

      setTimeout(() => {
        setIsDisabled(false);
      }, 3000);
    };
  };

  return (
    <nav className="header__buttons-wrapper">
      <button className="header__button" onClick={restart}>
        Restart game
      </button>
      <button
        className="header__button"
        onClick={handleClick(12)}
        disabled={isDisabled}
      >
        12 Cards
      </button>
      <button
        className="header__button"
        onClick={handleClick(18)}
        disabled={isDisabled}
      >
        18 Cards
      </button>
      <button
        className="header__button"
        onClick={handleClick(24)}
        disabled={isDisabled}
      >
        24 Cards
      </button>
    </nav>
  );
}
