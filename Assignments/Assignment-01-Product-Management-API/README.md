# Assignment 1: Product Management REST API

Complete Product Management REST API using Node.js and Express.js with full CRUD operations and category filtering.

## Data Fields
`id`, `name`, `category`, `price`, `quantity`

## Routes
| Method | Route | Operation |
|--------|-------|-----------|
| GET | `/products` | Display All Products |
| GET | `/products/:id` | Display a Particular Product |
| POST | `/products` | Add a New Product |
| PUT | `/products/:id` | Update an Existing Product |
| DELETE | `/products/:id` | Delete a Product |
| GET | `/products/category/:category` | Filter Products by Category |

## Setup & Run
```bash
npm install
npm start
```
