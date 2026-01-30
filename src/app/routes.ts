import { createHashRouter } from "react-router";
import { Products } from "../app/pages/Products";
import { ProductDetail } from "../app/pages/ProductDetail";
import { Cart } from "../app/pages/Cart";
import { Checkout } from "../app/pages/Checkout";
import { Payment } from "../app/pages/Payment";
import { Layout } from "../app/components/Layout";
import { NotFound } from "../app/pages/NotFound";

export const router = createHashRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Products },
      { path: "products/:category?", Component: Products },
      { path: "product/:id", Component: ProductDetail },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "payment", Component: Payment },
      { path: "*", Component: NotFound },
    ],
  },
]);