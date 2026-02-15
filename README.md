# Bookmark API (Backend)

Node.js + Express REST API for the Bookmark Manager.

## Requirements

- Node.js 18+

## Setup

```bash
npm install
npm run dev
```

Server runs on http://localhost:4000

## Environment Variables

- `PORT` (optional) - API port (default 4000)
- `CORS_ORIGIN` (optional) - Allowed origin for CORS (default `*`)

## Endpoints

- GET /bookmarks
- GET /bookmarks?tag=value
- POST /bookmarks
- PUT /bookmarks/:id
- DELETE /bookmarks/:id

## Notes

- Data is stored in `data/bookmarks.json` and seeded on first run.
- Validation errors return HTTP 400 with details.
