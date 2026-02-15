const isValidUrl = (value) => {
  if (typeof value !== "string") {
    return false;
  }
  try {
    new URL(value);
    return true;
  } catch (error) {
    return false;
  }
};

const normalizeTags = (tags) =>
  tags
    .map((tag) => (typeof tag === "string" ? tag.trim().toLowerCase() : ""))
    .filter(Boolean);

const validateBookmark = (mode) => (req, res, next) => {
  const errors = [];
  const payload = { ...req.body };

  if (payload.url !== undefined) {
    if (!isValidUrl(payload.url)) {
      errors.push("url must be a valid URL");
    } else {
      payload.url = payload.url.trim();
    }
  }

  if (payload.title !== undefined) {
    if (typeof payload.title !== "string" || !payload.title.trim()) {
      errors.push("title is required");
    } else if (payload.title.trim().length > 200) {
      errors.push("title must be 200 characters or less");
    } else {
      payload.title = payload.title.trim();
    }
  }

  if (payload.description !== undefined) {
    if (typeof payload.description !== "string") {
      errors.push("description must be a string");
    } else if (payload.description.length > 500) {
      errors.push("description must be 500 characters or less");
    }
  }

  if (payload.tags !== undefined) {
    if (!Array.isArray(payload.tags)) {
      errors.push("tags must be an array of strings");
    } else {
      const normalized = normalizeTags(payload.tags);
      if (normalized.length > 5) {
        errors.push("tags must have 5 items or less");
      }
      if (normalized.length !== payload.tags.length) {
        errors.push("tags must be non-empty strings");
      }
      payload.tags = normalized;
    }
  }

  if (mode === "create") {
    if (!payload.url) {
      errors.push("url is required");
    }
    if (!payload.title) {
      errors.push("title is required");
    }
  }

  if (errors.length) {
    return res.status(400).json({ error: "Validation error", details: errors });
  }

  req.body = payload;
  return next();
};

module.exports = validateBookmark;
