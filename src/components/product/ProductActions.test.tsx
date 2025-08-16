import { render, screen, within } from "@testing-library/react";
import ProductActions from "./ProductActions";

// Mock react-router Form and Link
jest.mock("react-router", () => ({
    Link: ({ to, children }: any) => <a href={to}>{children}</a>,
    Form: ({ children, ...props }: any) => <form {...props}>{children}</form>,
}));

describe("ProductActions", () => {
    const productId = 42;

    it("renders Editar button with correct link", () => {
        render(<ProductActions productId={productId} />);
        const editButton = screen.getByRole("button", { name: /editar/i });
        expect(editButton).toBeInTheDocument();
        const link = screen.getByRole("link", { name: /editar/i });
        expect(link).toHaveAttribute("href", `products/${productId}`);
    });

    it("renders Excluir button inside a form with correct hidden inputs", () => {
        render(<ProductActions productId={productId} />);
        const deleteButton = screen.getByRole("button", { name: /excluir/i });
        expect(deleteButton).toBeInTheDocument();
        const form = deleteButton.closest("form");
        expect(form).not.toBeNull();
        if (form) {
            expect(form).toHaveAttribute("method", "post");
            expect(form).toHaveAttribute("action", "/");
            const utils = within(form);
            const actionTypeInput = utils.getByDisplayValue("delete");
            expect(actionTypeInput).toHaveAttribute("name", "actionType");
            const idInput = utils.getByDisplayValue(productId.toString());
            expect(idInput).toHaveAttribute("name", "id");
        }
    });
});