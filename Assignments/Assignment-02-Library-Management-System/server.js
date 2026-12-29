/**
 * Assignment 2: Library Management System Backend
 * Serves frontend UI from /public and provides REST CRUD API for books.
 */
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3005;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', genre: 'Programming', year: 2008, available: true },
  { id: 2, title: 'You Don\'t Know JS', author: 'Kyle Simpson', genre: 'Web Development', year: 2020, available: true },
  { id: 3, title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', genre: 'Databases', year: 2017, available: false },
  { id: 4, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', year: 2018, available: true },
];
let nextId = 5;

// GET /books - Display all books
app.get('/books', (req, res) => {
  res.status(200).json({ count: books.length, data: books });
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
  const { title, author, genre, year, available = true } = req.body;
  if (!title || !author || !genre) {
    return res.status(400).json({ error: 'Title, author, and genre are required.' });
  }
  const newBook = {
    id: nextId++,
    title: String(title).trim(),
    author: String(author).trim(),
    genre: String(genre).trim(),
    year: year ? Number(year) : new Date().getFullYear(),
    available: Boolean(available),
  };
  books.unshift(newBook);
  res.status(201).json({ message: 'Book added successfully.', data: newBook });
});

// PUT /books/:id - Update book details
app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }

  const { title, author, genre, year, available } = req.body;
  books[index] = {
    ...books[index],
    ...(title !== undefined ? { title: String(title).trim() } : {}),
    ...(author !== undefined ? { author: String(author).trim() } : {}),
    ...(genre !== undefined ? { genre: String(genre).trim() } : {}),
    ...(year !== undefined ? { year: Number(year) } : {}),
    ...(available !== undefined ? { available: Boolean(available) } : {}),
  };

  res.status(200).json({ message: 'Book updated successfully.', data: books[index] });
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }
  const [deleted] = books.splice(index, 1);
  res.status(200).json({ message: 'Book deleted successfully.', data: deleted });
});

app.listen(PORT, () => {
  console.log(`Library Management System running at http://localhost:${PORT}`);
});
