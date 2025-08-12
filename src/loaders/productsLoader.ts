import Product from "../models/Product";
import axios from "axios";

export async function addProduct(product: Product) {
    await axios.post('http://localhost:3000/products', product);
}

export default async function productsLoader({ request }: { request: Request }) {
    const url = new URL(request.url);
    const searchParams = url.searchParams;
    const params: Record<string, string> = {};

    if (searchParams.has('id')) {
        params.id = searchParams.get('id') ?? '';
    }

    try {
        const response = await axios.get('http://localhost:3000/products', { params });
        return response.data.map((item: any) => Product.fromObject(item));
    } catch (error) {
        console.log('Error loading products:', error);
        return [];
    }
}