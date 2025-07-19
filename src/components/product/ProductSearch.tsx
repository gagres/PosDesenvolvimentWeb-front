import { useState } from 'react';
import './ProductSearch.css';

export default function ProductSearch({ setSearchInput }: { setSearchInput: React.Dispatch<React.SetStateAction<string>> }) {
    let [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);
    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }
        setSearchTimeout(
                setTimeout(() => {
                setSearchInput(event.target.value);
            }, 300)
        );
    }

    return (
        <div className="search-container">
            <input 
                type="text" 
                className="search-input"
                onChange={handleSearch} 
                placeholder="Search products..." 
            />
        </div>
    )
}