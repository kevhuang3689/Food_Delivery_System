// The base URL lives in one place, so switching from json-server to the
// Spring Boot backend later (e.g. '.../api') only means changing this line.
export const API_BASE_URL = 'http://localhost:3001';

export async function getRestaurants() {
  const response = await fetch(`${API_BASE_URL}/restaurants`);

  // fetch does not throw for statuses like 404 or 500, so we check ourselves.
  if (!response.ok) {
    throw new Error(`Failed to load restaurants (status ${response.status})`);
  }

  return response.json();
}
