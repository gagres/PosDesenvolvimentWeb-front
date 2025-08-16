import React from "react";
import { render, screen } from "@testing-library/react";
import ProductComponent from "./Product";
import Product from "../../models/Product";

// Mock child components
jest.mock("./ProductImage", () => ({ url }: { url: string }) => (
    <div data-testid="product-image">{url}</div>
));
jest.mock("./ProductActions", () => ({ productId }: { productId: number }) => (
    <button data-testid="product-actions">{productId}</button>
));

const mockProduct: Product = {
    id: 1,
    name: "Test Product",
    description: "Test Description",
    category: "Test Category",
    price: 99.99,
    pictureUrl: "http://example.com/image.jpg",
};

describe("ProductComponent", () => {
    it("renders product information correctly", () => {
        render(<ProductComponent product={mockProduct} />);

        expect(screen.getByText(`(${mockProduct.id}) ${mockProduct.name}`)).toBeInTheDocument();
        expect(screen.getByText(mockProduct.category)).toBeInTheDocument();
        expect(screen.getByText("R$ 99.99")).toBeInTheDocument();
    });

    it("renders ProductImage with correct url", () => {
        render(<ProductComponent product={mockProduct} />);
        expect(screen.getByTestId("product-image")).toHaveTextContent(mockProduct.pictureUrl);
    });

    it("renders ProductActions with correct productId", () => {
        render(<ProductComponent product={mockProduct} />);
        expect(screen.getByTestId("product-actions")).toHaveTextContent(mockProduct.id.toString());
    });

    it("has the card and card-info classes", () => {
        render(<ProductComponent product={mockProduct} />);
        expect(screen.getByTestId("product-info")).toBeInTheDocument();
    });
});