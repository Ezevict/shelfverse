import { useParams, Link } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const { addToCart } = useCart();

  if (loading) {
    return <p className="text-white/40 text-center py-20">Loading...</p>;
  }

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold mb-2">Product not found</h1>
        <Link to="/" className="text-accent hover:underline">
          ← Back to catalog
        </Link>
      </div>
    );
  }

  const categoryColor = {
    manga: "bg-accent2/20 text-accent2",
    book: "bg-emerald-500/20 text-emerald-400",
    movie: "bg-accent/20 text-accent",
  };

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/" className="text-white/50 hover:text-white text-sm">
        ← Back to catalog
      </Link>

      <div className="grid md:grid-cols-[300px_1fr] gap-8 mt-6">
        <img
          src={product.image}
          alt={product.title}
          className="w-full aspect-[2/3] object-cover rounded-2xl"
        />

        <div>
          <span className={`inline-block text-xs px-2 py-1 rounded-full font-medium mb-3 ${categoryColor[product.category]}`}>
            {product.category}
          </span>
          <h1 className="font-display text-3xl font-bold mb-2">{product.title}</h1>
          <p className="text-accent text-2xl font-bold mb-4">${product.price}</p>
          <p className="text-white/60 leading-relaxed mb-6">{product.description}</p>
          <p className="text-white/40 text-sm mb-6">{product.stock} in stock</p>

            <button
                onClick={() => addToCart(product)}
                className="bg-accent text-void font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
                >
                Add to Cart
            </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-xl font-bold mb-4">
            More {product.category}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="group">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full aspect-[2/3] object-cover rounded-xl group-hover:opacity-80 transition-opacity"
                />
                <p className="text-sm mt-2 truncate">{p.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}