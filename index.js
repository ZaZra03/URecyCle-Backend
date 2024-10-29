const app = require("./app");
const db = require('./config/db');
require('dotenv').config();

const port = process.env.PORT || 3000;


app.listen(port,()=>{
    console.log(`Server Listening on Port http://localhost:${port}`);
    // console.log(`Server Listening on Port mongodb+srv://admin:admin@urecycle.dls4p.mongodb.net/`);
})