import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { cartCount, setIsOpen } = useCart();

  return (
    <nav className="border-b border-white/10 bg-panel/50 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-display font-bold text-lg">
          <span className="text-accent">Shelf</span>
          <span className="text-accent2">verse</span>
        </Link>

        <div className="flex items-center gap-4">
          <button onClick={() => setIsOpen(true)} className="relative">
            <span className="text-lg">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-void text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {currentUser ? (
            <>
              {(currentUser.role === "staff" ||
                currentUser.role === "manager" ||
                currentUser.role === "admin") && (
                <Link to="/staff" className="text-sm text-white/60 hover:text-white">
                  Staff
                </Link>
              )}
              {(currentUser.role === "manager" || currentUser.role === "admin") && (
                <Link to="/manager" className="text-sm text-white/60 hover:text-white">
                  Manager
                </Link>
              )}
              {currentUser.role === "admin" && (
                <Link to="/admin" className="text-sm text-white/60 hover:text-white">
                  Admin
                </Link>
              )}

              <div className="flex items-center gap-2 pl-4 border-l border-white/10">
                <span className="text-xs bg-white/10 px-2 py-1 rounded-full capitalize">
                  {currentUser.role}
                </span>
                <span className="text-sm text-white/80">{currentUser.username}</span>
                <button
                  onClick={logout}
                  className="text-sm text-white/50 hover:text-red-400 ml-2"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="text-sm bg-accent text-void font-semibold px-4 py-1.5 rounded-full hover:opacity-90"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}