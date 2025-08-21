export default function ProductImage({ url }: { url: string }) {
    return (
        <figure className="image is-square">
            <img 
                src={url} 
                alt="Product"
                style={{ objectFit: 'cover', height: '100%', width: '100%' }}
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/300x300/e0e0e0/666666?text=No+Image';
                }}
            />
        </figure>
    );
}