import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayouts from "../layouts/AuthLayout";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import MainLayouts from "../layouts/MainLayout";
import ProductsPage from "../pages/ProductsPage";
import ProductDetails from "../pages/ProductDetails";
import ProtectedRoute from "./ProtectedRoute";
import Homepage from "../pages/Homepage";
import AboutPage from "../pages/AboutPage";
import CartScreen from "../pages/CartScreen";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayouts />,
      children: [
        { index: true, element: <LoginPage /> },
        { path: "register", element: <RegisterPage /> },
      ],
    },
    {
      path: "/main",
      element: <ProtectedRoute />,
      children: [
        {
          path: "",
          element: <MainLayouts />,
          children: [
            { index: true, element: <Homepage /> },
            { path: "products", element: <ProductsPage /> },
            { path: "products/:id", element: <ProductDetails /> },
            { path: "about", element: <AboutPage /> },
            { path: "cart", element: <CartScreen /> },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
