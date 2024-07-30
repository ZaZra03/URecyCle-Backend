const express = require('express');
const app = express();

// Define a route for the root path
app.get('/', (req, res) => {
    res.send('Connected to server at port 3000');
});

// Start the server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
