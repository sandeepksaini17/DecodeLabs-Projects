# Chapters API

A backend REST API for tracking books — Project 2: Backend API Development.

Built with **Node.js + Express**. No database yet on purpose: the goal of this
project is the API layer itself — routing, validation, and status codes — not
persistence. Swap `src/data/store.js` for a real database later without
touching any route or controller.

## Run it

```bash
npm install
npm start
```

Server starts at `http://localhost:3000`. Use `npm run dev` for auto-restart
on file changes (Node 18+ `--watch`).

## Project structure

```
src/
  server.js               # app entry point, middleware wiring
  routes/books.routes.js  # RESTful route → controller mapping
  controllers/            # request/response handling per endpoint
  middleware/
    validateBook.js       # input validation ("never trust the client")
    errorHandler.js       # centralized error + 404 handling
  data/store.js            # in-memory data layer
```

## Endpoints

Resources are nouns, methods are verbs — `GET /api/books`, never `GET /api/getBooks`.

| Method | Endpoint          | Description                          | Success | Errors      |
|--------|-------------------|---------------------------------------|---------|-------------|
| GET    | `/api/health`     | Liveness check                        | 200     | —           |
| GET    | `/api/books`      | List all books (supports `?status=`)  | 200     | —           |
| GET    | `/api/books/:id`  | Get one book                          | 200     | 404         |
| POST   | `/api/books`      | Create a book                         | 201     | 400         |
| PUT    | `/api/books/:id`  | Update a book (partial allowed)       | 200     | 400, 404    |
| DELETE | `/api/books/:id`  | Delete a book                         | 204     | 404         |

`status` is one of `wishlist`, `reading`, `finished`.
`progress` is an integer `0–100`.

## Endpoints

Resources are nouns, methods are verbs — `GET /api/books`, never `GET /api/getBooks`.

| Method | Endpoint          | Description                          | Success | Errors      |
|--------|-------------------|---------------------------------------|---------|-------------|
| GET    | `/api/health`     | Liveness check                        | 200     | —           |
| GET    | `/api/books`      | List all books (supports `?status=`)  | 200     | —           |
| GET    | `/api/books/:id`  | Get one book                          | 200     | 404         |
| POST   | `/api/books`      | Create a book                         | 201     | 400         |
| PUT    | `/api/books/:id`  | Update a book (partial allowed)       | 200     | 400, 404    |
| DELETE | `/api/books/:id`  | Delete a book                         | 204     | 404         |

`status` is one of `wishlist`, `reading`, `finished`.
`progress` is an integer `0–100`.

## Example requests

```bash
# List all books
curl http://localhost:3000/api/books

# Filter by status
curl "http://localhost:3000/api/books?status=reading"

# Create a book
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","status":"reading","progress":10}'

# Update a book (partial)
curl -X PUT http://localhost:3000/api/books/1 \
  -H "Content-Type: application/json" \
  -d '{"progress":80}'

# Delete a book
curl -X DELETE http://localhost:3000/api/books/2
```

## Error response shape

Every error follows the same envelope, so a client never has to guess:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request body failed validation.",
    "details": ["title is required and must be a non-empty string."]
  }
}
```

## Status codes used

- `200 OK` — successful GET/PUT
- `201 Created` — successful POST
- `204 No Content` — successful DELETE (no body returned)
- `400 Bad Request` — validation failure or malformed JSON
- `404 Not Found` — unknown resource id or unknown route
- `500 Internal Server Error` — unexpected server-side failure

## Example requests

```bash
# List all books
curl http://localhost:3000/api/books

# Filter by status
curl "http://localhost:3000/api/books?status=reading"

# Create a book
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","status":"reading","progress":10}'

# Update a book (partial)
curl -X PUT http://localhost:3000/api/books/1 \
  -H "Content-Type: application/json" \
  -d '{"progress":80}'

# Delete a book
curl -X DELETE http://localhost:3000/api/books/2
```

## Error response shape

Every error follows the same envelope, so a client never has to guess:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request body failed validation.",
    "details": ["title is required and must be a non-empty string."]
  }
}
```

## Status codes used

- `200 OK` — successful GET/PUT
- `201 Created` — successful POST
- `204 No Content` — successful DELETE (no body returned)
- `400 Bad Request` — validation failure or malformed JSON
- `404 Not Found` — unknown resource id or unknown route
- `500 Internal Server Error` — unexpected server-side failure
