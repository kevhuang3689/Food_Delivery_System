import { renderHook, waitFor } from '@testing-library/react';
import useRestaurants from './useRestaurants';

test('starts loading, then returns the restaurants', async () => {
  const data = [{ id: 1, name: 'Chipotle', cuisine: 'Mexican', rating: 4 }];
  global.fetch = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => data });

  const { result } = renderHook(() => useRestaurants());
  expect(result.current.loading).toBe(true);

  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.restaurants).toEqual(data);
  expect(result.current.error).toBeNull();
});

test('returns an error message when the request fails', async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error('Network down'));

  const { result } = renderHook(() => useRestaurants());

  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.error).toBe('Network down');
  expect(result.current.restaurants).toEqual([]);
});
