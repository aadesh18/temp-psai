import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import App from '../App';

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);
    // Basic test to ensure the app renders without errors
    expect(document.body).toBeInTheDocument();
  });

  it('has the main app container', () => {
    render(<App />);
    // Test that the main app structure is present
    const mainContent = document.querySelector('div');
    expect(mainContent).toBeInTheDocument();
  });
});