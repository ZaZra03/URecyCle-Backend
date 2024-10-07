const db = require('../config/db');
const mongoose = require('mongoose');
const { Schema } = mongoose;

const binStateSchema = new Schema({
    acceptingWaste: {
        type: Boolean,
        required: [true, "Accepting waste status is required"],
        default: false,
    },
}, { timestamps: true });

const BinStateModel = db.model('BinState', binStateSchema);
module.exports = BinStateModel;
