
import { addProduct } from './productService';
import Product from '../models/Product';
import { CsvProduct } from '../types/CsvTypes';

export interface BulkCreateResult {
    success: boolean;
    successCount: number;
    errorCount: number;
    errors: Array<{ product: CsvProduct; error: string }>;
}

export async function createProductsFromCsv(
    csvProducts: CsvProduct[],
    onProgress?: (processed: number, total: number) => void
): Promise<BulkCreateResult> {
    const validProducts = csvProducts.filter(p => p.isValid);
    const errors: Array<{ product: CsvProduct; error: string }> = [];
    let successCount = 0;
    
    // Add invalid products to errors
    csvProducts.filter(p => !p.isValid).forEach(product => {
        errors.push({
            product,
            error: `Validation errors: ${product.errors.join(', ')}`
        });
    });
    
    // Process valid products in batches to avoid overwhelming the server
    const batchSize = 5;
    const batches = [];
    
    for (let i = 0; i < validProducts.length; i += batchSize) {
        batches.push(validProducts.slice(i, i + batchSize));
    }
    
    let processedCount = 0;
    
    for (const batch of batches) {
        const batchResults = await Promise.all(
            batch.map(async (csvProduct) => {
                try {
                    // Convert CsvProduct to Product (id will be 0, server will assign)
                    const product = new Product(
                        0, // id will be assigned by server
                        csvProduct.name,
                        csvProduct.category,
                        csvProduct.description,
                        csvProduct.price,
                        csvProduct.pictureUrl
                    );
                    
                    await addProduct(product);
                    return { success: true as const, product: csvProduct };
                } catch (error) {
                    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
                    return {
                        success: false as const,
                        product: csvProduct,
                        error: `Failed to create product: ${errorMessage}`
                    };
                }
            })
        );
        
        // Count successes and collect errors
        const batchSuccessCount = batchResults.filter(result => result.success).length;
        const batchErrors = batchResults
            .filter((result): result is { success: false; product: CsvProduct; error: string } => !result.success)
            .map(result => ({
                product: result.product,
                error: result.error
            }));
        
        successCount += batchSuccessCount;
        errors.push(...batchErrors);
        processedCount += batch.length;
        
        if (onProgress) {
            onProgress(processedCount, csvProducts.length);
        }
        
        // Add a small delay between batches to be nice to the server
        if (batches.indexOf(batch) < batches.length - 1) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }
    
    return {
        success: errors.length === 0,
        successCount,
        errorCount: errors.length,
        errors
    };
}
