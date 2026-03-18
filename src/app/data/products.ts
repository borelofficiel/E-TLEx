import type { Product, Category } from "./types";

// Import seulement les catégories que tu as créées
import { automobileProducts } from "./produit/automobile";
// import { cuisineProducts } from "./produit/cuisine";
import { autresProducts } from "./produit/autres";
import { constructionProducts } from "./produit/construction";

// Categories pour l'affichage (sans détails)
export const categories: Category[] = [
  { id: "automobile", name: "Automobile", icon: "" },
  { id: "construction", name: "Construction", icon: "" },
  { id: "cuisine", name: "Cuisine", icon: "" },
  { id: "autres", name: "Autres", icon: "" },
  
];

// Fusionne tous les produits pour les pages qui en ont besoin
export const products: Product[] = [
  ...automobileProducts,
  ...constructionProducts,
  // ...cuisineProducts,
   ...autresProducts,
];