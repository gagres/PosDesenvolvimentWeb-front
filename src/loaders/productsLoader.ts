import Product from "../models/Product";
import data from '../data.json';

export function addProduct(product: Product) {
    const lastId = data[data.length - 1]?.id;
    data.push({ ...product, id: lastId ? lastId + 1 : 1 });
}

export default async function productsLoader({ request }: { request: Request }) {
    const url = new URL(request.url);
    const searchParams = url.searchParams;
    const products = await Promise.all(data.map((item) => Product.fromObject(item)));

    if (searchParams.has('id')) {
        const id = searchParams.get('id') ?? '';
        return products.filter(product => product.id.toString().includes(id));
    }

    return products;
}