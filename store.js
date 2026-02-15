const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const dataPath = path.join(__dirname, "data", "bookmarks.json");

const seedBookmarks = [
  {
    id: "b1e6b13d-7a15-4bb2-9e77-1db6fbb9a101",
    url: "https://developer.mozilla.org/",
    title: "MDN Web Docs",
    description: "Trusted documentation for web standards and APIs.",
    tags: ["docs", "web"],
    createdAt: "2026-01-10T09:20:00.000Z",
  },
  {
    id: "9c35fe0f-7f5d-4f4d-8b43-320f178c7b4c",
    url: "https://react.dev/",
    title: "React",
    description: "Official React documentation and guides.",
    tags: ["react", "frontend"],
    createdAt: "2026-01-11T12:45:00.000Z",
  },
  {
    id: "5f0bff5f-4a9d-4c7a-b3b1-2fcbdf1d7b20",
    url: "https://expressjs.com/",
    title: "Express",
    description: "Fast, unopinionated, minimalist web framework for Node.js.",
    tags: ["node", "backend"],
    createdAt: "2026-01-12T15:05:00.000Z",
  },
  {
    id: "b91c0d84-d5ce-4e25-8d2f-9b6ce7f6e3f2",
    url: "https://tailwindcss.com/",
    title: "Tailwind CSS",
    description: "Utility-first CSS framework for rapid UI development.",
    tags: ["css", "ui"],
    createdAt: "2026-01-13T18:30:00.000Z",
  },
  {
    id: "44cb4a80-7d11-4a27-9b8a-1a1a1dbb4e2f",
    url: "https://vitejs.dev/",
    title: "Vite",
    description: "Next generation frontend tooling for fast dev builds.",
    tags: ["vite", "tooling"],
    createdAt: "2026-01-14T10:10:00.000Z",
  },
];

let bookmarks = [];

const loadStore = () => {
  if (fs.existsSync(dataPath)) {
    const raw = fs.readFileSync(dataPath, "utf-8");
    bookmarks = JSON.parse(raw);
    return;
  }
  bookmarks = seedBookmarks;
  fs.writeFileSync(dataPath, JSON.stringify(bookmarks, null, 2));
};

const persist = () => {
  fs.writeFileSync(dataPath, JSON.stringify(bookmarks, null, 2));
};

loadStore();

const getAll = () => bookmarks;

const create = (payload) => {
  const bookmark = {
    id: randomUUID(),
    url: payload.url,
    title: payload.title,
    description: payload.description || "",
    tags: payload.tags || [],
    createdAt: new Date().toISOString(),
  };
  bookmarks = [bookmark, ...bookmarks];
  persist();
  return bookmark;
};

const update = (id, payload) => {
  const index = bookmarks.findIndex((bookmark) => bookmark.id === id);
  if (index === -1) {
    return null;
  }
  const existing = bookmarks[index];
  const updated = {
    ...existing,
    ...payload,
    id: existing.id,
    createdAt: existing.createdAt,
  };
  bookmarks[index] = updated;
  persist();
  return updated;
};

const remove = (id) => {
  const index = bookmarks.findIndex((bookmark) => bookmark.id === id);
  if (index === -1) {
    return null;
  }
  const [removed] = bookmarks.splice(index, 1);
  persist();
  return removed;
};

module.exports = {
  getAll,
  create,
  update,
  remove,
};
