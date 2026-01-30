import { Link } from "react-router";
import { ShoppingCart, Eye } from "lucide-react";
import { toast } from "sonner";

//import { categories } from "../data/products";
import type { Product } from "../data/products";

import { useCart } from "../context/CartContext";
import { ImageWithFallback } from "./figma/ImageWithFallback";



interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    toast.success(`${product.name} ajouté au panier`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all"
    >
      <div className="relative overflow-hidden bg-gray-100 aspect-square">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.stock < 10 && (
          <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            Stock limité
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center gap-2">
          <button
            onClick={handleAddToCart}
            className="p-3 bg-white text-red-600 rounded-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all hover:bg-red-600 hover:text-white"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
          <button className="p-3 bg-white text-gray-700 rounded-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all hover:bg-gray-100">
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-1">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-red-600">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-gray-500">
            En stock: {product.stock}
          </span>
        </div>
      </div>
    </Link>
  );
}
