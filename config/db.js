const mongoose = require('mongoose');

// Correct connection string with a single slash after the port number
const connection = mongoose.createConnection(`mongodb://127.0.0.1:27017/URecyCle`)
    .on('open', () => { console.log("MongoDB Connected"); })
    .on('error', () => {
        console.log("MongoDB Connection error");
    });

module.exports = connection;

