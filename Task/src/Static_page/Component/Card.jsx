import "../Style/Card.css"
function Card({ details }) {
  return (
    <div className="Container">
      <div>
        <h1>{details.title}</h1>
        <h2>Description:</h2>
        <p>{details.details}</p>
      </div>

      <div>
        <img src={details.image} alt="this is product" />
      </div>
    </div>
  );
}

export default Card;
