import Product from "../models/Product";
import data from '../data.json';

export default async function productsLoader() {
    return await data.map((item) => Product.fromObject(item))
}