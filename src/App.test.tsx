import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Miles Okamoto heading, work in progress copy, and LinkedIn link', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /miles okamoto/i })
  ).toBeInTheDocument();

  expect(screen.getByText(/work in progress/i)).toBeInTheDocument();

  const linkedinLink = screen.getByRole('link', { name: /connect on linkedin/i });
  expect(linkedinLink).toBeInTheDocument();
  expect(linkedinLink).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/miles-okamoto/'
  );
  expect(linkedinLink).toHaveAttribute('target', '_blank');
  expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');
});
