import Product from "../models/Product";
import data from '../data.json';
import axios from "axios";

export function addProduct(product: Product) {
    const lastId = data[data.length - 1]?.id;
    data.push({ ...product, id: lastId ? lastId + 1 : 1 });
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