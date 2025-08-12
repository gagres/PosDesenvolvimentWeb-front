import { useEffect, useState } from 'react';
import './ProductSearch.css';
import { useSearchParams } from 'react-router';

export default function ProductSearch() {
    let [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const [inputValue, setInputValue] = useState(searchParams.get('id') || '');

    // timeout and dispatch no use effect to handle search input changes
    useEffect(() => {
        setInputValue(searchParams.get('id') || '');
    }, [searchParams]);

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setInputValue(value);

        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }
        setSearchTimeout(
            setTimeout(() => {
                setSearchParams({ id: value });
            }, 300)
        );
    };

    return (
        <div className="search-container">
            <input 
                type="number" 
                className="search-input"
                value={inputValue}
                onChange={handleSearch} 
                placeholder="Search products by code..."
            />
        </div>
    );
}