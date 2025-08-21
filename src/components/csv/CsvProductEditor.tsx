
import React from 'react';
import { CsvProduct } from '../../types/CsvTypes';

interface CsvProductEditorProps {
    product: CsvProduct;
    index: number;
    onUpdate: (index: number, updatedProduct: CsvProduct) => void;
    onRemove: (index: number) => void;
}

export default function CsvProductEditor({ product, index, onUpdate, onRemove }: CsvProductEditorProps) {
    const handleFieldChange = (field: keyof CsvProduct, value: string | number) => {
        const updatedProduct = { ...product };
        
        // Update the field
        (updatedProduct as any)[field] = value;
        
        // Re-validate the product
        const errors: string[] = [];
        if (!updatedProduct.name?.trim()) errors.push('Nome é obrigatório');
        if (!updatedProduct.category?.trim()) errors.push('Categoria é obrigatória');
        if (!updatedProduct.description?.trim()) errors.push('Descrição é obrigatória');
        if (!updatedProduct.pictureUrl?.trim()) errors.push('URL da imagem é obrigatória');
        if (typeof updatedProduct.price !== 'number' || updatedProduct.price <= 0) {
            errors.push('Preço deve ser um número positivo');
        }
        
        // Validate URL format
        if (updatedProduct.pictureUrl) {
            try {
                new URL(updatedProduct.pictureUrl);
            } catch {
                errors.push('URL da imagem deve ser válida');
            }
        }
        
        updatedProduct.errors = errors;
        updatedProduct.isValid = errors.length === 0;
        
        onUpdate(index, updatedProduct);
    };

    return (
        <div className={`box ${!product.isValid ? 'has-background-danger-light' : 'has-background-success-light'}`}>
            <div className="level">
                <div className="level-left">
                    <div className="level-item">
                        <h6 className="title is-6">
                            <span className="icon">
                                <i className={`fas ${product.isValid ? 'fa-check-circle has-text-success' : 'fa-exclamation-triangle has-text-danger'}`}></i>
                            </span>
                            Produto #{index + 1}
                        </h6>
                    </div>
                </div>
                <div className="level-right">
                    <div className="level-item">
                        <span className={`tag ${product.isValid ? 'is-success' : 'is-danger'}`}>
                            {product.isValid ? 'Válido' : 'Inválido'}
                        </span>
                    </div>
                    <div className="level-item">
                        <button 
                            className="button is-danger is-small"
                            onClick={() => {
                                if (window.confirm(`Tem certeza que deseja remover "${product.name || 'este produto'}" da lista?`)) {
                                    onRemove(index);
                                }
                            }}
                            title="Remover produto da lista"
                        >
                            <span className="icon is-small">
                                <i className="fas fa-trash"></i>
                            </span>
                            <span>Remover</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Error Messages */}
            {!product.isValid && product.errors.length > 0 && (
                <div className="notification is-danger is-light mb-4">
                    <div className="content">
                        <strong>Erros encontrados:</strong>
                        <ul className="mt-2">
                            {product.errors.map((error, idx) => (
                                <li key={idx}>{error}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}

            <div className="columns is-multiline">
                {/* Name Field */}
                <div className="column is-6">
                    <div className="field">
                        <label className="label has-text-weight-bold has-text-dark">Nome do Produto</label>
                        <div className="control has-icons-left">
                            <input
                                className={`input ${!product.name?.trim() ? 'is-danger' : 'is-success'}`}
                                type="text"
                                value={product.name || ''}
                                onChange={(e) => handleFieldChange('name', e.target.value)}
                                placeholder="Nome do produto"
                            />
                            <span className="icon is-left">
                                <i className="fas fa-tag"></i>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Category Field */}
                <div className="column is-6">
                    <div className="field">
                        <label className="label has-text-weight-bold has-text-dark">Categoria</label>
                        <div className="control has-icons-left">
                            <input
                                className={`input ${!product.category?.trim() ? 'is-danger' : 'is-success'}`}
                                type="text"
                                value={product.category || ''}
                                onChange={(e) => handleFieldChange('category', e.target.value)}
                                placeholder="Categoria do produto"
                            />
                            <span className="icon is-left">
                                <i className="fas fa-list"></i>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Description Field */}
                <div className="column is-12">
                    <div className="field">
                        <label className="label has-text-weight-bold has-text-dark">Descrição</label>
                        <div className="control">
                            <textarea
                                className={`textarea ${!product.description?.trim() ? 'is-danger' : 'is-success'}`}
                                value={product.description || ''}
                                onChange={(e) => handleFieldChange('description', e.target.value)}
                                placeholder="Descrição do produto"
                                rows={3}
                            />
                        </div>
                    </div>
                </div>

                {/* Price Field */}
                <div className="column is-6">
                    <div className="field">
                        <label className="label has-text-weight-bold has-text-dark">Preço (R$)</label>
                        <div className="control has-icons-left">
                            <input
                                className={`input ${typeof product.price !== 'number' || product.price <= 0 ? 'is-danger' : 'is-success'}`}
                                type="number"
                                step="0.01"
                                min="0"
                                value={product.price || ''}
                                onChange={(e) => handleFieldChange('price', parseFloat(e.target.value) || 0)}
                                placeholder="0.00"
                            />
                            <span className="icon is-left">
                                <i className="fas fa-dollar-sign"></i>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Picture URL Field */}
                <div className="column is-6">
                    <div className="field">
                        <label className="label has-text-weight-bold has-text-dark">URL da Imagem</label>
                        <div className="control has-icons-left">
                            <input
                                className={`input ${!product.pictureUrl?.trim() ? 'is-danger' : 'is-success'}`}
                                type="url"
                                value={product.pictureUrl || ''}
                                onChange={(e) => handleFieldChange('pictureUrl', e.target.value)}
                                placeholder="https://exemplo.com/imagem.jpg"
                            />
                            <span className="icon is-left">
                                <i className="fas fa-image"></i>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
