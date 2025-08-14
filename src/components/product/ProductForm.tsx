import { useState } from "react";
import Product from "../../models/Product";
import { Form, Link } from "react-router";

interface ProductFormProps {
    product?: Product;
}

export default function ProductForm({ product }: ProductFormProps)
{
    const categories = ["Celulares e Smartphones"];
    const [formData, setFormData] = useState(product);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = event.target;
        setFormData((prevState: any) => ({ ...prevState, [name]: value }));
    };

    return (
        <Form action="/" method={formData?.id ? "put" : "post"}>
            <input type="hidden" name="actionType" value={formData?.id ? "update" : "create"} />
            <input style={{ display: 'none' }} type="number" name="id" value={formData?.id} onChange={handleChange} />
            <div>
                <label htmlFor="name">Nome:</label>
                <input type="text" name="name" required value={formData?.name} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="description">Descrição:</label>
                <textarea name="description" required onChange={handleChange} defaultValue={formData?.description}></textarea>
            </div>
            <div>
                <label htmlFor="price">Preço:</label>
                <input type="number" name="price" step="0.01" required value={formData?.price} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="category">Categoria:</label>
                <select name="category" required value={formData?.category} onChange={handleChange}>
                    {categories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="pictureUrl">URL da imagem:</label>
                <input type="text" name="pictureUrl" required value={formData?.pictureUrl} onChange={handleChange} />
            </div>
            <button type="submit">{formData?.id ? "Atualizar Produto" : "Adicionar Produto"}</button>
            <Link to="/"><button type="button" style={{ marginLeft: '8px' }}>Cancelar</button></Link>
        </Form>
    );
}