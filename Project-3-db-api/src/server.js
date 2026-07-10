const express = require("express");
require("./db/connection"); // opens the DB and applies the schema on boot

const readersRouter = require("./routes/readers.routes");
const booksRouter = require("./routes/books.routes");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime(), db: "sqlite" });
});

app.use("/api/readers", readersRouter);
app.use("/api/books", booksRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Chapters DB API listening on http://localhost:${PORT}`);
});
