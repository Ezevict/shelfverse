import { useState, useEffect } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../lib/db";
import ProductForm from "../components/ProductForm";

export default function AdminPanel() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  function refresh() {
    setProducts(getProducts());
  }

  useEffect(() => {
    refresh();
  }, []);

  function handleAddOrUpdate(data) {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
      setEditingProduct(null);
    } else {
      addProduct(data);
    }
    refresh();
  }

  function handleDelete(id) {
    if (confirm("Delete this product? This can't be undone.")) {
      deleteProduct(id);
      refresh();
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-[380px_1fr] gap-8">
      <div>
        <ProductForm
          initialData={editingProduct}
          onSubmit={handleAddOrUpdate}
          onCancel={() => setEditingProduct(null)}
        />
      </div>

      <div>
        <h2 className="font-display text-xl font-bold mb-4">
          Local Products ({products.length})
        </h2>
        <div className="space-y-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-panel border border-white/10 rounded-xl p-4 flex items-center gap-4"
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-14 h-20 object-cover rounded-lg bg-void"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{p.title}</p>
                <p className="text-white/40 text-sm capitalize">
                  {p.category} • ${p.price} • {p.stock} in stock
                </p>
              </div>
              <button
                onClick={() => setEditingProduct(p)}
                className="text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="text-sm bg-red-500/10 text-red-400 hover:bg-red-500/20 px-3 py-1.5 rounded-lg"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}