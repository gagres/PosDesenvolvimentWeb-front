import { render } from '@testing-library/react';
import App from './App';

// Mock the product service functions that are used by loaders
jest.mock('./services/productService', () => ({
  getProducts: jest.fn(() => Promise.resolve([])),
  getProductById: jest.fn(() => Promise.resolve(null)),
  addProduct: jest.fn(),
  updateProduct: jest.fn(),
  deleteProduct: jest.fn(),
}));

describe('App', () => {
  test('renders app without crashing', () => {
    // Simply test that App renders without throwing an error
    expect(() => render(<App />)).not.toThrow();
  });
});
