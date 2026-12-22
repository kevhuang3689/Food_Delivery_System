import { render, screen } from '@testing-library/react';
import App from './App';

test('redirects / to the restaurants page', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [] });

  render(<App />);

  expect(
    await screen.findByRole('heading', { name: 'Restaurants' })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe('/restaurants');
});
