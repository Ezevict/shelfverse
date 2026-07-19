import { createContext, useContext, useState, useEffect } from "react";
import { getUsers } from "../lib/db";

const AuthContext = createContext(null);
const SESSION_KEY = "shelfverse_session";

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, check if someone was already logged in (persisted session)
  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  function login(username, password) {
    const users = getUsers();
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) return { success: false, error: "Invalid username or password." };
    if (user.status === "banned") return { success: false, error: "This account has been banned." };
    if (user.status === "suspended") return { success: false, error: "This account is suspended." };

    // Never store the password in the active session, even locally
    const { password: _pw, ...safeUser } = user;
    setCurrentUser(safeUser);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    return { success: true };
  }

  function logout() {
    setCurrentUser(null);
    sessionStorage.removeItem(SESSION_KEY);
  }

  const value = { currentUser, login, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook so other components don't need to import useContext + AuthContext separately
export function useAuth() {
  return useContext(AuthContext);
}