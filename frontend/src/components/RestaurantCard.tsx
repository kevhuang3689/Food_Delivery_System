function RestaurantCard(props: { name: string; cuisine: string; rating: number }) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.cuisine}</p>
      <p>Rating: {props.rating}</p>
    </div>
  );
}

export default RestaurantCard;