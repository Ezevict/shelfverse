const BASE_URL = "https://www.googleapis.com/books/v1/volumes";
const KEY = import.meta.env.VITE_GOOGLE_BOOKS_KEY;

export async function fetchBooks(query = "bestseller fiction") {
  const res = await fetch(`${BASE_URL}?q=${encodeURIComponent(query)}&maxResults=20&key=${KEY}`);
  if (!res.ok) throw new Error("Failed to fetch books");

  const data = await res.json();
  if (!data.items) return [];

  return data.items.map((b) => {
    const info = b.volumeInfo;
    return {
      id: `book-${b.id}`,
      title: info.title,
      category: "book",
      price: 14.99,
      image: info.imageLinks?.thumbnail || "https://placehold.co/300x450/14141f/7c5cff?text=No+Cover",
      description: info.description || "No description available.",
      stock: 50,
      source: "api",
      createdAt: Date.now(),
    };
  });
}