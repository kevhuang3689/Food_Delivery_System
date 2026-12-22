import { useState } from 'react';
import { useParams } from 'react-router-dom';
import DishCard from '../components/DishCard';
import DishFilterBar from '../components/DishFilterBar';
import { useRestaurantMenu } from '../hooks/useRestaurantMenu';
import { DishFilters } from '../types/menu';

export default function RestaurantMenuPage() {
  const { id } = useParams();
  const { restaurant, dishes, loading, error } = useRestaurantMenu(Number(id));
  const [filters, setFilters] = useState<DishFilters>({
    category: '',
    maxPrice: null,
    veg: 'all',
  });

  if (loading) return <p>Loading menu...</p>;
  if (error) return <p role="alert">{error}</p>;
  // TODO: show "Restaurant not found" for a bad id

  // TODO: filter dishes by category, max price and veg/non-veg
  const visibleDishes = dishes;

  return (
    <main>
      <h1>{restaurant ? restaurant.name : 'Restaurant Menu'}</h1>
      {/* TODO: show cuisine and rating */}
      <DishFilterBar filters={filters} onChange={setFilters} />
      {visibleDishes.length === 0 ? (
        <p>No dishes to show.</p>
      ) : (
        <ul>
          {visibleDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </ul>
      )}
    </main>
  );
}

// TODO: tests (Jest + React Testing Library): loading, error, list, each filter