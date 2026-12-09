// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import "./App.css";
import {
  Link,
  Outlet,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from "./navigation/Home";
import About from "./navigation/About";
import Contact from "./navigation/Contact";
import Offers from "./navigation/Offers";
import Bestsellers from "./navigation/Bestsellers";
import Products from "./navigation/Products";
import NotFound from "./navigation/NotFound";
import UsersList from "./navigation/User";
import Loader from "./navigation/Loader";

function MainLayout() {
  return (
    <>
      <nav className="flex items-center justify-center gap-4 text-center">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/products">Products</Link>
        <Link to="/users">Users</Link>
        <Link to="/loader">Loader</Link>
      </nav>
      <Outlet />
    </>
  );
}

function SideLayout() {
  return (
    <>
      <nav className="flex items-center justify-center gap-4 text-center">
        <Link to="/products">Products</Link>
        <Link to="/products/offers">Offers</Link>
        <Link to="/products/bestsellers">Bestsellers</Link>
      </nav>
      <Outlet />
    </>
  );
}
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/loader", element: <Loader /> },
      { path: "/users", element: <UsersList /> },
      {
        path: "/products",
        element: <SideLayout />,
        children: [
          { path: "/products", element: <Products /> },
          { path: "/products/offers", element: <Offers /> },
          { path: "/products/bestsellers", element: <Bestsellers /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <RouterProvider router={router} />
      </section>
    </>
  );
}

export default App;
