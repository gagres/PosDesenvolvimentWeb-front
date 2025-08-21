import { useLoaderData } from "react-router";
import ProductForm from "../components/product/ProductForm";

export default function ProductEdit() {
    const product = useLoaderData();

    return (
        <>
            <section className="hero is-info">
                <div className="hero-body">
                    <div className="container has-text-centered">
                        <h1 className="title is-3">
                            <span className="icon is-large">
                                <i className="fas fa-edit"></i>
                            </span>
                            Editar Produto
                        </h1>
                        <h2 className="subtitle">
                            Atualize as informações do produto
                        </h2>
                    </div>
                </div>
            </section>
            <ProductForm product={product} />
        </>
    );
}