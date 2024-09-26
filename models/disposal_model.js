const db = require('../config/db');
const mongoose = require('mongoose');
const { Schema } = mongoose;

const disposalSchema = new Schema({
    wasteType: {
        type: String,
        required: [true, "Type of waste is required"],
    },
}, { timestamps: true });

const DisposalModel = db.model('Disposal', disposalSchema);
module.exports = DisposalModel;
