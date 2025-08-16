import { render, screen } from '@testing-library/react';
import ProductImage from './ProductImage';

describe('ProductImage', () => {
    it('renders an image with the provided url', () => {
        const testUrl = 'https://example.com/image.jpg';
        render(<ProductImage url={testUrl} />);
        const img = screen.getByAltText('Product') as HTMLImageElement;
        expect(img).toBeInTheDocument();
        expect(img.src).toBe(testUrl);
    });
});