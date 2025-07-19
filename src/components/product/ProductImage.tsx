export default function ProductImage({ url }: { url: string }) {
    return (
        <div className="card-img">
            <img className="card-img" src={url} alt="Product"></img>
        </div>
    );
}