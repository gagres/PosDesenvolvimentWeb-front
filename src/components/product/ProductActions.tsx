import { Link } from "react-router";

// pass product
export default function ProductActions({ productId }: { productId: number }) {
    const handleDelete = () => alert("Delete action triggered");

    return (
        <div className="actions">
            <Link to={`products/${productId}`}>
                <button id="edit" className="btn btn-primary">Editar</button>
            </Link>
            <button id="delete" className="btn btn-danger" onClick={handleDelete}>Excluir</button>
        </div>
    )
}