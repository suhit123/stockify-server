const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
console.log(process.env.DB_USER);
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@stockify.bx9yicl.mongodb.net/stockify`;
const connection = () => {
    mongoose.connect(uri).then(() => {
        console.log("Connected to the database!");
    }
    ).catch((error)=>console.log(error));
}
exports.connect = connection;