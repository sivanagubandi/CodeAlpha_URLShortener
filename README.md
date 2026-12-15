# CodeAlpha URL Shortener

Task 1: Express and SQLite URL shortening service.

## Run
Requires Node.js 22.13+. Run `npm install`, `npm start`, then open http://localhost:3000. Run `npm test` for API tests.

## API
- POST /api/shorten with JSON `{ "url": "https://example.com" }` returns code and relative shortUrl (201).
- GET /s/:code redirects to original URL (302), or 404.

SQLite table: urls(code primary key, url). Random codes and parameterized queries. The browser interface displays an absolute clickable short URL. Local demonstration; public deployment needs abuse controls.
