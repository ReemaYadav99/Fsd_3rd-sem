# Expected Header Output — Assignment 3

- `GET /` → `200 OK`, `Content-Type: text/plain; charset=utf-8`, `X-Assignment: FSD-Assignment-03`
- `GET /about` → `200 OK`, `Content-Type: text/html; charset=utf-8`, `Cache-Control: max-age=300`
- `GET /info` → `200 OK`, `Content-Type: application/json; charset=utf-8`, `Cache-Control: no-store`
- `ANY /*` → `404 Not Found`, JSON error payload
