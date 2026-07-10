const STATUSES = ["wishlist", "reading", "finished"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fail(res, details) {
  return res.status(400).json({
    error: { code: "VALIDATION_ERROR", message: "The request body failed validation.", details }
  });
}

function validateReader({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body || {};
    const errors = [];
    const hasName = "name" in body;
    const hasEmail = "email" in body;

    if (!partial || hasName) {
      if (typeof body.name !== "string" || body.name.trim().length === 0) {
        errors.push("name is required and must be a non-empty string.");
      }
    }
    if (!partial || hasEmail) {
      if (typeof body.email !== "string" || !EMAIL_RE.test(body.email)) {
        errors.push("email is required and must be a valid email address.");
      }
    }

    if (errors.length) return fail(res, errors);

    req.validatedReader = {
      ...(hasName && { name: body.name.trim() }),
      ...(hasEmail && { email: body.email.trim().toLowerCase() })
    };
    next();
  };
}

function validateBook({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body || {};
    const errors = [];
    const hasTitle = "title" in body;
    const hasAuthor = "author" in body;
    const hasStatus = "status" in body;
    const hasProgress = "progress" in body;
    const hasReaderId = "reader_id" in body;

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
    if (hasStatus && !STATUSES.includes(body.status)) {
      errors.push(`status must be one of: ${STATUSES.join(", ")}.`);
    }
    if (hasProgress) {
      const p = Number(body.progress);
      if (!Number.isInteger(p) || p < 0 || p > 100) {
        errors.push("progress must be an integer between 0 and 100.");
      }
    }
    if (hasReaderId && body.reader_id !== null && !Number.isInteger(Number(body.reader_id))) {
      errors.push("reader_id must be an integer or null.");
    }

    if (errors.length) return fail(res, errors);

    req.validatedBook = {
      ...(hasTitle && { title: body.title.trim() }),
      ...(hasAuthor && { author: body.author.trim() }),
      status: hasStatus ? body.status : partial ? undefined : "wishlist",
      progress: hasProgress ? Number(body.progress) : partial ? undefined : 0,
      ...(hasReaderId && { reader_id: body.reader_id === null ? null : Number(body.reader_id) })
    };
    next();
  };
}

module.exports = { validateReader, validateBook };
