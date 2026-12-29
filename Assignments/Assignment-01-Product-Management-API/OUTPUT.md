# Expected Responses & Error Handling — Assignment 1

| Case | Status | Response |
|------|--------|----------|
| `GET /products` | `200` | `{ "count": 5, "data": [...] }` |
| `GET /products/category/Electronics` | `200` | Filtered Electronics list |
| `GET /products/category/Unknown` | `404` | `{ "error": "No products found in category \"Unknown\"." }` |
| `GET /products/abc` | `400` | `{ "error": "Invalid product ID \"abc\". ID must be a number." }` |
| `GET /products/999` | `404` | `{ "error": "Product with ID 999 not found." }` |
| `POST /products` (missing field) | `400` | Validation error message |
