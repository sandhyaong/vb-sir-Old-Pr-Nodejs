const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: 'User Id is required'
    },
    bookName: {
        type: String,
        required: 'Book Name can\'t be empty'
    },
    category: {
        type: String,
        required: 'Categoty is required'
    },
    subCategory: {
        type: String,
    },
    bookPrice: {
        type: String,
        required: 'Book Price can\'t be empty'
    },
    bookQuantity: {
        type: String,
        required: 'Book Quantity can\'t be empty'
    },
    authorName: {
        type: String,
    },
    realeaseDate: {
        type: String,
    },
    edition: {
        type: String
    },
    isLimited: {
        type: Boolean,
        default: false
    },
    tags: {
        type: String
    },
    created_at: {
        type: Number,
        default: (new Date()).getTime()
    },
    updated_at: {
        type: Number,
        default: (new Date()).getTime()
    }
})

mongoose.model('Book', bookSchema);
