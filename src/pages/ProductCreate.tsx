import ProductForm from "../components/product/ProductForm";

export default function ProductCreate() {
    return (
        <>
            <section className="hero is-light">
                <div className="hero-body">
                    <div className="container has-text-centered">
                        <h1 className="title is-3">
                            <span className="icon is-large">
                                <i className="fas fa-plus-circle"></i>
                            </span>
                            Criar Novo Produto
                        </h1>
                        <h2 className="subtitle">
                            Adicione um novo produto ao seu catálogo
                        </h2>
                    </div>
                </div>
            </section>
            <ProductForm />
        </>
    );
}