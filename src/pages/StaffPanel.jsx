import { useState, useEffect } from "react";
import { getProducts, adjustStock } from "../lib/db";
import { useAuth } from "../context/AuthContext";

export default function StaffPanel() {
  const [products, setProducts] = useState([]);
  const { currentUser } = useAuth();

  function refresh() {
    setProducts(getProducts());
  }

  useEffect(() => {
    refresh();
  }, []);

  function handleStockChange(id, delta) {
    const product = products.find((p) => p.id === id);
    const newStock = Math.max(0, product.stock + delta); // never allow negative stock
    adjustStock(id, newStock);
    refresh();
  }

  const lowStock = products.filter((p) => p.stock <= 5);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="font-display text-2xl font-bold mb-1">Staff Dashboard</h1>
      <p className="text-white/50 mb-8">
        Signed in as <span className="text-accent">{currentUser.username}</span> — manage stock levels for local inventory.
      </p>

      {lowStock.length > 0 && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 rounded-xl px-4 py-3 mb-6 text-sm">
          ⚠ {lowStock.length} item{lowStock.length > 1 ? "s" : ""} running low on stock (5 or fewer left)
        </div>
      )}

      <div className="space-y-3">
        {products.map((p) => (
          <div
            key={p.id}
            className={`bg-panel border rounded-xl p-4 flex items-center gap-4 ${
              p.stock <= 5 ? "border-yellow-500/30" : "border-white/10"
            }`}
          >
            <img
              src={p.image}
              alt={p.title}
              className="w-14 h-20 object-cover rounded-lg bg-void"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{p.title}</p>
              <p className="text-white/40 text-sm capitalize">{p.category}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handleStockChange(p.id, -1)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                −
              </button>
              <span className="w-10 text-center font-semibold">{p.stock}</span>
              <button
                onClick={() => handleStockChange(p.id, 1)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}