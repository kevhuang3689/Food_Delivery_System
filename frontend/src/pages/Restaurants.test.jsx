import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Restaurants from './Restaurants';

const mockRestaurants = [
  { id: 1, name: 'Curry Up Now', cuisine: 'Indian', rating: 4.4 },
  { id: 2, name: 'Curry Corner', cuisine: 'Indian', rating: 3.6 },
  { id: 3, name: 'Olive Garden', cuisine: 'Italian', rating: 4.2 },
  { id: 4, name: 'Benihana', cuisine: 'Japanese', rating: 4.5 },
];

function renderPage() {
  render(
    <MemoryRouter>
      <Restaurants />
    </MemoryRouter>
  );
}

// Each card has one h2, so this lists the restaurants currently on screen.
function getShownNames() {
  return screen
    .queryAllByRole('heading', { level: 2 })
    .map((heading) => heading.textContent);
}

beforeEach(() => {
  // A fake fetch means the tests don't need json-server to be running.
  global.fetch = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => mockRestaurants });
});

test('shows a loading message, then a card for each restaurant', async () => {
  renderPage();
  expect(screen.getByText('Loading restaurants...')).toBeInTheDocument();

  await screen.findByText('Curry Up Now');
  expect(getShownNames()).toEqual([
    'Curry Up Now',
    'Curry Corner',
    'Olive Garden',
    'Benihana',
  ]);
});

test('searches by name, ignoring upper and lower case', async () => {
  renderPage();
  userEvent.type(await screen.findByLabelText('Search'), 'OLIVE');

  expect(getShownNames()).toEqual(['Olive Garden']);
});

test('filters by cuisine', async () => {
  renderPage();
  userEvent.selectOptions(await screen.findByLabelText('Cuisine'), 'Indian');

  expect(getShownNames()).toEqual(['Curry Up Now', 'Curry Corner']);
});

test('filters by minimum rating, including an exact match', async () => {
  renderPage();
  userEvent.selectOptions(await screen.findByLabelText('Minimum rating'), '4.5');

  expect(getShownNames()).toEqual(['Benihana']);
});

test('combines filters and shows a message when nothing matches', async () => {
  renderPage();
  userEvent.type(await screen.findByLabelText('Search'), 'curry');
  userEvent.selectOptions(screen.getByLabelText('Cuisine'), 'Indian');
  userEvent.selectOptions(screen.getByLabelText('Minimum rating'), '4');
  expect(getShownNames()).toEqual(['Curry Up Now']);

  userEvent.selectOptions(screen.getByLabelText('Cuisine'), 'Italian');
  expect(screen.getByText('No restaurants found')).toBeInTheDocument();
});

test('shows an error message when loading fails', async () => {
  global.fetch.mockResolvedValue({ ok: false, status: 500 });
  renderPage();

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Failed to load restaurants'
  );
});
