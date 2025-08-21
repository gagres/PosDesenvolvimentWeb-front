import { useState } from "react";
import Product from "../../models/Product";
import { Form, Link } from "react-router";

interface ProductFormProps {
    product?: Product;
}

export default function ProductForm({ product }: ProductFormProps) {
    const categories = ["Celulares e Smartphones"];
    const [formData, setFormData] = useState(product);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = event.target;
        setFormData((prevState: any) => ({ ...prevState, [name]: value }));
    };

    return (
        <section className="section">
            <div className="container">
                <div className="columns is-centered">
                    <div className="column is-8-tablet is-6-desktop">
                        <div className="box">
                            <h2 className="title is-4 has-text-centered">
                                {formData?.id ? "Editar Produto" : "Criar Novo Produto"}
                            </h2>
                            
                            <Form action="/" method={formData?.id ? "put" : "post"}>
                                <input type="hidden" name="actionType" value={formData?.id ? "update" : "create"} />
                                <input style={{ display: 'none' }} type="number" name="id" value={formData?.id} onChange={handleChange} />
                                
                                <div className="field">
                                    <label className="label" htmlFor="name">Nome do Produto</label>
                                    <div className="control has-icons-left">
                                        <input 
                                            className="input" 
                                            type="text" 
                                            name="name" 
                                            required 
                                            value={formData?.name || ''} 
                                            onChange={handleChange}
                                            placeholder="Digite o nome do produto"
                                        />
                                        <span className="icon is-left">
                                            <i className="fas fa-tag"></i>
                                        </span>
                                    </div>
                                </div>

                                <div className="field">
                                    <label className="label" htmlFor="description">Descrição</label>
                                    <div className="control">
                                        <textarea 
                                            className="textarea" 
                                            name="description" 
                                            required 
                                            onChange={handleChange} 
                                            defaultValue={formData?.description || ''}
                                            placeholder="Descreva o produto..."
                                            rows={4}
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="field">
                                    <label className="label" htmlFor="price">Preço (R$)</label>
                                    <div className="control has-icons-left">
                                        <input 
                                            className="input" 
                                            type="number" 
                                            name="price" 
                                            step="0.01" 
                                            required 
                                            value={formData?.price || ''} 
                                            onChange={handleChange}
                                            placeholder="0.00"
                                        />
                                        <span className="icon is-left">
                                            <i className="fas fa-dollar-sign"></i>
                                        </span>
                                    </div>
                                </div>

                                <div className="field">
                                    <label className="label" htmlFor="category">Categoria</label>
                                    <div className="control">
                                        <div className="select is-fullwidth">
                                            <select name="category" required value={formData?.category || ''} onChange={handleChange}>
                                                <option value="">Selecione uma categoria</option>
                                                {categories.map((category) => (
                                                    <option key={category} value={category}>{category}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="field">
                                    <label className="label" htmlFor="pictureUrl">URL da Imagem</label>
                                    <div className="control has-icons-left">
                                        <input 
                                            className="input" 
                                            type="url" 
                                            name="pictureUrl" 
                                            required 
                                            value={formData?.pictureUrl || ''} 
                                            onChange={handleChange}
                                            placeholder="https://exemplo.com/imagem.jpg"
                                        />
                                        <span className="icon is-left">
                                            <i className="fas fa-image"></i>
                                        </span>
                                    </div>
                                </div>

                                <div className="field is-grouped is-grouped-centered">
                                    <div className="control">
                                        <button className="button is-primary is-large" type="submit">
                                            <span className="icon">
                                                <i className="fas fa-save"></i>
                                            </span>
                                            <span>{formData?.id ? "Atualizar Produto" : "Criar Produto"}</span>
                                        </button>
                                    </div>
                                    <div className="control">
                                        <Link to="/" className="button is-light is-large">
                                            <span className="icon">
                                                <i className="fas fa-times"></i>
                                            </span>
                                            <span>Cancelar</span>
                                        </Link>
                                    </div>
                                </div>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}