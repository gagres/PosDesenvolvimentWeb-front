
import { parseCsvContent, generateCsvTemplate } from './csvParser';

describe('csvParser', () => {
    describe('parseCsvContent', () => {
        it('should parse valid CSV content correctly', () => {
            const csvContent = `name,category,description,price,pictureUrl
iPhone 14,Smartphones,Apple iPhone 14,999.99,https://example.com/iphone.jpg
Samsung S23,Smartphones,Samsung Galaxy S23,899.99,https://example.com/samsung.jpg`;

            const result = parseCsvContent(csvContent);

            expect(result.success).toBe(true);
            expect(result.products).toHaveLength(2);
            expect(result.errors).toHaveLength(0);

            const firstProduct = result.products[0];
            expect(firstProduct.name).toBe('iPhone 14');
            expect(firstProduct.category).toBe('Smartphones');
            expect(firstProduct.description).toBe('Apple iPhone 14');
            expect(firstProduct.price).toBe(999.99);
            expect(firstProduct.pictureUrl).toBe('https://example.com/iphone.jpg');
            expect(firstProduct.isValid).toBe(true);
        });

        it('should handle missing required headers', () => {
            const csvContent = `name,category,description
iPhone 14,Smartphones,Apple iPhone 14`;

            const result = parseCsvContent(csvContent);

            expect(result.success).toBe(false);
            expect(result.errors).toContain('Missing required headers: price, pictureUrl');
        });

        it('should handle empty CSV', () => {
            const csvContent = '';

            const result = parseCsvContent(csvContent);

            expect(result.success).toBe(false);
            expect(result.errors).toContain('CSV file must contain at least a header row and one data row');
        });

        it('should validate product data and mark invalid products', () => {
            const csvContent = `name,category,description,price,pictureUrl
,Smartphones,Apple iPhone 14,999.99,https://example.com/iphone.jpg
iPhone 14,,Apple iPhone 14,999.99,https://example.com/iphone.jpg
iPhone 14,Smartphones,,999.99,https://example.com/iphone.jpg
iPhone 14,Smartphones,Apple iPhone 14,invalid_price,https://example.com/iphone.jpg
iPhone 14,Smartphones,Apple iPhone 14,999.99,invalid_url`;

            const result = parseCsvContent(csvContent);

            expect(result.success).toBe(true);
            expect(result.products).toHaveLength(5);

            // All products should be invalid due to missing or invalid data
            result.products.forEach(product => {
                expect(product.isValid).toBe(false);
                expect(product.errors.length).toBeGreaterThan(0);
            });
        });

        it('should handle negative prices', () => {
            const csvContent = `name,category,description,price,pictureUrl
iPhone 14,Smartphones,Apple iPhone 14,-999.99,https://example.com/iphone.jpg`;

            const result = parseCsvContent(csvContent);

            expect(result.products[0].isValid).toBe(false);
            expect(result.products[0].errors).toContain('Price must be a valid positive number');
        });

        it('should skip empty lines', () => {
            const csvContent = `name,category,description,price,pictureUrl
iPhone 14,Smartphones,Apple iPhone 14,999.99,https://example.com/iphone.jpg

Samsung S23,Smartphones,Samsung Galaxy S23,899.99,https://example.com/samsung.jpg`;

            const result = parseCsvContent(csvContent);

            expect(result.success).toBe(true);
            expect(result.products).toHaveLength(2);
        });
    });

    describe('generateCsvTemplate', () => {
        it('should generate a valid CSV template', () => {
            const template = generateCsvTemplate();
            
            expect(template).toContain('name,category,description,price,pictureUrl');
            expect(template).toContain('iPhone 14 Pro');
            expect(template).toContain('Celulares e Smartphones');
            expect(template).toContain('999.99');
            expect(template).toContain('https://example.com/iphone14pro.jpg');
        });
    });
});
