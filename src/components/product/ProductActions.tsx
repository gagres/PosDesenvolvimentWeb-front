import { Form, Link, redirect } from "react-router";
import { deleteProduct } from "../../services/productService";

// pass product
export default function ProductActions({ productId }: { productId: number }) {
    const handleDelete = async () => {
        await deleteProduct(productId);
        redirect('/'); // Redirect to the product list after deletion
    }

    return (
        <div className="actions">
            <Link to={`products/${productId}`}>
                <button id="edit" className="btn btn-primary">Editar</button>
            </Link>
            <Form method="post" action="/">
                <input type="hidden" name="actionType" value="delete" />
                <input type="hidden" name="id" value={productId} />
                <button id="delete" className="btn btn-danger" type="submit">Excluir</button>
            </Form>
        </div>
    )
}