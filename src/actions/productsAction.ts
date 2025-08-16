import { redirect } from "react-router";
import Product from "../models/Product";
import { addProduct, deleteProduct, updateProduct } from "../services/productService";

export default async function productsAction({ request }: { request: Request }) {
    const formData = await request.formData();
    const productData = Object.fromEntries(formData);
    const product = Product.fromObject(productData);

    try {
        switch (formData.get('actionType')) {
            case 'delete':
                await deleteProduct(product.id);
                break;
            case 'update':
                await updateProduct(product);
                break;
            case 'create':
                await addProduct(product);
                break;
            default:
                throw new Error('Invalid action type');
        }
        return redirect('/'); // Redirect to the product list after creating a product
    } catch (error) {
        console.error(`Error on product action ${formData.get('actionType')}:`, error);
    }
};