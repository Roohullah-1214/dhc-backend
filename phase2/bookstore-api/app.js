require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/books', bookRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Bookstore API',
        endpoints: {
            createBook: 'POST /api/books',
            getAllBooks: 'GET /api/books',
            getBookById: 'GET /api/books/:id',
            updateBook: 'PUT /api/books/:id',
            deleteBook: 'DELETE /api/books/:id'
        }
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
