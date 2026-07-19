import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { currentUser, loading } = useAuth();

  if (loading) return null; // wait until we know if a session exists

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(currentUser.role)) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold mb-2">Access Denied</h1>
        <p className="text-white/50">
          You don't have permission to view this page.
        </p>
      </div>
    );
  }

  return children;
}