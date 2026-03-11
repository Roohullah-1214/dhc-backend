const express = require('express');
const { body, param } = require('express-validator');
const router = express.Router();
const bookController = require('../controllers/bookController');

const bookValidationRules = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage('Title is required')
        .isLength({ min: 1, max: 200 })
        .withMessage('Title must be between 1 and 200 characters'),
    body('author')
        .trim()
        .notEmpty()
        .withMessage('Author is required')
        .isLength({ min: 1, max: 100 })
        .withMessage('Author must be between 1 and 100 characters'),
    body('price')
        .notEmpty()
        .withMessage('Price is required')
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
    body('isbn')
        .trim()
        .notEmpty()
        .withMessage('ISBN is required')
        .isLength({ min: 10, max: 13 })
        .withMessage('ISBN must be between 10 and 13 characters'),
    body('publishedDate')
        .optional()
        .isISO8601()
        .withMessage('Published date must be a valid date')
];

const idValidationRules = [
    param('id')
        .isMongoId()
        .withMessage('Invalid book ID format')
];

router.post('/', bookValidationRules, bookController.createBook);

router.get('/', bookController.getAllBooks);

router.get('/:id', idValidationRules, bookController.getBookById);

router.put('/:id', [...idValidationRules, ...bookValidationRules], bookController.updateBook);

router.delete('/:id', idValidationRules, bookController.deleteBook);

module.exports = router;
