import { createBrowserRouter, RouterProvider } from 'react-router';
import './App.css'
import Layout from './app/Layout';
import About from './app/About';
import Contact from './app/Contact';
import NotFound from './app/NotFound';
import Home from './app/Home';
import Product from './app/Product';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/products",
        element: <Product />,
      }
    ]
  },
]);

function App() {
  return <RouterProvider router={router} />
}


export default App
