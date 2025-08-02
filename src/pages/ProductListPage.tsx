import ProductList from "../components/product/ProductList"
import ProductSearch from "../components/product/ProductSearch";
import { useLoaderData } from "react-router";
import productsLoader from "../loaders/productsLoader";

export default function ProductListPage() {
    const products = useLoaderData<typeof productsLoader>();

    return (
        <>
            <ProductSearch/>
            <ProductList products={products} />
        </>
    )
}