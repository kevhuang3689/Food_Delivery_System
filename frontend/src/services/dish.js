export const API_BASE_URL = 'http://localhost:3001';

export async function getDishById(dishId) {
  const response = await fetch(`${API_BASE_URL}/dishes/${dishId}`);

  // fetch does not throw for statuses like 404 or 500, so we check ourselves.
  if (!response.ok) {
    throw new Error(`Failed to load restaurants (status ${response.status})`);
  }

  return response.json();
}

