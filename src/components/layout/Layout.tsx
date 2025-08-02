import { Link, Outlet } from "react-router";

export default function Layout() {
    return (
        <section className="layout">
            <header>
                <h1>Product Management</h1>
            </header>
            <nav>
                <ul>
                    <li><Link to="/">Produtos</Link></li>
                    <li><Link to="/products/create">Criar Produto</Link></li>
                </ul>
            </nav>
            <main>
                <Outlet />
            </main>
        </section>
    );
}