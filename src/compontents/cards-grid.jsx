import Card from "./card";

export default function CardsGrid({
  data,
  isClicked,
  clickCard,
  endGame,
  checkIfWon,
}) {
  return (
    <main className="main cards-grid">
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
        ></Card>
      ))}
    </main>
  );
}
