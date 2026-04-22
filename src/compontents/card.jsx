export default function Card({ image, name, idKey, onClick }) {
  return (
    <article className="main__card" onClick={onClick} key={idKey}>
      <img className="card__image" src={image} alt="" />
      <h2 className="card__name">{name}</h2>
    </article>
  );
}
