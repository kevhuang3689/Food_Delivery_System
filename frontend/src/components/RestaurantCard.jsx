import { Link } from 'react-router-dom';

function RestaurantCard({ id, name, cuisine, rating }) {
  // Link changes the page without a full browser reload, unlike a plain <a>.
  return (
    <Link to={`/restaurants/${id}`} className="restaurant-card">
      <h2>{name}</h2>
      <p>{cuisine}</p>
      {/* toFixed(1) shows 4 as "4.0", so all ratings look the same */}
      <p>Rating: {rating.toFixed(1)}</p>
    </Link>
  );
}

export default RestaurantCard;
