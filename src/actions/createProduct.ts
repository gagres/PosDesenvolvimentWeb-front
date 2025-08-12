import { redirect } from "react-router";
import { addProduct } from "../loaders/productsLoader";
import Product from "../models/Product";

export default async function createProductAction({ request }: { request: Request }) {
    const formData = await request.formData();
    const productData = Object.fromEntries(formData);
    const product = Product.fromObject(productData);

    try {
        await addProduct(product);
        return redirect('/'); // Redirect to the product list after creating a product
    } catch (error) {
        console.error('Error adding product:', error);
    }
};