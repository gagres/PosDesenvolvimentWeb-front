import { useEffect, useState } from 'react';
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
        <section className="search-section">
            <div className="container">
                <div className="columns is-centered">
                    <div className="column is-half">
                        <div className="field has-addons">
                            <div className="control has-icons-left is-expanded">
                                <input 
                                    type="number" 
                                    className="input is-large is-rounded has-text-centered"
                                    value={inputValue}
                                    onChange={handleSearch} 
                                    placeholder="Buscar produtos por código..."
                                />
                                <span className="icon is-left">
                                    <i className="fas fa-search"></i>
                                </span>
                            </div>
                            <div className="control">
                                <button className="button is-large is-white">
                                    <span className="icon">
                                        <i className="fas fa-search"></i>
                                    </span>
                                </button>
                            </div>
                        </div>
                        <p className="help has-text-white has-text-centered mt-3">
                            Digite o código do produto para buscar
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}