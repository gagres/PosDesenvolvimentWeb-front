import { useEffect, useMemo, useState } from "react";
import ProductList from "../components/product/ProductList"
import ProductSearch from "../components/product/ProductSearch";
import Product from "../models/Product";

import data from './data.json';

export default function ProductListPage() {
    const [searchInput, setSearchInput] = useState<string>('');
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        setProducts(data.map((item) => Product.fromObject(item)));
    }, [])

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