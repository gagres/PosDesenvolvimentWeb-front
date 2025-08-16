import { render, screen } from "@testing-library/react";
import ProductList from "./ProductList";
import Product from "../../models/Product";

// Mock ProductComponent
jest.mock("./Product", () => ({ 
    __esModule: true,
    default: ({ product }: { product: Product }) => (
        <div data-testid="product-component">{product.name}</div>
    )
}));

describe("ProductList", () => {
    const products: Product[] = [
        { id: 1, name: "Product 1", price: 10, category: "Category 1", description: "Description 1", pictureUrl: "img1.jpg" },
        { id: 2, name: "Product 2", price: 20, category: "Category 2", description: "Description 2", pictureUrl: "img2.jpg" }
    ];

    it("renders a list of ProductComponent for each product", () => {
        render(<ProductList products={products} />);
        const productComponents = screen.getAllByTestId("product-component");
        expect(productComponents).toHaveLength(products.length);
        expect(screen.queryByText("No products found.")).not.toBeInTheDocument();
        expect(screen.getByText("Product 1")).toBeInTheDocument();
        expect(screen.getByText("Product 2")).toBeInTheDocument();
    });

    it("renders 'No products found.' when products array is empty", () => {
        render(<ProductList products={[]} />);
        expect(screen.getByText("No products found.")).toBeInTheDocument();
        expect(screen.queryByTestId("product-component")).not.toBeInTheDocument();
    });
});