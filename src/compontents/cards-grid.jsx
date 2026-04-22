import Card from "./card";

export default function CardsGrid({
  data,
  isClicked,
  clickCard,
  endGame,
  checkIfWon,
}) {
  return (
    <div className="main__cards-grid">
      {data.map((d) => (
        <Card
          image={d.image}
          name={d.name}
          key={d.created}
          onClick={() => {
            if (isClicked(d.created)) {
              alert("You lost!");
              endGame();
              return;
            }

            clickCard(d.created);

            if (checkIfWon()) {
              alert("You won! Well played!");
              endGame();
              return;
            }
          }}
          isClicked={isClicked(d.created)}
        ></Card>
      ))}
    </div>
  );
}
