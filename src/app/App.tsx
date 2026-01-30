import { RouterProvider } from "react-router";

import { router } from "../app/routes";
import { CartProvider } from "../app/context/CartContext";

import { Toaster } from "sonner";

export default function App() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </CartProvider>
  );
}