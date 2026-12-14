import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./Layouts/RootLayout";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import NotFound from "./pages/NotFound";
import Products, { productsLoader } from "./pages/Products/Products";
import ProductDetails, { productLoader } from "./pages/ProductDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      {
        path: "products",
        element: <Products />,
        loader: productsLoader,
        errorElement: <NotFound />,
      },
      {
        path: "products/:id",
        element: <ProductDetails />,
        loader: productLoader,
        errorElement: <NotFound />,
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);