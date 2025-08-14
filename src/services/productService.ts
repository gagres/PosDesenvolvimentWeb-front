import axios from "axios";
import Product from "../models/Product";

/**
 * Adds a new product.
 */
export async function addProduct(product: Product): Promise<Product> {
    const response = await axios.post('http://localhost:3000/products', product);
    return Product.fromObject(response.data);
}

/**
 * Updates an existing product.
 */
export async function updateProduct(product: Product): Promise<Product> {
    const response = await axios.put(`http://localhost:3000/products/${product.id}`, product);
    return Product.fromObject(response.data);
}

/**
 * Deletes a product.
 */
export async function deleteProduct(id: number): Promise<void> {
    await axios.delete(`http://localhost:3000/products/${id}`);
}

/**
 * Fetches products with optional parameters.
 * 
 * @param params - Optional parameters to filter products.
 */
export async function getProducts(params: Record<string, string> = {}): Promise<Product[]> {
    const response = await axios.get('http://localhost:3000/products', { params });
    return response.data.map((item: any) => Product.fromObject(item));
}

/**
 * Fetches a product by its ID.
 */
export async function getProductById(id: string): Promise<Product | null> {
    const response = await axios.get(`http://localhost:3000/products/${id}`);
    return response.data ? Product.fromObject(response.data) : null;
}

export default { addProduct, getProducts, getProductById }