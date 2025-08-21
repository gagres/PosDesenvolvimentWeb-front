
import React from 'react';
import { CsvProduct } from '../../types/CsvTypes';
import CsvProductEditor from './CsvProductEditor';

interface CsvProductPreviewProps {
    products: CsvProduct[];
    onUpdateProduct: (index: number, updatedProduct: CsvProduct) => void;
    onRemoveProduct: (index: number) => void;
    onAddProduct: () => void;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function CsvProductPreview({ 
    products, 
    onUpdateProduct, 
    onRemoveProduct,
    onAddProduct,
    onConfirm, 
    onCancel 
}: CsvProductPreviewProps) {
    const validProducts = products.filter(p => p.isValid);
    const invalidProducts = products.filter(p => !p.isValid);

    return (
        <div className="section">
            <div className="container">
                <div className="box">
                    <h2 className="title is-4 has-text-centered">
                        <span className="icon is-large">
                            <i className="fas fa-eye fa-2x"></i>
                        </span>
                        <br />
                        Visualizar e Editar Produtos
                    </h2>

                    {/* Summary */}
                    <div className="level">
                        <div className="level-item has-text-centered">
                            <div>
                                <p className="heading">Total</p>
                                <p className="title is-3">{products.length}</p>
                            </div>
                        </div>
                        <div className="level-item has-text-centered">
                            <div>
                                <p className="heading">Válidos</p>
                                <p className="title is-3 has-text-success">{validProducts.length}</p>
                            </div>
                        </div>
                        <div className="level-item has-text-centered">
                            <div>
                                <p className="heading">Inválidos</p>
                                <p className="title is-3 has-text-danger">{invalidProducts.length}</p>
                            </div>
                        </div>
                    </div>

                    {/* Warning if there are invalid products */}
                    {invalidProducts.length > 0 && (
                        <div className="notification is-warning">
                            <div className="content">
                                <strong>⚠️ Atenção:</strong> {invalidProducts.length} produto(s) contém erros e precisam ser corrigidos antes de continuar.
                                <br />
                                <small>Role para baixo para editar os produtos com problemas.</small>
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="field is-grouped is-grouped-centered mb-6">
                        <div className="control">
                            <button 
                                className="button is-primary is-large"
                                onClick={onConfirm}
                                disabled={invalidProducts.length > 0}
                            >
                                <span className="icon">
                                    <i className="fas fa-check"></i>
                                </span>
                                <span>Confirmar e Criar Produtos ({validProducts.length})</span>
                            </button>
                        </div>
                        <div className="control">
                            <button 
                                className="button is-light is-large"
                                onClick={onCancel}
                            >
                                <span className="icon">
                                    <i className="fas fa-times"></i>
                                </span>
                                <span>Cancelar</span>
                            </button>
                        </div>
                    </div>

                    {/* Product Editors */}
                    <div className="products-editor">
                        <div className="level">
                            <div className="level-left">
                                <div className="level-item">
                                    <h4 className="title is-5">
                                        <span className="icon">
                                            <i className="fas fa-edit"></i>
                                        </span>
                                        Editar Produtos
                                    </h4>
                                </div>
                            </div>
                            <div className="level-right">
                                <div className="level-item">
                                    <button 
                                        className="button is-info is-small"
                                        onClick={onAddProduct}
                                        title="Adicionar novo produto manualmente"
                                    >
                                        <span className="icon is-small">
                                            <i className="fas fa-plus"></i>
                                        </span>
                                        <span>Adicionar Produto</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        {/* Show invalid products first */}
                        {invalidProducts.length > 0 && (
                            <div className="mb-5">
                                <h5 className="subtitle is-6 has-text-danger">
                                    <span className="icon">
                                        <i className="fas fa-exclamation-triangle"></i>
                                    </span>
                                    Produtos com Erros (Corrigir Primeiro)
                                </h5>
                                {products.map((product, index) => {
                                    if (!product.isValid) {
                                        return (
                                            <CsvProductEditor
                                                key={index}
                                                product={product}
                                                index={index}
                                                onUpdate={onUpdateProduct}
                                                onRemove={onRemoveProduct}
                                            />
                                        );
                                    }
                                    return null;
                                })}
                            </div>
                        )}

                        {/* Show valid products */}
                        {validProducts.length > 0 && (
                            <div>
                                <h5 className="subtitle is-6 has-text-success">
                                    <span className="icon">
                                        <i className="fas fa-check-circle"></i>
                                    </span>
                                    Produtos Válidos
                                </h5>
                                {products.map((product, index) => {
                                    if (product.isValid) {
                                        return (
                                            <CsvProductEditor
                                                key={index}
                                                product={product}
                                                index={index}
                                                onUpdate={onUpdateProduct}
                                                onRemove={onRemoveProduct}
                                            />
                                        );
                                    }
                                    return null;
                                })}
                            </div>
                        )}
                    </div>

                    {/* Bottom Action Buttons */}
                    <div className="field is-grouped is-grouped-centered mt-6">
                        <div className="control">
                            <button 
                                className="button is-primary is-large"
                                onClick={onConfirm}
                                disabled={invalidProducts.length > 0}
                            >
                                <span className="icon">
                                    <i className="fas fa-check"></i>
                                </span>
                                <span>Confirmar e Criar Produtos ({validProducts.length})</span>
                            </button>
                        </div>
                        <div className="control">
                            <button 
                                className="button is-light is-large"
                                onClick={onCancel}
                            >
                                <span className="icon">
                                    <i className="fas fa-times"></i>
                                </span>
                                <span>Cancelar</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
