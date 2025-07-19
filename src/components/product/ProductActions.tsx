// pass product
export default function ProductActions() {
    const handleEdit = () => alert("Edit action triggered");
    const handleDelete = () => alert("Delete action triggered");

    return (
        <div className="actions">
            <button id="edit" className="btn btn-primary" onClick={handleEdit}>Editar</button>
            <button id="delete" className="btn btn-danger" onClick={handleDelete}>Excluir</button>
        </div>
    )
}