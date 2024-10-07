const db = require('../config/db');
const mongoose = require('mongoose');
const { Schema } = mongoose;

const rewardSchema = new Schema({
    name: {
        type: String,
        required: [true, "Name of the snack is required"],
    },
    points: {
        type: Number,
        required: [true, "Points are required"],
        min: [0, "Points cannot be negative"], // Ensure points cannot be negative
    },
    available: {
        type: Boolean,
        default: true, // Default to available
    }
}, { timestamps: true });

const RewardModel = db.model('Snack', rewardSchema);
module.exports = RewardModel;
