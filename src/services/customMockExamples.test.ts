import { getProducts } from '../services/productService';
import axios from 'axios';

// axios is automatically mocked via setupTests.ts
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('Custom Mock Examples', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should handle different response scenarios', async () => {
    // Example 1: Mock successful response with specific data
    const mockData = [
      { id: 1, name: 'iPhone', category: 'Electronics', description: 'Smartphone', price: 999, pictureUrl: 'iphone.jpg' }
    ];
    
    mockedAxios.get.mockResolvedValueOnce({ data: mockData });
    
    const result = await getProducts();
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('iPhone');
  });

  it('should handle network errors', async () => {
    // Example 2: Mock network error
    mockedAxios.get.mockRejectedValueOnce(new Error('Network timeout'));
    
    await expect(getProducts()).rejects.toThrow('Network timeout');
  });

  it('should handle empty response', async () => {
    // Example 3: Mock empty response
    mockedAxios.get.mockResolvedValueOnce({ data: [] });
    
    const result = await getProducts();
    expect(result).toEqual([]);
  });

  it('should handle multiple API calls with different responses', async () => {
    // Example 4: Multiple different responses
    const firstCall = [{ id: 1, name: 'Product 1', category: 'Cat1', description: 'Desc1', price: 100, pictureUrl: 'url1' }];
    const secondCall = [{ id: 2, name: 'Product 2', category: 'Cat2', description: 'Desc2', price: 200, pictureUrl: 'url2' }];
    
    mockedAxios.get
      .mockResolvedValueOnce({ data: firstCall })
      .mockResolvedValueOnce({ data: secondCall });
    
    const result1 = await getProducts();
    const result2 = await getProducts();
    
    expect(result1[0].name).toBe('Product 1');
    expect(result2[0].name).toBe('Product 2');
  });

  it('should verify specific API parameters', async () => {
    // Example 5: Verify the exact parameters passed to axios
    mockedAxios.get.mockResolvedValueOnce({ data: [] });
    
    const searchParams = { category: 'Electronics', minPrice: '100' };
    await getProducts(searchParams);
    
    expect(mockedAxios.get).toHaveBeenCalledWith('http://localhost:3000/products', { 
      params: searchParams 
    });
  });
});
