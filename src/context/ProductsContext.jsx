import { createContext, useContext, useState, useEffect } from "react";
import { getProducts } from "../lib/db";
import { fetchMovies } from "../api/tmdb";
import { fetchBooks } from "../api/googleBooks";
import { fetchManga } from "../api/jikan";
import { cachedFetch } from "../lib/apiCache";

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadAll() {
    setLoading(true);
    const local = getProducts();

    const results = await Promise.allSettled([
      cachedFetch("movies", fetchMovies),
      cachedFetch("books", fetchBooks),
      cachedFetch("manga", fetchManga),
    ]);

    const apiProducts = results
      .filter((r) => r.status === "fulfilled")
      .flatMap((r) => r.value);

    setProducts([...local, ...apiProducts]);
    setLoading(false);
  }

  useEffect(() => {
    loadAll();
  }, []);

  return (
    <ProductsContext.Provider value={{ products, loading, refresh: loadAll }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}