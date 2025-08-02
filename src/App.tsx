import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import ProductListPage from './pages/ProductListPage';
import productsLoader from './loaders/productsLoader';
import ProductCreate from './components/product/ProductCreate';
import Layout from './components/layout/Layout';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        loader: productsLoader,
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
