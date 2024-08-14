const db = require('../config/db');
const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define the schema for leaderboard entries
const leaderboardEntrySchema = new Schema({
    name: {
        type: String,
    },
    studentNumber: {
        type: String,
        unique: true
    },
    college: {
        type: String,
    },
    points: {
        type: Number,
    }
}, { timestamps: true });

// Method to convert a LeaderboardEntry object into a plain JavaScript object
leaderboardEntrySchema.methods.toSafeObject = function() {
    const entryObject = this.toObject({ virtuals: true });
    return entryObject;
};

// Pre-save hook to ensure default values or modify data before saving
leaderboardEntrySchema.pre("save", function(next) {
    const entry = this;

    // Example logic: No additional logic for now
    next();
});

// Create the model from the schema and export it
const LeaderboardEntryModel = db.model('Leaderboard', leaderboardEntrySchema);
module.exports = LeaderboardEntryModel;
