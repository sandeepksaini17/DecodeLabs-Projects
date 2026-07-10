/** Maps a thrown error to a clean HTTP response instead of leaking
 *  raw SQLite errors or stack traces to the client. */
function errorHandler(err, req, res, next) {
  console.error("[unhandled error]", err.message);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      error: { code: "MALFORMED_JSON", message: "Request body is not valid JSON." }
    });
  }

  // node:sqlite surfaces constraint violations with these codes.
  if (err.code === "ERR_SQLITE_ERROR" || /SQLITE_CONSTRAINT/.test(err.message || "")) {
    if (/UNIQUE/.test(err.message)) {
      return res.status(409).json({
        error: { code: "CONFLICT", message: "A record with that unique value already exists." }
      });
    }
    if (/FOREIGN KEY/.test(err.message)) {
      return res.status(400).json({
        error: { code: "INVALID_REFERENCE", message: "Referenced record does not exist." }
      });
    }
    if (/CHECK/.test(err.message)) {
      return res.status(400).json({
        error: { code: "VALIDATION_ERROR", message: "Value violates a database constraint." }
      });
    }
  }

  res.status(500).json({
    error: { code: "INTERNAL_ERROR", message: "Something went wrong on our end." }
  });
}

function notFoundHandler(req, res) {
  res.status(404).json({
    error: { code: "NOT_FOUND", message: `Cannot ${req.method} ${req.originalUrl}.` }
  });
}

module.exports = { errorHandler, notFoundHandler };
