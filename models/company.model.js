const mongoose = require('mongoose');

let companySchema = new mongoose.Schema({
    userId: {
        type: String,
        unique: true,
        required: 'Companies Name can\'t be empty'
    },
    companyName: {
        type: String,
        required: 'Companies Name can\'t be empty'
    },
    companyEmail: {
        type: String,
        required: 'Companies Email can\'t be empty'
    },
    companyContact: {
        type: String,
        required: 'Companies Contact Information can\'t be empty'
    },
    companyURL: {
        type: String,
    },
    companyAddress: {
        type: String,
        required: 'Companies Address can\'t be empty',
    },
    companyTown: {
        type: String,
        required: 'Companies Town Name can\'t be empty',
    },
    companyCity: {
        type: String,
        required: 'Companies City Name can\'t be empty',
    },
    companyState: {
        type: String,
        required: 'Companies State Name can\'t be empty',
    },
    companyPinCode: {
        type: String,
        required: 'Companies Pin Code can\'t be empty',
        minlength: [6, 'Pin Code must be of 6 characters'],
        maxlength: [6, 'Pin Code must be of 6 characters']
    },
    companyLogo: {
        type: String,
    },
    created_at: {
        type: Date
    },
    updated_at: {
        type: Date
    }
})

mongoose.model('Company', companySchema);
