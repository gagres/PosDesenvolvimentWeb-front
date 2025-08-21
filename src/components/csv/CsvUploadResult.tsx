
import React from 'react';
import { Link } from 'react-router';
import { BulkCreateResult } from '../../services/csvProductService';

interface CsvUploadResultProps {
    result: BulkCreateResult;
    onStartOver: () => void;
}

export default function CsvUploadResult({ result, onStartOver }: CsvUploadResultProps) {
    const { success, successCount, errorCount, errors } = result;

    return (
        <div className="section">
            <div className="container">
                <div className="columns is-centered">
                    <div className="column is-8">
                        <div className="box has-text-centered">
                            <h2 className="title is-4">
                                <span className="icon is-large">
                                    <i className={`fas ${success ? 'fa-check-circle has-text-success' : 'fa-exclamation-triangle has-text-warning'} fa-2x`}></i>
                                </span>
                                <br />
                                {success ? 'Upload Concluído com Sucesso!' : 'Upload Concluído com Avisos'}
                            </h2>

                            <p className="subtitle is-6 mb-5">
                                {success 
                                    ? 'Todos os produtos foram criados com sucesso.' 
                                    : 'Alguns produtos foram criados, mas houveram problemas com outros.'
                                }
                            </p>

                            {/* Summary Statistics */}
                            <div className="level">
                                <div className="level-item has-text-centered">
                                    <div>
                                        <p className="heading">Produtos Criados</p>
                                        <p className="title is-3 has-text-success">{successCount}</p>
                                    </div>
                                </div>
                                {errorCount > 0 && (
                                    <div className="level-item has-text-centered">
                                        <div>
                                            <p className="heading">Erros</p>
                                            <p className="title is-3 has-text-danger">{errorCount}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Error Details */}
                            {errorCount > 0 && (
                                <div className="box has-background-danger-light mt-5">
                                    <h4 className="title is-5 has-text-danger">
                                        <span className="icon">
                                            <i className="fas fa-exclamation-triangle"></i>
                                        </span>
                                        Produtos com Problemas
                                    </h4>
                                    <div className="content has-text-left">
                                        {errors.map((error, index) => (
                                            <div key={index} className="notification is-danger is-light mb-3">
                                                <p><strong>Produto:</strong> {error.product.name}</p>
                                                <p><strong>Erro:</strong> {error.error}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Success Message */}
                            {successCount > 0 && (
                                <div className="notification is-success is-light mt-5">
                                    <div className="content">
                                        <strong>✅ Sucesso!</strong> {successCount} produto(s) foram criados com sucesso e já estão disponíveis na lista de produtos.
                                    </div>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="field is-grouped is-grouped-centered mt-6">
                                <div className="control">
                                    <Link to="/" className="button is-primary is-large">
                                        <span className="icon">
                                            <i className="fas fa-list"></i>
                                        </span>
                                        <span>Ver Lista de Produtos</span>
                                    </Link>
                                </div>
                                <div className="control">
                                    <button 
                                        className="button is-info is-large"
                                        onClick={onStartOver}
                                    >
                                        <span className="icon">
                                            <i className="fas fa-redo"></i>
                                        </span>
                                        <span>Fazer Novo Upload</span>
                                    </button>
                                </div>
                            </div>

                            {/* Tips for next time */}
                            {errorCount > 0 && (
                                <div className="box has-background-info-light mt-5">
                                    <h5 className="title is-6 has-text-info">
                                        <span className="icon">
                                            <i className="fas fa-lightbulb"></i>
                                        </span>
                                        Dicas para o próximo upload:
                                    </h5>
                                    <div className="content has-text-left">
                                        <ul>
                                            <li>Verifique se todas as colunas obrigatórias estão preenchidas</li>
                                            <li>Certifique-se de que os preços são números válidos e positivos</li>
                                            <li>Confirme se as URLs das imagens são válidas e acessíveis</li>
                                            <li>Use o template CSV fornecido para evitar erros de formato</li>
                                        </ul>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
