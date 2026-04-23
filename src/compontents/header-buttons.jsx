import { useState } from "react";

export default function HeaderButtons({ changeNumberOfCards, restart }) {
  const [isDisabled, setIsDisabled] = useState(false);
  const [activeButton, setActiveButton] = useState(12);
  const buttons = [12, 18, 24];

  return (
    <nav className="header__buttons-wrapper">
      <button className="header__button" onClick={restart}>
        Restart game
      </button>

      {buttons.map((b) => {
        const isActive = b === activeButton ? "active" : "";
        return (
          <button
            key={b}
            className={`header__button ${isActive}`}
            disabled={isDisabled}
            onClick={() => {
              if (b === activeButton) return;
              setActiveButton(b);
              changeNumberOfCards(b);
              setIsDisabled(true);
              setTimeout(() => {
                setIsDisabled(false);
              }, 3000);
            }}
          >
            {b} cards
          </button>
        );
      })}
    </nav>
  );
}
