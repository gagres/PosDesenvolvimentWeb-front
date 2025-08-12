import productService from "../services/productService";

export default async function productsLoader({ request }: { request: Request }) {
    const url = new URL(request.url);
    const searchParams = url.searchParams;
    const params: Record<string, string> = {};

    if (searchParams.has('id')) {
        params.id = searchParams.get('id') ?? '';
    }

    try {
        return await productService.getProducts(params);
    } catch (error) {
        console.log('Error loading products:', error);
        return [];
    }
}