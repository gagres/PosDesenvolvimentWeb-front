import { Link, Outlet } from "react-router";

export default function Layout() {
    return (
        <>
            {/* Navbar */}
            <nav className="navbar is-primary" role="navigation" aria-label="main navigation">
                <div className="navbar-brand">
                    <Link className="navbar-item" to="/">
                        <strong>Product Management</strong>
                    </Link>
                </div>

                <div className="navbar-menu">
                    <div className="navbar-start">
                        <Link className="navbar-item" to="/">
                            <span className="icon">
                                <i className="fas fa-list"></i>
                            </span>
                            <span>Produtos</span>
                        </Link>
                        <Link className="navbar-item" to="/products/create">
                            <span className="icon">
                                <i className="fas fa-plus"></i>
                            </span>
                            <span>Criar Produto</span>
                        </Link>
                        <Link className="navbar-item" to="/products/csv-upload">
                            <span className="icon">
                                <i className="fas fa-file-csv"></i>
                            </span>
                            <span>Upload CSV</span>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero is-primary is-medium">
                <div className="hero-body">
                    <div className="container has-text-centered">
                        <h1 className="title is-1">
                            Gerenciamento de Produtos
                        </h1>
                        <h2 className="subtitle is-3">
                            Sistema completo para gerenciar seu catálogo de produtos
                        </h2>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main>
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="footer mt-6">
                <div className="content has-text-centered">
                    <p>
                        <strong>Product Management</strong> - Sistema de gerenciamento de produtos.
                    </p>
                </div>
            </footer>
        </>
    );
}