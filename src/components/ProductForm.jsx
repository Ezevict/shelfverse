import { useState, useEffect } from "react";

const emptyProduct = {
  title: "",
  category: "book",
  price: "",
  image: "",
  description: "",
  stock: "",
};

export default function ProductForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(emptyProduct);

  // If we're editing an existing product, pre-fill the form with its data
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData(emptyProduct);
    }
  }, [initialData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock, 10),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-panel border border-white/10 rounded-2xl p-6 space-y-4">
      <h2 className="font-display text-xl font-bold">
        {initialData ? "Edit Product" : "Add New Product"}
      </h2>

      <div>
        <label className="block text-sm text-white/60 mb-1">Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-white/60 mb-1">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
          >
            <option value="book">Book</option>
            <option value="manga">Manga</option>
            <option value="movie">Movie</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-white/60 mb-1">Price ($)</label>
          <input
            name="price"
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm text-white/60 mb-1">Image URL</label>
        <input
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://..."
          className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="block text-sm text-white/60 mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="block text-sm text-white/60 mb-1">Stock</label>
        <input
          name="stock"
          type="number"
          min="0"
          value={formData.stock}
          onChange={handleChange}
          required
          className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="bg-accent text-void font-semibold px-5 py-2 rounded-lg hover:opacity-90"
        >
          {initialData ? "Save Changes" : "Add Product"}
        </button>
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-white/10 px-5 py-2 rounded-lg hover:bg-white/20"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}