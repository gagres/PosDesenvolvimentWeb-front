import ProductList from "../components/product/ProductList"
import ProductSearch from "../components/product/ProductSearch";
import { useRouteLoaderData } from "react-router";
import Product from "../models/Product";

export default function ProductListPage() {
    const products = useRouteLoaderData<Product[]>("products") ?? [];

    return (
        <>
            <ProductSearch/>
            <ProductList products={products} />
        </>
    )
}