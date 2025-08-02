import { useMemo, useState } from "react";
import ProductList from "../components/product/ProductList"
import ProductSearch from "../components/product/ProductSearch";
import { useLoaderData } from "react-router";
import productsLoader from "../loaders/productsLoader";

export default function ProductListPage() {
    const [searchInput, setSearchInput] = useState<string>('');
    const products = useLoaderData<typeof productsLoader>();

    const filteredProducts = useMemo(() => {
        return products.filter(product =>
            product.id.toString().includes(searchInput)
        );
    }, [products, searchInput]);

    return (
        <>
            <ProductSearch setSearchInput={setSearchInput} />  
            <ProductList products={filteredProducts}/>
        </>
    )
}