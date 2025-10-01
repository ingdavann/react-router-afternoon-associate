import { createBrowserRouter, RouterProvider } from 'react-router';
import './App.css'
import Layout from './app/Layout';
import About from './app/About';
import Contact from './app/Contact';
import NotFound from './app/NotFound';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      }
    ]
  },
]);

function App() {
  return <RouterProvider router={router} />
}


export default App
