const BASE_URL = "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export async function fetchMovies(query = "popular") {
  const url =
    query === "popular"
      ? `${BASE_URL}/movie/popular?language=en-US&page=1`
      : `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      accept: "application/json",
    },
  });

  if (!res.ok) throw new Error("Failed to fetch movies");

  const data = await res.json();

  // Normalize TMDB's shape into OUR product shape
  return data.results.map((m) => ({
    id: `tmdb-${m.id}`,
    title: m.title,
    category: "movie",
    price: 9.99,
    image: m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : "https://placehold.co/300x450/14141f/ff6b35?text=No+Image",
    description: m.overview || "No description available.",
    stock: 50,
    source: "api",
    createdAt: Date.now(),
  }));
}