import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import ProductListPage from './pages/ProductListPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <ProductListPage />,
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
