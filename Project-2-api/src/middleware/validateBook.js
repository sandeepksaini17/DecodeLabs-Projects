const ALLOWED_STATUSES = ["wishlist", "reading", "finished"];

/**
 * Validates the request body for creating or updating a book.
 * `partial = true` allows PUT/PATCH-style updates where not every
 * field is required to be present, but any field that IS present
 * must still be valid.
 */
function validateBook({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body || {};
    const errors = [];

    const hasTitle = Object.prototype.hasOwnProperty.call(body, "title");
    const hasAuthor = Object.prototype.hasOwnProperty.call(body, "author");
    const hasStatus = Object.prototype.hasOwnProperty.call(body, "status");
    const hasProgress = Object.prototype.hasOwnProperty.call(body, "progress");

    if (!partial || hasTitle) {
      if (typeof body.title !== "string" || body.title.trim().length === 0) {
        errors.push("title is required and must be a non-empty string.");
      }
    }

    if (!partial || hasAuthor) {
      if (typeof body.author !== "string" || body.author.trim().length === 0) {
        errors.push("author is required and must be a non-empty string.");
      }
    }

    if (hasStatus) {
      if (!ALLOWED_STATUSES.includes(body.status)) {
        errors.push(`status must be one of: ${ALLOWED_STATUSES.join(", ")}.`);
      }
    } else if (!partial) {
      body.status = "wishlist"; // sensible default on create
    }

    if (hasProgress) {
      const p = Number(body.progress);
      if (!Number.isInteger(p) || p < 0 || p > 100) {
        errors.push("progress must be an integer between 0 and 100.");
      } else {
        body.progress = p;
      }
    } else if (!partial) {
      body.progress = body.status === "finished" ? 100 : 0;
    }

    if (errors.length > 0) {
      return res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: "The request body failed validation.",
          details: errors
        }
      });
    }

    // Only pass through known, sanitized fields.
    req.validatedBook = {
      ...(hasTitle && { title: body.title.trim() }),
      ...(hasAuthor && { author: body.author.trim() }),
      ...((hasStatus || !partial) && { status: body.status }),
      ...((hasProgress || !partial) && { progress: body.progress })
    };

    next();
  };
}

module.exports = { validateBook, ALLOWED_STATUSES };
