import { useState } from "react";

export default function HeaderInfo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="header__title-wrapper">
      <div>
        <h1 className="header__title">Memory cards game!</h1>
        <p className="header__info">
          Get points by clicking on an image but don't click on any more than
          once! Don't reload the page too often because it may broke the game.
        </p>
      </div>
      <div>
        <button className="header__tip-button" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Open tip"}
        </button>
        {open && (
          <p>If your game is broken, wait 5 seconds and reload the page.</p>
        )}
      </div>
    </div>
  );
}
