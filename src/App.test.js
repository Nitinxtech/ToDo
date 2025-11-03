import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('adds a new task', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/add a new task/i);
  const button = screen.getByText(/add/i);

  fireEvent.change(input, { target: { value: 'Test Task' } });
  fireEvent.click(button);

  expect(screen.getByText('Test Task')).toBeInTheDocument();
});

test('marks task as completed', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/add a new task/i);
  const button = screen.getByText(/add/i);

  fireEvent.change(input, { target: { value: 'Complete Me' } });
  fireEvent.click(button);

  const task = screen.getByText('Complete Me');
  fireEvent.click(task);

  expect(task).toHaveClass('completed');
});