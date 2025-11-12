import React from 'react';
import { render } from '@testing-library/react-native';
import App from './App';

// CONCEPT: Jest testing
test('App renders correctly', () => {
  const { getByText } = render(<App />);
  expect(getByText('Sweet Delights Bakery')).toBeTruthy();
});