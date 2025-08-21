import ProductComponent from "./Product";
import Product from "../../models/Product";

export default function ProductList({ products }: { products: Product[] }) {
    if (products.length === 0) {
        return (
            <section className="section">
                <div className="container">
                    <div className="has-text-centered">
                        <div className="notification is-warning is-light">
                            <span className="icon is-large">
                                <i className="fas fa-inbox fa-2x"></i>
                            </span>
                            <h3 className="title is-4 mt-4">Nenhum produto encontrado</h3>
                            <p className="subtitle is-6">
                                Não há produtos cadastrados ou nenhum produto corresponde à sua busca.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="section products-grid">
            <div className="container">
                <div className="products-grid-container">
                    {products.map(product => (
                        <div key={product.id} className="product-grid-item">
                            <ProductComponent product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}