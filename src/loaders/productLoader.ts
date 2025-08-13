import productService from "../services/productService";

export default async function productLoader({ params }: { params: any }) {
    try {
        return await productService.getProductById(params.id);
    } catch (error) {
        console.log('Error loading products:', error);
        return [];
    }
}