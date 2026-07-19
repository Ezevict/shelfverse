import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const categoryColor = {
    manga: "bg-accent2/20 text-accent2",
    book: "bg-emerald-500/20 text-emerald-400",
    movie: "bg-accent/20 text-accent",
  };

  return (
    <div className="group bg-panel rounded-xl overflow-hidden border border-white/5 hover:border-accent/40 transition-all duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className={`absolute top-2 left-2 text-xs px-2 py-1 rounded-full font-medium ${categoryColor[product.category]}`}>
          {product.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-display font-semibold text-sm truncate">{product.title}</h3>
        <p className="text-white/50 text-xs mt-1 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-accent font-bold">${product.price}</span>
          <button
            onClick={(e) => {
              e.preventDefault(); // stop the surrounding <Link> from navigating
              addToCart(product);
            }}
            className="text-xs bg-white/10 hover:bg-accent hover:text-void px-3 py-1.5 rounded-lg transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}