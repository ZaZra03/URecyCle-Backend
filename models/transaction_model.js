const db = require('../config/db');
const mongoose = require('mongoose');
const { Schema } = mongoose;

const transactionSchema = new Schema({
    studentNumber: {
        type: String,
        required: [true, "Student number is required"],
    },
    wasteType: {
        type: String,
        required: [true, "Type of waste is required"],
    },
    pointsEarned: {
        type: Number,
        required: [true, "Points earned for recycling are required"],
    }
}, { timestamps: true });

const TransactionModel = db.model('Transaction', transactionSchema);
module.exports = TransactionModel;
