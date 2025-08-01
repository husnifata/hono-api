import { Hono } from "hono";
import booksRoute from "./routes/books";

const app = new Hono();

app.route("/books", booksRoute);
app.get("/", (c) => c.html("<h1>Husni</h1>"));

export default app;
