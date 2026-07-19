import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, cartTotal, clearCart, placeOrder } = useCart();
  const navigate = useNavigate();

  function handleCheckout() {
    const order = placeOrder();
    navigate("/confirmation", { state: { order } });
  }

  if (!isOpen) return null;

  return (
    <>
      {/* backdrop — click outside the drawer to close it */}
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/60 z-40"
      />

      <div className="fixed top-0 right-0 h-full w-full max-w-sm bg-panel border-l border-white/10 z-50 flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h2 className="font-display text-lg font-bold">Your Cart</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/50 hover:text-white text-xl leading-none"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <p className="text-white/40 text-sm">Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-14 h-20 object-cover rounded-lg bg-void"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{item.title}</p>
                  <p className="text-accent text-sm font-bold">${item.price}</p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-sm"
                    >
                      −
                    </button>
                    <span className="text-sm w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-sm"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-white/40 hover:text-red-400 ml-auto"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/60">Total</span>
              <span className="font-display text-xl font-bold text-accent">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            <button
                onClick={handleCheckout}
                className="w-full bg-accent text-void font-semibold py-2.5 rounded-lg hover:opacity-90 mb-2"
                >
                Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full text-sm text-white/40 hover:text-red-400 py-1"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}