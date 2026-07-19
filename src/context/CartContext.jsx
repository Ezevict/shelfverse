import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);
const CART_KEY = "shelfverse_cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load saved cart once, on first app load
  useEffect(() => {
    const saved = localStorage.getItem(CART_KEY);
    if (saved) setItems(JSON.parse(saved));
  }, []);

  // Any time items changes, persist it — keeps the cart alive across refreshes
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  function addToCart(product) {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        // already in cart — just bump the quantity
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      // new item — add it with quantity 1
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsOpen(true); // pop the drawer open so the user sees it was added
  }

  function removeFromCart(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function updateQuantity(id, quantity) {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  }

  function clearCart() {
    setItems([]);
  }

  function placeOrder() {
  const order = {
    id: crypto.randomUUID(),
    items,
    total: cartTotal,
    placedAt: Date.now(),
  };

  // save a simple order history in localStorage
  const pastOrders = JSON.parse(localStorage.getItem("shelfverse_orders") || "[]");
  localStorage.setItem("shelfverse_orders", JSON.stringify([...pastOrders, order]));

  clearCart();
  setIsOpen(false);

  return order;
}

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = items.reduce((sum, i) => sum + i.quantity * i.price, 0);

  const value = {
    items,
    isOpen,
    setIsOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    placeOrder,
    cartCount,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}