import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import ProductListPage from './pages/ProductListPage';
import productsLoader from './loaders/productsLoader';
import ProductCreate from './components/product/ProductCreate';
import Layout from './components/layout/Layout';
import createProductAction from './actions/createProduct';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    loader: productsLoader,
    id: "products",
    action: createProductAction,
    children: [
      {
        index: true,
        Component: ProductListPage,
      },
      {
        path: 'products/create',
        Component: ProductCreate,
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
