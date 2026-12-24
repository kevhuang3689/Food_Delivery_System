import { useEffect, useState } from 'react';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

async function getJson(path, signal) {
  const response = await fetch(`${API_URL}${path}`, { signal });
  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? 'Restaurant not found'
        : `Request failed (${response.status})`
    );
  }
  return response.json();
}

// Loads one restaurant and its dishes.
function useRestaurantMenu(restaurantId) {
  const [result, setResult] = useState({ id: null });

  useEffect(() => {
    // Cancels the requests if the user leaves or the id changes.
    const controller = new AbortController();

    Promise.all([
      getJson(`/restaurants/${restaurantId}`, controller.signal),
      // Spring Boot also offers /restaurants/{id}/dishes.
      getJson(`/dishes?restaurantId=${restaurantId}`, controller.signal),
    ])
      .then(([restaurant, dishes]) => {
        setResult({ id: restaurantId, restaurant, dishes, error: null });
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setResult({ id: restaurantId, error: err.message });
        }
      });

    return () => controller.abort();
  }, [restaurantId]);

  // Still loading until the stored result belongs to the current id.
  const loading = result.id !== restaurantId;

  return {
    restaurant: loading ? null : result.restaurant,
    dishes: loading ? [] : result.dishes || [],
    loading,
    error: loading ? null : result.error,
  };
}

export default useRestaurantMenu;