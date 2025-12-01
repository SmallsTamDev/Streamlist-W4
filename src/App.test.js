import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Movies link in Navbar', () => {
  render(<App />);
  const navLink = screen.getByText(/movies/i);
  expect(navLink).toBeInTheDocument();
});