const db = require('../config/db');
const mongoose = require('mongoose');
const { Schema } = mongoose;

const disposalSchema = new Schema(
    {
        wasteType: {
            type: String,
            required: [true, "Type of waste is required"],
        },
        dayOfWeek: {
            type: Number, // Store the day of the week (1 = Sunday, 7 = Saturday)
            required: true,
        },
    },
    {
        timestamps: true, // Automatically include `createdAt` and `updatedAt`
    }
);

// Pre-save middleware to compute dayOfWeek before saving
disposalSchema.pre('save', function (next) {
    const date = this.createdAt || new Date(); // Use createdAt if available, else current date
    this.dayOfWeek = date.getDay() + 1; // Convert to 1 (Sunday) - 7 (Saturday)
    next();
});

const DisposalModel = db.model('Disposal', disposalSchema);
module.exports = DisposalModel;
