
import { render, screen, fireEvent } from '@testing-library/react';
import CsvFileUpload from './CsvFileUpload';

// Mock the CSV parser utility
jest.mock('../../utils/csvParser', () => ({
    downloadCsvTemplate: jest.fn()
}));

const mockOnFileSelect = jest.fn();

describe('CsvFileUpload', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders the component correctly', () => {
        render(<CsvFileUpload onFileSelect={mockOnFileSelect} />);
        
        expect(screen.getByText('Upload de Produtos via CSV')).toBeInTheDocument();
        expect(screen.getByText('Baixar Template CSV')).toBeInTheDocument();
        expect(screen.getByText('Escolha um arquivo CSV ou arraste aqui')).toBeInTheDocument();
    });

    it('shows loading state when isLoading is true', () => {
        render(<CsvFileUpload onFileSelect={mockOnFileSelect} isLoading={true} />);
        
        expect(screen.getByText('Processando...')).toBeInTheDocument();
        
        const fileInput = screen.getByRole('button', { name: /baixar template csv/i });
        expect(fileInput).toBeDisabled();
    });

    it('calls onFileSelect when a CSV file is selected', () => {
        render(<CsvFileUpload onFileSelect={mockOnFileSelect} />);
        
        const fileInput = screen.getByDisplayValue('');
        const file = new File(['name,category'], 'test.csv', { type: 'text/csv' });
        
        fireEvent.change(fileInput, { target: { files: [file] } });
        
        expect(mockOnFileSelect).toHaveBeenCalledWith(file);
    });

    it('rejects non-CSV files', () => {
        render(<CsvFileUpload onFileSelect={mockOnFileSelect} />);
        
        // Mock alert
        const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
        
        const fileInput = screen.getByDisplayValue('');
        const file = new File(['content'], 'test.txt', { type: 'text/plain' });
        
        fireEvent.change(fileInput, { target: { files: [file] } });
        
        expect(mockOnFileSelect).not.toHaveBeenCalled();
        expect(alertSpy).toHaveBeenCalledWith('Por favor, selecione um arquivo CSV válido.');
        
        alertSpy.mockRestore();
    });

    it('calls downloadCsvTemplate when download button is clicked', () => {
        const { downloadCsvTemplate } = require('../../utils/csvParser');
        
        render(<CsvFileUpload onFileSelect={mockOnFileSelect} />);
        
        const downloadButton = screen.getByText('Baixar Template CSV');
        fireEvent.click(downloadButton);
        
        expect(downloadCsvTemplate).toHaveBeenCalled();
    });
});
