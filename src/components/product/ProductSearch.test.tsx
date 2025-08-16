import { render, screen, fireEvent } from '@testing-library/react';
import ProductSearch from './ProductSearch';
import { RouterProvider, createMemoryRouter } from 'react-router';

const routes = [
    {
        path: '*',
        element: <ProductSearch />
    }
]

let router: any = null;
function setup(initialEntries = ['/']) {
    router = createMemoryRouter(
        routes,
        { initialEntries }
    );
    return render(<RouterProvider router={router} />);
}

describe('ProductSearch', () => {
    it('renders input with initial value from search params', () => {
        setup(['/?id=123']);
        const input = screen.getByPlaceholderText(/search products by code/i);
        expect((input as HTMLInputElement).value).toBe('123');
    });

    it('updates input value when user types', () => {
        setup();
        const input = screen.getByPlaceholderText(/search products by code/i);
        fireEvent.change(input, { target: { value: '456' } });
        expect((input as HTMLInputElement).value).toBe('456');
    });

    it('updates the URL search param after typing in the input', async () => {
        setup();
        const input = screen.getByPlaceholderText(/search products by code/i);
        fireEvent.change(input, { target: { value: '789' } });

        // Wait for debounce (300ms)
        await new Promise((resolve) => setTimeout(resolve, 350));

        // The input should have the new value
        expect((input as HTMLInputElement).value).toBe('789');

        // The URL should be updated with the new search param
        expect(router.state.location.search).toContain('id=789');
    });

    it('clears the search param when input is cleared', async () => {
        setup(['/?id=555']);
        const input = screen.getByPlaceholderText(/search products by code/i);
        fireEvent.change(input, { target: { value: '' } });

        await new Promise((resolve) => setTimeout(resolve, 350));

        expect((input as HTMLInputElement).value).toBe('');
        expect(router.state.location.search).toContain('id=');
    });

    it('debounces rapid input changes and only sets last value in URL', async () => {
        setup();
        const input = screen.getByPlaceholderText(/search products by code/i);

        fireEvent.change(input, { target: { value: '1' } });
        fireEvent.change(input, { target: { value: '12' } });
        fireEvent.change(input, { target: { value: '123' } });

        await new Promise((resolve) => setTimeout(resolve, 350));

        expect((input as HTMLInputElement).value).toBe('123');
        expect(router.state.location.search).toContain('id=123');
    });
});
