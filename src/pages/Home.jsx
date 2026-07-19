import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const { products, loading } = useProducts();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["all", "manga", "book", "movie"];

  const filtered = products
    .filter((p) => activeCategory === "all" || p.category === activeCategory)
    .filter((p) =>
      p.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl font-bold mb-2">
        Welcome to <span className="text-accent">Shelf</span><span className="text-accent2">verse</span>
      </h1>
      <p className="text-white/50 mb-8">Movies. Manga. Books. All in one universe.</p>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm capitalize transition-colors ${
                activeCategory === cat
                  ? "bg-accent text-void font-semibold"
                  : "bg-panel text-white/60 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative sm:ml-auto sm:w-64">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search titles..."
            className="w-full bg-panel border border-white/10 rounded-full pl-9 pr-8 py-2 text-sm outline-none focus:border-accent"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
            🔍
          </span>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <p className="text-white/40">Loading the universe...</p>
      ) : filtered.length === 0 ? (
        <p className="text-white/40">
          {searchTerm
            ? `No results for "${searchTerm}".`
            : "No products in this category yet."}
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {filtered.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`}>
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}