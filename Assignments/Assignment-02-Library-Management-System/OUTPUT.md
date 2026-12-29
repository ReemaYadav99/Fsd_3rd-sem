# UI Walkthrough & Test Cases — Assignment 2

1. **Initial Load:** Displays 4 preloaded books with live totals (`4 Books`, `3 Available`, `1 Issued`).
2. **Add Book:** Fill form → click **Add Book** → sends `POST /books` → refreshes list & shows toast.
3. **Edit Book:** Click **Edit** on any row → form populates → click **Update Book** → sends `PUT /books/:id`.
4. **Search & Filter:** Type title/author/genre or pick `Available`/`Issued` in the dropdown.
5. **Delete Book:** Click **Delete** → confirm → sends `DELETE /books/:id` → updates counters.
