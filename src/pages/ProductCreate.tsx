import { Form, Link } from "react-router";

export default function ProductCreate() {
    const categories = ["Celulares e Smartphones"];

    return (
        <div>
            <h1>Create Product</h1>
            <Form action="/" method="post">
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
                    <select name="category" required>
                        {categories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="pictureUrl">URL da imagem:</label>
                    <input type="text" name="pictureUrl" required />
                </div>
                <button type="submit">Adicionar Produto</button>
                <Link to="/"><button type="button" style={{ marginLeft: '8px' }}>Cancelar</button></Link>
            </Form>
        </div>
    );
}