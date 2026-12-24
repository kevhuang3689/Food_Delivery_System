import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import useRestaurantMenu from '../hooks/useRestaurantMenu';
import './RestaurantMenu.css';

function RestaurantMenu() {
  // The :id part of /restaurants/:id
  const { id } = useParams();
  const { restaurant, dishes, loading, error } = useRestaurantMenu(id);

  // An empty string means "no filter chosen".
  const [category, setCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [diet, setDiet] = useState('');

  if (loading) {
    return <p className="menu-message">Loading menu...</p>;
  }

  if (error) {
    return (
      <main className="menu-page">
        <p className="menu-message" role="alert">
          Error: {error}
        </p>
        <Link to="/restaurants">Back to restaurants</Link>
      </main>
    );
  }

  const categories = [...new Set(dishes.map((d) => d.category))].sort();

  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory = category === '' || dish.category === category;
    const matchesPrice = maxPrice === '' || dish.price <= Number(maxPrice);
    const matchesDiet = diet === '' || dish.veg === (diet === 'veg');

    return matchesCategory && matchesPrice && matchesDiet;
  });

  return (
    <main className="menu-page">
      <Link to="/restaurants">Back to restaurants</Link>

      <h1>{restaurant.name}</h1>
      <p>
        {restaurant.cuisine} · Rating {restaurant.rating}
      </p>

      <div className="menu-filters">
        <label>
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((categoryName) => (
              <option key={categoryName} value={categoryName}>
                {categoryName}
              </option>
            ))}
          </select>
        </label>

        <label>
          Maximum price
          <input
            type="number"
            min="0"
            step="1"
            placeholder="Any price"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
          />
        </label>

        <label>
          Veg / non-veg
          <select value={diet} onChange={(event) => setDiet(event.target.value)}>
            <option value="">All dishes</option>
            <option value="veg">Veg</option>
            <option value="nonveg">Non-veg</option>
          </select>
        </label>
      </div>

      {filteredDishes.length === 0 ? (
        <p className="menu-message">No dishes found</p>
      ) : (
        <ul className="menu-list">
          {filteredDishes.map((dish) => (
            <li key={dish.id} className="menu-item">
              <div>
                <h2>
                  <Link to={`/dishes/${id}/${dish.id}`}>
                    {dish.name}
                  </Link>
                </h2>
                <p>
                  {dish.category} · {dish.veg ? 'Veg' : 'Non-veg'}
                </p>
              </div>
              <strong>${Number(dish.price).toFixed(2)}</strong>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default RestaurantMenu;