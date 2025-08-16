import { addProduct, getProducts, getProductById, updateProduct, deleteProduct } from '../services/productService';
import Product from '../models/Product';
import axios from 'axios';

// axios is automatically mocked via setupTests.ts
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('ProductService', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  describe('getProducts', () => {
    it('should return products when API call is successful', async () => {
      // Arrange
      const mockProductsData = [
        { id: 1, name: 'Product 1', category: 'Electronics', description: 'Test product 1', price: 100, pictureUrl: 'url1.jpg' },
        { id: 2, name: 'Product 2', category: 'Books', description: 'Test product 2', price: 200, pictureUrl: 'url2.jpg' }
      ];
      
      // Customize the mock for this specific test
      mockedAxios.get.mockResolvedValueOnce({ data: mockProductsData });

      // Act
      const result = await getProducts();

      // Assert
      expect(mockedAxios.get).toHaveBeenCalledWith('http://localhost:3000/products', { params: {} });
      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(Product);
      expect(result[0].name).toBe('Product 1');
    });

    it('should handle API errors gracefully', async () => {
      // Arrange
      const errorMessage = 'Network Error';
      mockedAxios.get.mockRejectedValueOnce(new Error(errorMessage));

      // Act & Assert
      await expect(getProducts()).rejects.toThrow(errorMessage);
    });

    it('should pass query parameters correctly', async () => {
      // Arrange
      const params = { category: 'Electronics', name: 'iPhone' };
      mockedAxios.get.mockResolvedValueOnce({ data: [] });

      // Act
      await getProducts(params);

      // Assert
      expect(mockedAxios.get).toHaveBeenCalledWith('http://localhost:3000/products', { params });
    });
  });

  describe('addProduct', () => {
    it('should create a product successfully', async () => {
      // Arrange
      const newProduct = new Product(0, 'New Product', 'Electronics', 'A new test product', 150, 'new.jpg');
      const createdProductData = { id: 3, name: 'New Product', category: 'Electronics', description: 'A new test product', price: 150, pictureUrl: 'new.jpg' };
      
      mockedAxios.post.mockResolvedValueOnce({ data: createdProductData });

      // Act
      const result = await addProduct(newProduct);

      // Assert
      expect(mockedAxios.post).toHaveBeenCalledWith('http://localhost:3000/products', newProduct);
      expect(result).toBeInstanceOf(Product);
      expect(result.id).toBe(3);
      expect(result.name).toBe('New Product');
    });
  });

  describe('updateProduct', () => {
    it('should update a product successfully', async () => {
      // Arrange
      const productToUpdate = new Product(1, 'Updated Product', 'Electronics', 'Updated description', 250, 'updated.jpg');
      const updatedProductData = { id: 1, name: 'Updated Product 2', category: 'Electronics', description: 'Updated description', price: 250, pictureUrl: 'updated.jpg' };
      
      mockedAxios.put.mockResolvedValueOnce({ data: updatedProductData });

      // Act
      const result = await updateProduct(productToUpdate);

      // Assert
      expect(mockedAxios.put).toHaveBeenCalledWith('http://localhost:3000/products/1', productToUpdate);
      expect(result).toBeInstanceOf(Product);
      expect(result.name).toBe('Updated Product 2');
    });
  });

  describe('deleteProduct', () => {
    it('should delete a product successfully', async () => {
      // Arrange
      const productId = 1;
      mockedAxios.delete.mockResolvedValueOnce({ data: {} });

      // Act
      await deleteProduct(productId);

      // Assert
      expect(mockedAxios.delete).toHaveBeenCalledWith('http://localhost:3000/products/1');
    });
  });

  describe('getProductById', () => {
    it('should return a product when found', async () => {
      // Arrange
      const productData = { id: 1, name: 'Product 1', category: 'Electronics', description: 'Test product', price: 100, pictureUrl: 'url.jpg' };
      mockedAxios.get.mockResolvedValueOnce({ data: productData });

      // Act
      const result = await getProductById('1');

      // Assert
      expect(mockedAxios.get).toHaveBeenCalledWith('http://localhost:3000/products/1');
      expect(result).toBeInstanceOf(Product);
      expect(result?.id).toBe(1);
    });

    it('should return null when product is not found', async () => {
      // Arrange
      mockedAxios.get.mockResolvedValueOnce({ data: null });

      // Act
      const result = await getProductById('999');

      // Assert
      expect(result).toBeNull();
    });
  });
});
