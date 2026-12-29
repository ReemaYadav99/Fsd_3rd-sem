/**
 * Assignment 1: Product Management REST API
 * Fields: id, name, category, price, quantity
 * Routes:
 *   GET    /products
 *   GET    /products/category/:category
 *   GET    /products/:id
 *   POST   /products
 *   PUT    /products/:id
 *   DELETE /products/:id
 */
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let products = [
  { id: 1, name: 'Mechanical Keyboard', category: 'Electronics', price: 3499, quantity: 15 },
  { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 1299, quantity: 30 },
  { id: 3, name: 'Node.js Design Patterns', category: 'Books', price: 899, quantity: 20 },
  { id: 4, name: 'Study Desk Lamp', category: 'Home', price: 1599, quantity: 12 },
  { id: 5, name: 'Cotton Hoodie', category: 'Clothing', price: 1999, quantity: 25 },
];
let nextId = 6;

app.get('/', (req, res) => {
  res.json({
    message: 'Product Management REST API (Assignment 1)',
    routes: [
      'GET /products',
      'GET /products/:id',
      'POST /products',
      'PUT /products/:id',
      'DELETE /products/:id',
      'GET /products/category/:category',
    ],
  });
});

// GET /products - Display All Products
app.get('/products', (req, res) => {
  res.status(200).json({ count: products.length, data: products });
});

// GET /products/category/:category - Filter Products by Category (defined before /:id)
app.get('/products/category/:category', (req, res) => {
  const category = req.params.category.trim().toLowerCase();
  const filtered = products.filter((p) => p.category.toLowerCase() === category);

  if (filtered.length === 0) {
    return res.status(404).json({
      error: `No products found in category "${req.params.category}".`,
    });
  }

  res.status(200).json({
    category: req.params.category,
    count: filtered.length,
    data: filtered,
  });
});

// GET /products/:id - Display a Particular Product
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: `Invalid product ID "${req.params.id}". ID must be a number.` });
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ error: `Product with ID ${id} not found.` });
  }

  res.status(200).json({ data: product });
});

// POST /products - Add a New Product
app.post('/products', (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      error: 'All fields (name, category, price, quantity) are required.',
    });
  }
  if (typeof price !== 'number' || price < 0 || typeof quantity !== 'number' || quantity < 0) {
    return res.status(400).json({
      error: 'Fields "price" and "quantity" must be non-negative numbers.',
    });
  }

  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    category: String(category).trim(),
    price,
    quantity,
  };
  products.push(newProduct);

  res.status(201).json({ message: 'Product added successfully.', data: newProduct });
});

// PUT /products/:id - Update an Existing Product
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: `Invalid product ID "${req.params.id}".` });
  }

  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found. Cannot update.` });
  }

  const { name, category, price, quantity } = req.body;
  if (price !== undefined && (typeof price !== 'number' || price < 0)) {
    return res.status(400).json({ error: 'Field "price" must be a non-negative number.' });
  }
  if (quantity !== undefined && (typeof quantity !== 'number' || quantity < 0)) {
    return res.status(400).json({ error: 'Field "quantity" must be a non-negative number.' });
  }

  products[index] = {
    ...products[index],
    ...(name !== undefined ? { name: String(name).trim() } : {}),
    ...(category !== undefined ? { category: String(category).trim() } : {}),
    ...(price !== undefined ? { price } : {}),
    ...(quantity !== undefined ? { quantity } : {}),
  };

  res.status(200).json({ message: 'Product updated successfully.', data: products[index] });
});

// DELETE /products/:id - Delete a Product
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: `Invalid product ID "${req.params.id}".` });
  }

  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found. Cannot delete.` });
  }

  const [deleted] = products.splice(index, 1);
  res.status(200).json({ message: 'Product deleted successfully.', data: deleted });
});

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found.` });
});

app.listen(PORT, () => {
  console.log(`Product Management API running at http://localhost:${PORT}`);
});
