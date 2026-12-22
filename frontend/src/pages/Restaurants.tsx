import RestaurantCard from '../components/RestaurantCard';

function Restaurants() {
  return (
    <div>
      <h1>Restaurants</h1>
      <RestaurantCard name="Chipotle" cuisine="Mexican" rating={4.0} />
      <RestaurantCard name="Olive Garden" cuisine="Italian" rating={4.2} />
    </div>
  );
}

export default Restaurants;