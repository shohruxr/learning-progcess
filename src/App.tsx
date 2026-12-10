// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import "./App.css";
import {lazy, Suspense} from "react";
import {
  Link,
  Outlet,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
const Home = lazy(() => import("./navigation/Home"));
const About = lazy(() => import("./navigation/About"));
const Contact = lazy(() => import("./navigation/Contact"));
const Offers = lazy(() => import("./navigation/Offers"));
const Bestsellers = lazy(() => import("./navigation/Bestsellers"));
const Products = lazy(() => import("./navigation/Products"));
const NotFound = lazy(() => import("./navigation/NotFound"));
const UsersList = lazy(() => import("./navigation/User"));
const Bug = lazy(() => import("./navigation/Bug"));
const UserPage = lazy(() => import("./navigation/UserPage"));

import Loader from "./navigation/Loader";
import ErrorBoundary from "./errorHandle/ErrorBoundary";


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
        <Link to="/bug">Bug</Link>
      </nav>
      <ErrorBoundary>
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
      </ErrorBoundary>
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
      <ErrorBoundary>
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
      </ErrorBoundary>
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
      { path: "/user/:id", element: <UserPage /> },
      { path: "/users", element: <UsersList /> },
      { path: "/bug", element: <Bug /> },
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
