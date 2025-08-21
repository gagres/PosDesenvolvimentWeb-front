
import React, { useState } from 'react';
import { CsvUploadState, CsvProduct } from '../types/CsvTypes';
import { parseCsvFile } from '../utils/csvParser';
import { createProductsFromCsv, BulkCreateResult } from '../services/csvProductService';
import CsvFileUpload from '../components/csv/CsvFileUpload';
import CsvProductPreview from '../components/csv/CsvProductPreview';
import CsvUploadProgress from '../components/csv/CsvUploadProgress';
import CsvUploadResult from '../components/csv/CsvUploadResult';
import { useNavigate } from 'react-router';

export default function ProductCsvUpload() {
    const navigate = useNavigate();
    const [uploadState, setUploadState] = useState<CsvUploadState>({
        step: 'upload',
        file: null,
        products: [],
        processedCount: 0,
        successCount: 0,
        errorCount: 0,
        errors: []
    });

    const [uploadResult, setUploadResult] = useState<BulkCreateResult | null>(null);

    const handleFileSelect = async (file: File) => {
        setUploadState(prev => ({
            ...prev,
            step: 'upload',
            file: file
        }));

        try {
            const parseResult = await parseCsvFile(file);
            
            if (parseResult.success) {
                setUploadState(prev => ({
                    ...prev,
                    step: 'preview',
                    products: parseResult.products,
                    errors: parseResult.errors
                }));
            } else {
                alert(`Erro ao processar CSV:\n${parseResult.errors.join('\n')}`);
                setUploadState(prev => ({
                    ...prev,
                    step: 'upload',
                    file: null,
                    products: [],
                    errors: parseResult.errors
                }));
            }
        } catch (error) {
            alert(`Erro inesperado ao processar o arquivo: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
            setUploadState(prev => ({
                ...prev,
                step: 'upload',
                file: null,
                products: [],
                errors: [error instanceof Error ? error.message : 'Erro desconhecido']
            }));
        }
    };

    const handleUpdateProduct = (index: number, updatedProduct: CsvProduct) => {
        setUploadState(prev => ({
            ...prev,
            products: prev.products.map((product, i) => 
                i === index ? updatedProduct : product
            )
        }));
    };

    const handleRemoveProduct = (index: number) => {
        setUploadState(prev => ({
            ...prev,
            products: prev.products.filter((_, i) => i !== index)
        }));
    };

    const handleAddProduct = () => {
        const newProduct: CsvProduct = {
            name: '',
            category: '',
            description: '',
            price: 0,
            pictureUrl: '',
            isValid: false,
            errors: ['Nome é obrigatório', 'Categoria é obrigatória', 'Descrição é obrigatória', 'Preço deve ser um número positivo', 'URL da imagem é obrigatória']
        };

        setUploadState(prev => ({
            ...prev,
            products: [...prev.products, newProduct]
        }));
    };

    const handleConfirmUpload = async () => {
        setUploadState(prev => ({
            ...prev,
            step: 'processing',
            processedCount: 0,
            successCount: 0,
            errorCount: 0
        }));

        try {
            const result = await createProductsFromCsv(
                uploadState.products,
                (processed, total) => {
                    setUploadState(prev => ({
                        ...prev,
                        processedCount: processed,
                        successCount: processed - prev.errorCount
                    }));
                }
            );

            setUploadResult(result);
            setUploadState(prev => ({
                ...prev,
                step: 'complete',
                processedCount: uploadState.products.length,
                successCount: result.successCount,
                errorCount: result.errorCount
            }));

            // If successful and no errors, redirect after a short delay
            if (result.success && result.errorCount === 0) {
                setTimeout(() => {
                    navigate('/');
                }, 3000); // Redirect after 3 seconds
            }

        } catch (error) {
            alert(`Erro ao criar produtos: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
            setUploadState(prev => ({
                ...prev,
                step: 'preview'
            }));
        }
    };

    const handleCancel = () => {
        setUploadState({
            step: 'upload',
            file: null,
            products: [],
            processedCount: 0,
            successCount: 0,
            errorCount: 0,
            errors: []
        });
        setUploadResult(null);
    };

    const handleStartOver = () => {
        handleCancel();
    };

    return (
        <>
            {/* Hero Section */}
            <section className="hero is-info">
                <div className="hero-body">
                    <div className="container has-text-centered">
                        <h1 className="title is-3">
                            <span className="icon is-large">
                                <i className="fas fa-file-csv"></i>
                            </span>
                            Upload de Produtos via CSV
                        </h1>
                        <h2 className="subtitle">
                            Importe múltiplos produtos de uma só vez usando um arquivo CSV
                        </h2>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main>
                {uploadState.step === 'upload' && (
                    <CsvFileUpload 
                        onFileSelect={handleFileSelect}
                        isLoading={false}
                    />
                )}

                {uploadState.step === 'preview' && (
                    <CsvProductPreview
                        products={uploadState.products}
                        onUpdateProduct={handleUpdateProduct}
                        onRemoveProduct={handleRemoveProduct}
                        onAddProduct={handleAddProduct}
                        onConfirm={handleConfirmUpload}
                        onCancel={handleCancel}
                    />
                )}

                {uploadState.step === 'processing' && (
                    <CsvUploadProgress
                        totalProducts={uploadState.products.length}
                        processedProducts={uploadState.processedCount}
                        successCount={uploadState.successCount}
                        errorCount={uploadState.errorCount}
                    />
                )}

                {uploadState.step === 'complete' && uploadResult && (
                    <CsvUploadResult
                        result={uploadResult}
                        onStartOver={handleStartOver}
                    />
                )}
            </main>
        </>
    );
}
