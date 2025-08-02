import { Link, useNavigate } from "react-router";
import Product from "../../models/Product";
import { addProduct } from "../../loaders/productsLoader";

export default function ProductCreate() {
    const navigate = useNavigate();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        const formData = new FormData(event.currentTarget);
        const productData = Object.fromEntries(formData);
        const product = Product.fromObject(productData);

        addProduct(product);
        
        navigate('/'); // Redirect to the product list after submission
    };

    return (
        <div>
            <h1>Create Product</h1>
            <form method="post" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Nome:</label>
                    <input type="text" name="name" required />
                </div>
                <div>
                    <label htmlFor="description">Descrição:</label>
                    <textarea name="description" required />
                </div>
                <div>
                    <label htmlFor="price">Preço:</label>
                    <input type="number" name="price" step="0.01" required />
                </div>
                <div>
                    <label htmlFor="category">Categoria:</label>
                    <input type="text" name="category" required />
                </div>
                <button type="submit">Adicionar Produto</button>
                <Link to="/"><button type="button" style={{ marginLeft: '8px' }}>Cancelar</button></Link>
            </form>
        </div>
    );
}