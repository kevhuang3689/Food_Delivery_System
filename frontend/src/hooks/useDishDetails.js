import { useEffect, useState } from 'react';
import { getDishById } from '../services/dish';

// Loads the restaurants once and tracks the state of the request,
// so the page only has to decide what to display.
function useDishDetails(dishId) {
  const [dish, setDish] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // useEffect callbacks can't be async, so we define an async function inside.
    async function loadDish() {
      try {
        const data = await getDishById(dishId);
        setDish(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDish();
  }, [dishId]); 

  return { dish, loading, error };
}

export default useDishDetails;