import ProductActions from "./ProductActions";
import ProductImage from "./ProductImage";

import './Product.css';
import Product from "../../models/Product";

export default function ProductComponent({ product }: { product: Product }) {
    return (
        <div className="card">
            <ProductImage url={product.pictureUrl}/>
            <section className="card-info" data-testid="product-info">
                <h2>({product.id}) {product.name}</h2>
                <p>{product.category}</p>
                <p>R$ {product.price.toFixed(2)}</p>
                <ProductActions productId={product.id} />
            </section>
        </div>
    )
}