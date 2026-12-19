import { createBrowserRouter } from "react-router";

import MainLayout from "./Layouts/MainLayout.jsx";
import AuthLayout from "./Layouts/AuthLayout.jsx";

import Home from "./pages/Home/Home.jsx";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import SendCode from "./assets/SendCode/SendCode.jsx";
import ProductDetails from "./pages/productdetails/ProductDetails.jsx";
import ResetPassword from "./pages/ResetPassword/ResetPassword.jsx";

import Cart from "./pages/cart/Cart.jsx";
import Checkout from "./pages/checkout/Checkout.jsx";

import ProtectedRoute from "./components/ProtectedRouter.jsx";

import ProfileLayout from "./pages/profile/ProfileLayout.jsx";
import ProfileInfo from "./components/profile/ProfileInfo.jsx";
import ProfileOrders from "./components/profile/ProfileOrders.jsx";
import UpdateProfile from "./components/profile/UpdateProfile.jsx";
import ChangePassword from "./components/profile/ChangePassword.jsx";

import ProductsPage from "./pages/Products/ProductsPage.jsx";
import Categories from "./pages/categories/Categories.jsx";
import About from "./pages/about/About.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "product/:id",
        element: <ProductDetails />,
      },
      {
        path: "products",
        element: <ProductsPage />,
      },
      {
        path:"about",
        element:<About/>
      },
      {
        path: "categories",
        element: <Categories />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "cart",
            element: <Cart />,
          },
          {
            path: "checkout",
            element: <Checkout />,
          },
          {
            path: "profile",
            element: <ProfileLayout />,
            children: [
              {
                index: true,
                element: <ProfileInfo />,
              },
              {
                path: "order",
                element: <ProfileOrders />,
              },
              {
                path: "update-profile",
                element: <UpdateProfile />,
              },
              {
                path: "change-password",
                element: <ChangePassword />,
              },
            ],
          },
        ],
      },
    ],
  },

  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/resetpassword",
        element: <ResetPassword />,
      },
      {
        path: "/sendcode",
        element: <SendCode />,
      },
    ],
  },
]);

export default router;