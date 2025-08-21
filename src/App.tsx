import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import ProductListPage from './pages/ProductListPage';
import productsLoader from './loaders/productsLoader';
import ProductCreate from './pages/ProductCreate';
import Layout from './components/layout/Layout';
import productsAction from './actions/productsAction';
import productLoader from './loaders/productLoader';
import ProductEdit from './pages/ProductEdit';
import ProductCsvUpload from './pages/ProductCsvUpload';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    loader: productsLoader,
    id: "products",
    action: productsAction,
    children: [
      {
        index: true,
        Component: ProductListPage,
      },
      {
        path: 'products/create',
        Component: ProductCreate,
      },
      {
        path: 'products/csv-upload',
        Component: ProductCsvUpload,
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
