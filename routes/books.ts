import { Hono } from "hono";

const booksRoute = new Hono();

let books = [
  { id: 1, title: "ipV6 guide books", author: "husni fatah" },
  { id: 2, title: "Learning Hono", author: "The Lord of World" },
];

booksRoute.get("/", (c) => c.json(books));
booksRoute.get("/:id", (c) => {
  const id = Number(c.req.param("id"));
  const book = books.find((b) => b.id === id);
  return book ? c.json(book) : c.json({ message: "Book not found" }, 404);
});

booksRoute.post("/", async (c) => {
  const body = await c.req.json();
  const newBook = { id: books.length + 1, ...body };
  books.push(newBook);
  return c.json(newBook, 201);
});

booksRoute.put("/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const body = await c.req.json();
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return c.json({ message: "Book Not Found" }, 404);

  books[index] = { ...books[index], ...body };
  return c.json(books[index]);
});

booksRoute.delete("/:id", (c) => {
  const id = Number(c.req.param("id"));
  books = books.filter((b) => b.id !== id);
  return c.json({ message: "Deleted successfully" });
});

export default booksRoute;
