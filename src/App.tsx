import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import ProductListPage from './pages/ProductListPage';
import productsLoader from './loaders/productsLoader';

const router = createBrowserRouter([
  {
    path: '/',
    Component: ProductListPage,
    loader: productsLoader,
    children: [
      {
        index: true,
        path: 'products',
        Component: ProductListPage,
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
