import { seedProducts } from "../data/seedData";

const PRODUCTS_KEY = "shelfverse_products";
const USERS_KEY = "shelfverse_users";

// ---------- INIT ----------
// Runs once on app load. If localStorage is empty, fill it with starter data.
export function initDB() {
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(seedProducts));
  }
  if (!localStorage.getItem(USERS_KEY)) {
    const seedUsers = [
      { id: crypto.randomUUID(), username: "admin", password: "admin123", role: "admin", status: "active" },
      { id: crypto.randomUUID(), username: "manager1", password: "manager123", role: "manager", status: "active" },
      { id: crypto.randomUUID(), username: "staff1", password: "staff123", role: "staff", status: "active" },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(seedUsers));
  }
}

// ---------- PRODUCTS ----------
export function getProducts() {
  const raw = localStorage.getItem(PRODUCTS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveProducts(products) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

export function addProduct(product) {
  const products = getProducts();
  const newProduct = { ...product, id: crypto.randomUUID(), createdAt: Date.now() };
  saveProducts([...products, newProduct]);
  return newProduct;
}

export function updateProduct(id, updates) {
  const products = getProducts();
  const updated = products.map((p) => (p.id === id ? { ...p, ...updates } : p));
  saveProducts(updated);
}

export function deleteProduct(id) {
  const products = getProducts();
  saveProducts(products.filter((p) => p.id !== id));
}

// ---------- USERS ----------
export function getUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function addStaffUser(username, password) {
  const users = getUsers();
  const newUser = { id: crypto.randomUUID(), username, password, role: "staff", status: "active" };
  saveUsers([...users, newUser]);
  return newUser;
}

export function updateUserStatus(id, status) {
  // status will be "active" | "suspended" | "banned"
  const users = getUsers();
  saveUsers(users.map((u) => (u.id === id ? { ...u, status } : u)));
}

export function deleteUser(id) {
  const users = getUsers();
  saveUsers(users.filter((u) => u.id !== id));
}

export function getManagedUsers() {
  // Managers only ever see/manage staff accounts — never admins or other managers
  return getUsers().filter((u) => u.role === "staff");
}

export function adjustStock(id, newStock) {
  updateProduct(id, { stock: newStock });
}