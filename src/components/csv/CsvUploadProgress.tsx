
import React from 'react';

interface CsvUploadProgressProps {
    totalProducts: number;
    processedProducts: number;
    successCount: number;
    errorCount: number;
}

export default function CsvUploadProgress({ 
    totalProducts, 
    processedProducts, 
    successCount, 
    errorCount 
}: CsvUploadProgressProps) {
    const progressPercentage = totalProducts > 0 ? (processedProducts / totalProducts) * 100 : 0;

    return (
        <div className="section">
            <div className="container">
                <div className="columns is-centered">
                    <div className="column is-8">
                        <div className="box has-text-centered">
                            <h2 className="title is-4">
                                <span className="icon is-large">
                                    <i className="fas fa-cog fa-spin fa-2x"></i>
                                </span>
                                <br />
                                Criando Produtos...
                            </h2>

                            <p className="subtitle is-6 mb-5">
                                Por favor, aguarde enquanto criamos os produtos. Não feche esta página.
                            </p>

                            {/* Progress Bar */}
                            <div className="field">
                                <label className="label">Progresso</label>
                                <progress 
                                    className="progress is-primary is-large" 
                                    value={progressPercentage} 
                                    max="100"
                                >
                                    {Math.round(progressPercentage)}%
                                </progress>
                                <p className="help">
                                    {processedProducts} de {totalProducts} produtos processados
                                </p>
                            </div>

                            {/* Statistics */}
                            <div className="level mt-5">
                                <div className="level-item has-text-centered">
                                    <div>
                                        <p className="heading">Total</p>
                                        <p className="title is-4">{totalProducts}</p>
                                    </div>
                                </div>
                                <div className="level-item has-text-centered">
                                    <div>
                                        <p className="heading">Processados</p>
                                        <p className="title is-4 has-text-info">{processedProducts}</p>
                                    </div>
                                </div>
                                <div className="level-item has-text-centered">
                                    <div>
                                        <p className="heading">Sucessos</p>
                                        <p className="title is-4 has-text-success">{successCount}</p>
                                    </div>
                                </div>
                                <div className="level-item has-text-centered">
                                    <div>
                                        <p className="heading">Erros</p>
                                        <p className="title is-4 has-text-danger">{errorCount}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Loading Animation */}
                            <div className="mt-5">
                                <div className="columns is-mobile is-centered">
                                    <div className="column is-narrow">
                                        <span className="icon is-large has-text-primary">
                                            <i className="fas fa-cloud-upload-alt fa-3x"></i>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
