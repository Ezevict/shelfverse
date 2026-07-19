const BASE_URL = "https://api.jikan.moe/v4";

export async function fetchManga(query = "") {
  const url = query
    ? `${BASE_URL}/manga?q=${encodeURIComponent(query)}&limit=20`
    : `${BASE_URL}/top/manga?limit=20`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch manga");

  const data = await res.json();

  return data.data.map((m) => ({
    id: `manga-${m.mal_id}`,
    title: m.title,
    category: "manga",
    price: 11.99,
    image: m.images?.jpg?.image_url || "https://placehold.co/300x450/14141f/7c5cff?text=No+Cover",
    description: m.synopsis?.slice(0, 150) + "..." || "No description available.",
    stock: 50,
    source: "api",
    createdAt: Date.now(),
  }));
}