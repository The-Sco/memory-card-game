import { useState } from "react";

export default function HeaderInfo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="header__info-wrapper">
      <div>
        <p className="header__info">
          Get points by clicking on an image but don't click on any more than
          once! <br />
          Don't reload the page too often because it may broke the game.
        </p>
      </div>
      <div>
        {open && (
          <>
            <hr></hr>
            <p className="header__tip">
              If the game crashes and some images are not visible, wait 5
              seconds and reload the page.
              <br />
              When you change the number of cards you have to wait 3 seconds
              before you can do it again.
            </p>
          </>
        )}
        <button className="header__tip-button" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Open tip"}
        </button>
      </div>
    </div>
  );
}
