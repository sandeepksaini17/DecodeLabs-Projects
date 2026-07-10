/** Catches anything unhandled (bad JSON, thrown errors, etc.) and
 *  responds with a consistent 500 shape instead of leaking a stack trace. */
function errorHandler(err, req, res, next) {
  console.error("[unhandled error]", err.message);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      error: { code: "MALFORMED_JSON", message: "Request body is not valid JSON." }
    });
  }

  res.status(500).json({
    error: { code: "INTERNAL_ERROR", message: "Something went wrong on our end." }
  });
}

/** Catches requests to routes that don't exist. */
function notFoundHandler(req, res) {
  res.status(404).json({
    error: { code: "NOT_FOUND", message: `Cannot ${req.method} ${req.originalUrl}.` }
  });
}

module.exports = { errorHandler, notFoundHandler };
