import { Form, Link } from "react-router";

// pass product
export default function ProductActions({ productId }: { productId: number }) {
    return (
        <>
            <Link className="card-footer-item" to={`products/${productId}`}>
                <span className="icon-text">
                    <span className="icon has-text-info">
                        <i className="fas fa-edit"></i>
                    </span>
                    <span>Editar</span>
                </span>
            </Link>
            
            <Form method="post" action="/" className="card-footer-item">
                <input type="hidden" name="actionType" value="delete" />
                <input type="hidden" name="id" value={productId} />
                <button 
                    type="submit" 
                    className="button is-ghost is-fullwidth"
                    onClick={(e) => {
                        if (!window.confirm('Tem certeza que deseja excluir este produto?')) {
                            e.preventDefault();
                        }
                    }}
                >
                    <span className="icon-text">
                        <span className="icon has-text-danger">
                            <i className="fas fa-trash"></i>
                        </span>
                        <span>Excluir</span>
                    </span>
                </button>
            </Form>
        </>
    );
}