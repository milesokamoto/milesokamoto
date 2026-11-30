import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Miles Okamoto profile with experience, education, and contact links', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /miles okamoto/i })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('heading', { name: /experience/i })
  ).toBeInTheDocument();
  expect(screen.getByText('Senior Software Engineer')).toBeInTheDocument();
  expect(screen.getByText('Philadelphia Phillies')).toBeInTheDocument();

  expect(
    screen.getByRole('heading', { name: /education/i })
  ).toBeInTheDocument();
  expect(
    screen.getByText('M.S.E. in Biomedical Engineering')
  ).toBeInTheDocument();

  const linkedinLink = screen.getByRole('link', { name: /linkedin/i });
  expect(linkedinLink).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/miles-okamoto/'
  );
  expect(linkedinLink).toHaveAttribute('target', '_blank');
  expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');

  const emailLink = screen.getByRole('link', {
    name: /miles@milesokamoto\.com/i,
  });
  expect(emailLink).toHaveAttribute('href', 'mailto:miles@milesokamoto.com');
});
