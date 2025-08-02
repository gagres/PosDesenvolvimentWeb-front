import ProductComponent from "./Product";
import Product from "../../models/Product";

export default function ProductImage({ products }: { products: Product[] }) {
    return (
        <section id="cards">
            {products.map(product => (
                <ProductComponent key={product.id} product={product} />
            ))}
            {products.length === 0 && (
                <div className="no-products">
                    <p>No products found.</p>
                </div>
            )}
        </section>
    )
}