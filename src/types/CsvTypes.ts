
export interface CsvProduct {
    name: string;
    category: string;
    description: string;
    price: number;
    pictureUrl: string;
    isValid: boolean;
    errors: string[];
}

export interface CsvUploadState {
    step: 'upload' | 'preview' | 'processing' | 'complete';
    file: File | null;
    products: CsvProduct[];
    processedCount: number;
    successCount: number;
    errorCount: number;
    errors: string[];
}

export interface CsvParseResult {
    success: boolean;
    products: CsvProduct[];
    errors: string[];
}
