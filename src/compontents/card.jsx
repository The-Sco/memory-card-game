export default function Card({ image, name, idKey, onClick, isClicked }) {
  const clicked = isClicked ? "clicked" : "";
  return (
    <div className={`main__card ${clicked}`} onClick={onClick} key={idKey}>
      <img className="card__image" src={image} alt="" />
      <h2 className="card__name">{name}</h2>
    </div>
  );
}
