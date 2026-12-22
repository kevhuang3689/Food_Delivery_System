import { useState } from 'react';
import RestaurantCard from '../components/RestaurantCard';
import useRestaurants from '../hooks/useRestaurants';
import './Restaurants.css';

function Restaurants() {
  const { restaurants, loading, error } = useRestaurants();

  // An empty string means "no filter chosen".
  const [searchText, setSearchText] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [minRating, setMinRating] = useState('');

  if (loading) {
    return <p className="restaurants-message">Loading restaurants...</p>;
  }

  if (error) {
    return (
      <p className="restaurants-message" role="alert">
        Error: {error}
      </p>
    );
  }

  // A Set removes duplicates, so each cuisine appears once in the dropdown.
  const cuisines = [...new Set(restaurants.map((r) => r.cuisine))].sort();

  // Filtering happens in the browser for now. Later the backend can do it
  // using the q, cuisine and minRating query parameters.
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesName = restaurant.name
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());
    const matchesCuisine = cuisine === '' || restaurant.cuisine === cuisine;
    // Dropdown values are always strings, so convert before comparing.
    const matchesRating =
      minRating === '' || restaurant.rating >= Number(minRating);

    return matchesName && matchesCuisine && matchesRating;
  });

  return (
    <main className="restaurants-page">
      <h1>Restaurants</h1>

      <div className="restaurants-filters">
        <label>
          Search
          <input
            type="text"
            placeholder="Restaurant name"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </label>

        <label>
          Cuisine
          <select
            value={cuisine}
            onChange={(event) => setCuisine(event.target.value)}
          >
            <option value="">All cuisines</option>
            {cuisines.map((cuisineName) => (
              <option key={cuisineName} value={cuisineName}>
                {cuisineName}
              </option>
            ))}
          </select>
        </label>

        <label>
          Minimum rating
          <select
            value={minRating}
            onChange={(event) => setMinRating(event.target.value)}
          >
            <option value="">Any rating</option>
            <option value="3.5">3.5+</option>
            <option value="4">4.0+</option>
            <option value="4.5">4.5+</option>
          </select>
        </label>
      </div>

      {filteredRestaurants.length === 0 ? (
        <p className="restaurants-message">No restaurants found</p>
      ) : (
        <div className="restaurants-grid">
          {/* key lets React track each card when the list changes */}
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              id={restaurant.id}
              name={restaurant.name}
              cuisine={restaurant.cuisine}
              rating={restaurant.rating}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Restaurants;
