import { API_BASE_URL, getRestaurants } from './restaurant';

test('returns the restaurants when the response is ok', async () => {
  const restaurants = [
    { id: 1, name: 'Curry Up Now', cuisine: 'Indian', rating: 4.4 },
  ];
  global.fetch = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => restaurants });

  await expect(getRestaurants()).resolves.toEqual(restaurants);
  expect(global.fetch).toHaveBeenCalledWith(`${API_BASE_URL}/restaurants`);
});

test('throws an error when the response is not ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500 });

  await expect(getRestaurants()).rejects.toThrow('Failed to load restaurants');
});
