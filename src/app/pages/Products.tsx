import { useState, useMemo } from "react";
import { useParams, useSearchParams } from "react-router";
import { ProductCard } from "@/app/components/ProductCard";
import { products, categories } from "@/app/data/products";
import { SlidersHorizontal } from "lucide-react";

export function Products() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const [sortBy, setSortBy] = useState("name");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [showFilters, setShowFilters] = useState(false);

  const currentCategory = categories.find((c) => c.id === category);

  // Filter products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sort
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "popular":
        // In a real app, this would be based on sales data
        filtered.sort((a, b) => b.stock - a.stock);
        break;
    }

    return filtered;
  }, [category, searchQuery, sortBy, priceRange]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {currentCategory
                  ? `${currentCategory.icon} ${currentCategory.name}`
                  : searchQuery
                  ? `Résultats pour "${searchQuery}"`
                  : "Tous les produits"}
              </h1>
              <p className="text-gray-600 mt-1">
                {filteredProducts.length} produit
                {filteredProducts.length > 1 ? "s" : ""} trouvé
                {filteredProducts.length > 1 ? "s" : ""}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filtres
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 bg-white"
              >
                <option value="name">Nom (A-Z)</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="popular">Popularité</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside
            className={`lg:w-64 flex-shrink-0 ${
              showFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Filtres</h2>

              {/* Categories */}
              {!category && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Catégories
                  </h3>
                  <div className="space-y-2">
                    {categories.map((cat) => {
                      const count = products.filter(
                        (p) => p.category === cat.id
                      ).length;
                      return (
                        <a
                          key={cat.id}
                          href={`/products/${cat.id}`}
                          className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-red-50 text-gray-700 hover:text-red-600 transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <span>{cat.icon}</span>
                            <span className="text-sm">{cat.name}</span>
                          </span>
                          <span className="text-xs text-gray-500">
                            ({count})
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Fourchette de prix
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">
                      Prix minimum
                    </label>
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([
                          parseInt(e.target.value) || 0,
                          priceRange[1],
                        ])
                      }
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">
                      Prix maximum
                    </label>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([
                          priceRange[0],
                          parseInt(e.target.value) || 500000,
                        ])
                      }
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                      placeholder="500000"
                    />
                  </div>
                  <div className="text-sm text-gray-600">
                    {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                  </div>
                </div>
              </div>

              {/* Quick Price Filters */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">
                  Prix rapide
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setPriceRange([0, 50000])}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                  >
                    Moins de 50 000 FCFA
                  </button>
                  <button
                    onClick={() => setPriceRange([50000, 150000])}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                  >
                    50 000 - 150 000 FCFA
                  </button>
                  <button
                    onClick={() => setPriceRange([150000, 300000])}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                  >
                    150 000 - 300 000 FCFA
                  </button>
                  <button
                    onClick={() => setPriceRange([300000, 500000])}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                  >
                    Plus de 300 000 FCFA
                  </button>
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => {
                  setSortBy("name");
                  setPriceRange([0, 500000]);
                }}
                className="w-full mt-6 px-4 py-2 text-sm text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                Réinitialiser les filtres
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                <p className="text-gray-600 text-lg">
                  Aucun produit trouvé avec ces critères.
                </p>
                <button
                  onClick={() => {
                    setSortBy("name");
                    setPriceRange([0, 500000]);
                  }}
                  className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
