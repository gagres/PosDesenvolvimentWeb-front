
import { CsvProduct, CsvParseResult } from '../types/CsvTypes';

const REQUIRED_HEADERS = ['name', 'category', 'description', 'price', 'pictureUrl'];

export function parseCsvFile(file: File): Promise<CsvParseResult> {
    return new Promise((resolve) => {
        const reader = new FileReader();
        
        reader.onload = (event) => {
            try {
                const csv = event.target?.result as string;
                const result = parseCsvContent(csv);
                resolve(result);
            } catch (error) {
                resolve({
                    success: false,
                    products: [],
                    errors: [`Failed to parse CSV file: ${error instanceof Error ? error.message : 'Unknown error'}`]
                });
            }
        };
        
        reader.onerror = () => {
            resolve({
                success: false,
                products: [],
                errors: ['Failed to read CSV file']
            });
        };
        
        reader.readAsText(file);
    });
}

export function parseCsvContent(csvContent: string): CsvParseResult {
    const lines = csvContent.trim().split('\n');
    
    if (lines.length < 2) {
        return {
            success: false,
            products: [],
            errors: ['CSV file must contain at least a header row and one data row']
        };
    }
    
    // Parse headers
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    
    // Validate headers
    const missingHeaders = REQUIRED_HEADERS.filter(required => 
        !headers.includes(required.toLowerCase())
    );
    
    if (missingHeaders.length > 0) {
        return {
            success: false,
            products: [],
            errors: [`Missing required headers: ${missingHeaders.join(', ')}`]
        };
    }
    
    const products: CsvProduct[] = [];
    const errors: string[] = [];
    
    // Parse data rows
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue; // Skip empty lines
        
        try {
            const values = line.split(',').map(v => v.trim());
            const product = parseProductRow(headers, values, i + 1);
            products.push(product);
        } catch (error) {
            errors.push(`Row ${i + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    
    return {
        success: errors.length === 0,
        products,
        errors
    };
}

function parseProductRow(headers: string[], values: string[], rowNumber: number): CsvProduct {
    const product: Partial<CsvProduct> = {
        isValid: true,
        errors: []
    };
    
    // Map values to product properties
    headers.forEach((header, index) => {
        const value = values[index] || '';
        
        switch (header.toLowerCase()) {
            case 'name':
                product.name = value;
                if (!value) {
                    product.errors!.push('Name is required');
                }
                break;
            case 'category':
                product.category = value;
                if (!value) {
                    product.errors!.push('Category is required');
                }
                break;
            case 'description':
                product.description = value;
                if (!value) {
                    product.errors!.push('Description is required');
                }
                break;
            case 'price':
                const price = parseFloat(value);
                if (isNaN(price) || price < 0) {
                    product.errors!.push('Price must be a valid positive number');
                    product.price = 0;
                } else {
                    product.price = price;
                }
                break;
            case 'pictureurl':
                product.pictureUrl = value;
                if (!value) {
                    product.errors!.push('Picture URL is required');
                } else if (!isValidUrl(value)) {
                    product.errors!.push('Picture URL must be a valid URL');
                }
                break;
        }
    });
    
    // Validate required fields
    if (!product.name || !product.category || !product.description || !product.pictureUrl) {
        product.isValid = false;
    }
    
    if (product.errors!.length > 0) {
        product.isValid = false;
    }
    
    return product as CsvProduct;
}

function isValidUrl(string: string): boolean {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

export function generateCsvTemplate(): string {
    const headers = REQUIRED_HEADERS.join(',');
    const sampleRow = [
        'iPhone 14 Pro',
        'Celulares e Smartphones',
        'Apple iPhone 14 Pro with 128GB storage',
        '999.99',
        'https://example.com/iphone14pro.jpg'
    ].join(',');
    
    return `${headers}\n${sampleRow}`;
}

export function downloadCsvTemplate() {
    const csvContent = generateCsvTemplate();
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'product_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}
