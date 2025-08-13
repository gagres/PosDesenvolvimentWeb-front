import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import ProductListPage from './pages/ProductListPage';
import productsLoader from './loaders/productsLoader';
import ProductCreate from './pages/ProductCreate';
import Layout from './components/layout/Layout';
import storeProductAction from './actions/storeProductAction';
import productLoader from './loaders/productLoader';
import ProductEdit from './pages/ProductEdit';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    loader: productsLoader,
    id: "products",
    action: storeProductAction,
    children: [
      {
        index: true,
        Component: ProductListPage,
      },
      {
        path: 'products/create',
        Component: ProductCreate,
        loader: productsLoader,
      },
      {
        path: 'products/:id',
        Component: ProductEdit,
        loader: productLoader,
      }
    ]
  },
]);

function App() {
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
