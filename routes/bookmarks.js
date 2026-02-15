const express = require("express");
const {
  listBookmarks,
  createBookmark,
  updateBookmark,
  deleteBookmark,
} = require("../controllers/bookmarksController");
const validateBookmark = require("../middleware/validateBookmark");

const router = express.Router();

router.get("/", listBookmarks);
router.post("/", validateBookmark("create"), createBookmark);
router.put("/:id", validateBookmark("update"), updateBookmark);
router.delete("/:id", deleteBookmark);

module.exports = router;
