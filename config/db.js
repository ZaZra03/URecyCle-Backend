const mongoose = require('mongoose');

const uri_atlas = 'mongodb+srv://admin:admin@urecycle.dls4p.mongodb.net/URecyCle?retryWrites=true&w=majority&appName=URecyCle';

const uri = 'mongodb://127.0.0.1:27017/URecyCle';


// Connect to MongoDB
mongoose.connect(uri_atlas)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection error:', err));

module.exports = mongoose;
