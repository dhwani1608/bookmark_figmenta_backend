const express = require("express");
const cors = require("cors");
const bookmarksRouter = require("./routes/bookmarks");

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || "*";
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.use("/bookmarks", bookmarksRouter);

app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Unexpected error";
  res.status(status).json({ error: message });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Bookmark API running on port ${port}`);
});
