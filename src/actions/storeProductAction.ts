import { redirect } from "react-router";
import Product from "../models/Product";
import { addProduct, deleteProduct, updateProduct } from "../services/productService";

export default async function storeProductAction({ request }: { request: Request }) {
    const formData = await request.formData();
    const productData = Object.fromEntries(formData);
    const product = Product.fromObject(productData);

    try {
        if (formData.has('actionType') && formData.get('actionType') === 'delete') {
            await deleteProduct(product.id);
        } else if (product.id) {
            await updateProduct(product);
        } else {
            await addProduct(product);
        }
        return redirect('/'); // Redirect to the product list after creating a product
    } catch (error) {
        console.error('Error adding product:', error);
    }
};