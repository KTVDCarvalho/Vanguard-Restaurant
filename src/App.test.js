import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the restaurant brand and navigation', async () => {
  render(<App />);
  const heading = await screen.findByRole('heading', { name: /Vanguard Restaurant/i });
  expect(heading).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /Home/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('button', { name: /Reservations/i }).length).toBeGreaterThan(0);
});
