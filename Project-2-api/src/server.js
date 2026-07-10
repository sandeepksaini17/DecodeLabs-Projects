const express = require("express");
const booksRouter = require("./routes/books.routes");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON bodies. `strict: true` (default) rejects non-object/array
// top-level JSON, which is a cheap first line of validation.
app.use(express.json());

// Minimal request logger — useful while developing, easy to swap for
// morgan/pino later without touching route logic.
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
});

// Health check — the standard "is this thing alive" endpoint.
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

// The books resource.
app.use("/api/books", booksRouter);

// 404 for anything unmatched, then the centralized error handler.
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Chapters API listening on http://localhost:${PORT}`);
});
