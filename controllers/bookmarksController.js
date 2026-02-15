const store = require("../store");

const listBookmarks = (req, res) => {
  const tag = typeof req.query.tag === "string" ? req.query.tag.trim().toLowerCase() : "";
  const bookmarks = store.getAll();
  if (!tag) {
    return res.json(bookmarks);
  }
  const filtered = bookmarks.filter((bookmark) => bookmark.tags.includes(tag));
  return res.json(filtered);
};

const createBookmark = (req, res) => {
  const bookmark = store.create(req.body);
  return res.status(201).json(bookmark);
};

const updateBookmark = (req, res) => {
  const updated = store.update(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ error: "Bookmark not found" });
  }
  return res.json(updated);
};

const deleteBookmark = (req, res) => {
  const removed = store.remove(req.params.id);
  if (!removed) {
    return res.status(404).json({ error: "Bookmark not found" });
  }
  return res.json(removed);
};

module.exports = {
  listBookmarks,
  createBookmark,
  updateBookmark,
  deleteBookmark,
};
