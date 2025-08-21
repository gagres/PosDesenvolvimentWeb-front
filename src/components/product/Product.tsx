import ProductActions from "./ProductActions";
import ProductImage from "./ProductImage";
import Tooltip from "../common/Tooltip";

import Product from "../../models/Product";

export default function ProductComponent({ product }: { product: Product }) {
    // Utility function to truncate text
    const truncateText = (text: string, maxLength: number): string => {
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    };

    const fullProductName = `(${product.id}) ${product.name}`;
    const truncatedName = truncateText(product.name, 25);
    const needsNameTruncation = product.name.length > 25;

    const truncatedDescription = truncateText(product.description, 100);
    const needsDescriptionTruncation = product.description.length > 100;

    return (
        <div className="card">
            <div className="card-image">
                <ProductImage url={product.pictureUrl}/>
            </div>
            
            <div className="card-content">
                <div className="media">
                    <div className="media-content">
                        {needsNameTruncation ? (
                            <Tooltip content={fullProductName}>
                                <p className="title is-5 has-text-grey-dark product-title">
                                    ({product.id}) {truncatedName}
                                </p>
                            </Tooltip>
                        ) : (
                            <p className="title is-5 has-text-grey-dark product-title">
                                ({product.id}) {product.name}
                            </p>
                        )}
                        
                        <p className="subtitle is-6 has-text-primary">
                            <span className="tag is-primary is-light">
                                {product.category}
                            </span>
                        </p>
                    </div>
                </div>

                <div className="content">
                    {needsDescriptionTruncation ? (
                        <Tooltip content={product.description}>
                            <p className="has-text-grey product-description">
                                {truncatedDescription}
                            </p>
                        </Tooltip>
                    ) : (
                        <p className="has-text-grey product-description">
                            {product.description}
                        </p>
                    )}
                    
                    <div className="has-text-right">
                        <span className="tag is-success is-large">
                            <span className="icon">
                                <i className="fas fa-dollar-sign"></i>
                            </span>
                            <span>R$ {product.price.toFixed(2)}</span>
                        </span>
                    </div>
                </div>
            </div>

            <footer className="card-footer">
                <ProductActions productId={product.id} />
            </footer>
        </div>
    );
}