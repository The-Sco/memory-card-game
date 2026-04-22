import { useState, useEffect } from "react";
import CardsGrid from "./cards-grid";
import Header from "./header";
import { randomUrlKeys, shuffle } from "./functions";
import "../styles/app.css";

export default function App() {
  const [cardsData, setCardsData] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);
  const [numberOfCards, setNumberOfCards] = useState(12);
  const score = clickedCards.length;

  function changeNumberOfCards(n) {
    setNumberOfCards(n);
  }

  function isClicked(id) {
    return clickedCards.includes(id);
  }

  function checkIfWon() {
    return score + 1 === numberOfCards;
  }

  function endGame() {
    setClickedCards([]);
    setCardsData(shuffle(cardsData));
  }

  function clickCard(id) {
    setClickedCards([...clickedCards, id]);
    setCardsData(shuffle(cardsData));
  }

  useEffect(() => {
    (async () => {
      setCardsData([]);
      const string = randomUrlKeys(numberOfCards);
      const response = await fetch(
        `https://rickandmortyapi.com/api/character/${string}`,
      );
      const result = await response.json();
      setCardsData(result);
      setClickedCards([]);
    })();
  }, [numberOfCards]);

  return (
    <>
      <Header
        score={score}
        restart={endGame}
        numberOfCards={numberOfCards}
        changeNumberOfCards={changeNumberOfCards}
      ></Header>
      {cardsData.length > 0 ? (
        <CardsGrid
          data={cardsData}
          isClicked={isClicked}
          clickCard={clickCard}
          endGame={endGame}
          checkIfWon={checkIfWon}
        ></CardsGrid>
      ) : (
        <div className="main__loader-wrapper">
          <span className="main__loader"></span>
        </div>
      )}
    </>
  );
}
