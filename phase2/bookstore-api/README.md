# Bookstore REST API

A complete RESTful API for managing books built with Node.js, Express.js, and MongoDB.

## Project Overview

This is a **RESTful API** for a bookstore that allows users to:
- Create new books
- Retrieve all books (with pagination)
- Retrieve a single book by ID
- Update book details
- Delete a book

Each book contains:
- **title**: Name of the book
- **author**: Author of the book
- **price**: Price of the book
- **isbn**: Unique ISBN identifier
- **publishedDate**: Date when the book was published

---

## Tech Stack

- **Node.js**: JavaScript runtime for server-side programming
- **Express.js**: Fast, minimalist web framework for Node.js
- **MongoDB**: NoSQL document database
- **Mongoose**: Object Data Modeling (ODM) library for MongoDB
- **express-validator**: Middleware for input validation
- **dotenv**: Module to load environment variables

---

## Folder Structure

```
bookstore-api/
├── app.js                  # Main entry point of the application
├── routes/
│   └── bookRoutes.js       # Defines all API endpoints for books
├── controllers/
│   └── bookController.js   # Contains logic for each endpoint
├── models/
│   └── bookModel.js        # Mongoose schema for Book
├── config/
│   └── db.js               # MongoDB connection configuration
├── .env                    # Environment variables
├── package.json            # Project dependencies
└── README.md               # This file
```

## API Endpoints

### 1. POST /api/books - Create a New Book

**Create a new book in the database.**

**Request:**
```http
POST http://localhost:3000/api/books
Content-Type: application/json

{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "price": 12.99,
    "isbn": "9780743273565",
    "publishedDate": "1925-04-10"
}
```

**Response (201 Created):**
```json
{
    "success": true,
    "message": "Book created successfully",
    "data": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "price": 12.99,
        "isbn": "9780743273565",
        "publishedDate": "1925-04-10T00:00:00.000Z",
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
    }
}
```

---

### 2. GET /api/books - Retrieve All Books

**Retrieve all books with pagination.**

**Request:**
```http
GET http://localhost:3000/api/books?page=1&limit=10
```

**Response (200 OK):**
```json
{
    "success": true,
    "message": "Books retrieved successfully",
    "data": [
        {
            "_id": "507f1f77bcf86cd799439011",
            "title": "The Great Gatsby",
            "author": "F. Scott Fitzgerald",
            "price": 12.99,
            "isbn": "9780743273565",
            "publishedDate": "1925-04-10T00:00:00.000Z"
        }
    ],
    "pagination": {
        "total": 25,
        "page": 1,
        "limit": 10,
        "totalPages": 3
    }
}
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Number of items per page (default: 10)

---

### 3. GET /api/books/:id - Retrieve Single Book

**Retrieve a specific book by its ID.**

**Request:**
```http
GET http://localhost:3000/api/books/507f1f77bcf86cd799439011
```

**Response (200 OK):**
```json
{
    "success": true,
    "message": "Book retrieved successfully",
    "data": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "price": 12.99,
        "isbn": "9780743273565",
        "publishedDate": "1925-04-10T00:00:00.000Z"
    }
}
```

**Error Response (404 Not Found):**
```json
{
    "message": "Book not found"
}
```

---

### 4. PUT /api/books/:id - Update a Book

**Update an existing book's details.**

**Request:**
```http
PUT http://localhost:3000/api/books/507f1f77bcf86cd799439011
Content-Type: application/json

{
    "title": "The Great Gatsby (Updated Edition)",
    "author": "F. Scott Fitzgerald",
    "price": 15.99,
    "isbn": "9780743273565",
    "publishedDate": "1925-04-10"
}
```

**Response (200 OK):**
```json
{
    "success": true,
    "message": "Book updated successfully",
    "data": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "The Great Gatsby (Updated Edition)",
        "author": "F. Scott Fitzgerald",
        "price": 15.99,
        "isbn": "9780743273565",
        "publishedDate": "1925-04-10T00:00:00.000Z"
    }
}
```

---

### 5. DELETE /api/books/:id - Delete a Book

**Delete a book from the database.**

**Request:**
```http
DELETE http://localhost:3000/api/books/507f1f77bcf86cd799439011
```

**Response (200 OK):**
```json
{
    "success": true,
    "message": "Book deleted successfully",
    "data": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "price": 12.99,
        "isbn": "9780743273565",
        "publishedDate": "1925-04-10T00:00:00.000Z"
    }
}
```

**Example Flow:**

```
User sends: POST /api/books with JSON data
                ↓
            app.js routes to /api/books
                ↓
        bookRoutes.js maps to createBook controller
                ↓
        bookController.createBook executes:
            - Validates input
            - Checks for duplicates
            - Creates book in database
            - Returns response
                ↓
        Response sent back to user
```


## Testing with Postman

### 1. Test Each Endpoint

**Testing POST /api/books:**
1. Click "New" → "Request"
2. Select "POST" method
3. Enter URL: `http://localhost:3000/api/books`
4. Click "Body" tab → select "raw" → choose "JSON"
5. Enter the book data:
   ```json
   {
       "title": "The Great Gatsby",
       "author": "F. Scott Fitzgerald",
       "price": 12.99,
       "isbn": "9780743273565",
       "publishedDate": "1925-04-10"
   }
   ```
6. Click "Send"

**Testing GET /api/books:**
1. Create a new request
2. Select "GET" method
3. Enter URL: `http://localhost:3000/api/books`
4. Add query params (optional): `?page=1&limit=10`
5. Click "Send"

**Testing GET /api/books/:id:**
1. Select "GET" method
2. Enter URL: `http://localhost:3000/api/books/507f1f77bcf86cd799439011`
3. Click "Send"

**Testing PUT /api/books/:id:**
1. Select "PUT" method
2. Enter URL: `http://localhost:3000/api/books/507f1f77bcf86cd799439011`
3. Add JSON body with updated data
4. Click "Send"

**Testing DELETE /api/books/:id:**
1. Select "DELETE" method
2. Enter URL: `http://localhost:3000/api/books/507f1f77bcf86cd799439011`
3. Click "Send"

### 2. Check Responses
- **200 OK**: Request successful
- **201 Created**: Resource created successfully
- **400 Bad Request**: Check your JSON format
- **404 Not Found**: Resource doesn't exist
- **500 Server Error**: Check server console

---
