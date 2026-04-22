import { useState } from "react";

export default function HeaderButtons({ changeNumberOfCards, restart }) {
  const [isDisabled, setIsDisabled] = useState(false);

  const handleClick = (n) => {
    return () => {
      changeNumberOfCards(n);
      setIsDisabled(true);

      setTimeout(() => {
        setIsDisabled(false);
      }, 4000);
    };
  };

  return (
    <div className={`header__buttons-wrapper ${isDisabled && "disabled"}`}>
      <button className="header__button" onClick={restart}>
        Restart
      </button>
      <button
        className="header__button"
        onClick={handleClick(12)}
        disabled={isDisabled}
      >
        12
      </button>
      <button
        className="header__button"
        onClick={handleClick(18)}
        disabled={isDisabled}
      >
        18
      </button>
      <button
        className="header__button"
        onClick={handleClick(24)}
        disabled={isDisabled}
      >
        24
      </button>
    </div>
  );
}
