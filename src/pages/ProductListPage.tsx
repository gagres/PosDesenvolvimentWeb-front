import { SetStateAction } from "react";
import ProductList from "../components/product/ProductList"
import ProductSearch from "../components/product/ProductSearch";
import { useLoaderData, useSearchParams } from "react-router";
import productsLoader from "../loaders/productsLoader";

export default function ProductListPage() {
    const [_, setSearchParams] = useSearchParams();
    const products = useLoaderData<typeof productsLoader>();

    const setSearchInput = (input: SetStateAction<string>) => {
        setSearchParams({ id: input.toString() });
    }

    return (
        <>
            <ProductSearch setSearchInput={setSearchInput} />
            <ProductList products={products} />
        </>
    )
}