import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

test('selected banner resets pity when a focus unit is summoned', () => {
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText('Enter profile name'), {
    target: { value: 'Test profile' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Add Profile' }));

  fireEvent.change(screen.getByLabelText('Select Banner'), {
    target: { value: 'Cinderella' },
  });
  expect(screen.getByText('Current Banner: Cinderella')).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText('Select Banner Type'), {
    target: { value: 'limitedCharacter' },
  });
  fireEvent.change(screen.getByPlaceholderText('Enter summon ID'), {
    target: { value: '101' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Add Summon' }));

  expect(screen.getByText(/Item: 101, Pity: 0/)).toBeInTheDocument();
});
