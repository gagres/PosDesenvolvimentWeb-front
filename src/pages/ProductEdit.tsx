import { useLoaderData } from "react-router";
import ProductForm from "../components/product/ProductForm";

export default function ProductEdit() {
    const product = useLoaderData();

    return (
        <div>
            <h1>Edit Product</h1>
            <ProductForm product={product} />
        </div>
    );
}