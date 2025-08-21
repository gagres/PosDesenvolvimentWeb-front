
import React, { useRef } from 'react';
import { downloadCsvTemplate } from '../../utils/csvParser';

interface CsvFileUploadProps {
    onFileSelect: (file: File) => void;
    isLoading?: boolean;
}

export default function CsvFileUpload({ onFileSelect, isLoading = false }: CsvFileUploadProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && file.type === 'text/csv') {
            onFileSelect(file);
        } else {
            alert('Por favor, selecione um arquivo CSV válido.');
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const handleDragOver = (event: React.DragEvent) => {
        event.preventDefault();
        event.currentTarget.classList.add('is-hovered');
    };

    const handleDragLeave = (event: React.DragEvent) => {
        event.preventDefault();
        event.currentTarget.classList.remove('is-hovered');
    };

    const handleDrop = (event: React.DragEvent) => {
        event.preventDefault();
        event.currentTarget.classList.remove('is-hovered');
        
        const files = event.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            if (file.type === 'text/csv') {
                onFileSelect(file);
            } else {
                alert('Por favor, selecione um arquivo CSV válido.');
            }
        }
    };

    return (
        <div className="section">
            <div className="container">
                <div className="columns is-centered">
                    <div className="column is-8">
                        <div className="box">
                            <h2 className="title is-4 has-text-centered mb-5">
                                <span className="icon is-large">
                                    <i className="fas fa-file-csv fa-2x"></i>
                                </span>
                                <br />
                                Upload de Produtos via CSV
                            </h2>

                            {/* Download Template Button */}
                            <div className="has-text-centered mb-5">
                                <button 
                                    className="button is-info is-outlined"
                                    onClick={downloadCsvTemplate}
                                    disabled={isLoading}
                                >
                                    <span className="icon">
                                        <i className="fas fa-download"></i>
                                    </span>
                                    <span>Baixar Template CSV</span>
                                </button>
                                <p className="help has-text-grey mt-2">
                                    Baixe o template para ver o formato correto do CSV
                                </p>
                            </div>

                            {/* File Upload Area */}
                            <div 
                                className={`file is-large is-fullwidth ${isLoading ? 'is-loading' : ''}`}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                            >
                                <label className="file-label">
                                    <input
                                        className="file-input"
                                        type="file"
                                        accept=".csv"
                                        onChange={handleFileChange}
                                        ref={fileInputRef}
                                        disabled={isLoading}
                                    />
                                    <span className="file-cta">
                                        <span className="file-icon">
                                            <i className="fas fa-upload"></i>
                                        </span>
                                        <span className="file-label">
                                            {isLoading ? 'Processando...' : 'Escolha um arquivo CSV ou arraste aqui'}
                                        </span>
                                    </span>
                                </label>
                            </div>

                            {/* Instructions */}
                            <div className="content mt-5">
                                <h5 className="title is-5">Instruções:</h5>
                                <ol>
                                    <li>Baixe o template CSV usando o botão acima</li>
                                    <li>Preencha o template com os dados dos produtos</li>
                                    <li>Certifique-se de que todas as colunas obrigatórias estão preenchidas:</li>
                                    <ul>
                                        <li><strong>name</strong> - Nome do produto</li>
                                        <li><strong>category</strong> - Categoria do produto</li>
                                        <li><strong>description</strong> - Descrição do produto</li>
                                        <li><strong>price</strong> - Preço (número positivo)</li>
                                        <li><strong>pictureUrl</strong> - URL da imagem do produto</li>
                                    </ul>
                                    <li>Salve o arquivo no formato CSV</li>
                                    <li>Faça o upload do arquivo usando o botão acima</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
