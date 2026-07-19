import { useLocation, Link, Navigate } from "react-router-dom";

export default function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  // If someone lands here directly (no order in state), send them home
  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="text-5xl mb-4">✅</div>
      <h1 className="font-display text-3xl font-bold mb-2">Order placed!</h1>
      <p className="text-white/50 mb-8">
        Thanks for your order. Here's a quick summary — this is a demo checkout, so no real payment was processed.
      </p>

      <div className="bg-panel border border-white/10 rounded-2xl p-6 text-left mb-8">
        <p className="text-white/40 text-xs mb-4">Order #{order.id.slice(0, 8)}</p>
        <div className="space-y-2 mb-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-white/70">
                {item.title} × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between font-bold pt-3 border-t border-white/10">
          <span>Total</span>
          <span className="text-accent">${order.total.toFixed(2)}</span>
        </div>
      </div>

      <Link
        to="/"
        className="inline-block bg-accent text-void font-semibold px-6 py-2.5 rounded-lg hover:opacity-90"
      >
        Continue Shopping
      </Link>
    </div>
  );
}