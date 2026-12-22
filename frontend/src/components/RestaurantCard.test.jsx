import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RestaurantCard from './RestaurantCard';

test('shows the restaurant details and links to its page', () => {
  // Link only works inside a router, so the test provides a simple one.
  render(
    <MemoryRouter>
      <RestaurantCard id={3} name="Chipotle" cuisine="Mexican" rating={4} />
    </MemoryRouter>
  );

  expect(screen.getByText('Chipotle')).toBeInTheDocument();
  expect(screen.getByText('Mexican')).toBeInTheDocument();
  expect(screen.getByText('Rating: 4.0')).toBeInTheDocument();
  expect(screen.getByRole('link')).toHaveAttribute('href', '/restaurants/3');
});
