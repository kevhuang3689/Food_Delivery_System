import { useEffect, useState } from 'react';
import { getRestaurants } from '../services/restaurant';

// Loads the restaurants once and tracks the state of the request,
// so the page only has to decide what to display.
function useRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // useEffect callbacks can't be async, so we define an async function inside.
    async function loadRestaurants() {
      try {
        const data = await getRestaurants();
        setRestaurants(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadRestaurants();
  }, []); // The empty array means "run only when the page first appears".

  return { restaurants, loading, error };
}

export default useRestaurants;
