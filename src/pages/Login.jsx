import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault(); // stops the browser's default full-page-reload form behavior
    const result = login(username, password);

    if (!result.success) {
      setError(result.error);
      return;
    }

    navigate("/"); // send them back to the home page after login
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-panel border border-white/10 rounded-2xl p-8 w-full max-w-sm"
      >
        <h1 className="font-display text-2xl font-bold mb-1">
          Sign in to <span className="text-accent">Shelf</span><span className="text-accent2">verse</span>
        </h1>
        <p className="text-white/40 text-sm mb-6">Staff & admin access</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-3 py-2 mb-4">
            {error}
          </div>
        )}

        <label className="block text-sm text-white/60 mb-1">Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 mb-4 outline-none focus:border-accent"
          placeholder="admin"
        />

        <label className="block text-sm text-white/60 mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-void border border-white/10 rounded-lg px-3 py-2 mb-6 outline-none focus:border-accent"
          placeholder="••••••••"
        />

        <button
          type="submit"
          className="w-full bg-accent text-void font-semibold py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}