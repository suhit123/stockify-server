const express= require('express');
const app= express();
const port= 5000;
const bodyParser= require('body-parser');
const db = require('./db');
const generator = require('./utilities/GenerateString');
const userRoutes = require('./routes/User');
const itemRoutes = require('./routes/item');
const customerRoutes = require('./routes/Customer')

db.connect();

const cors = require('cors');
app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/user', userRoutes.router);
app.use('/item', itemRoutes.router);
app.use("/customers", customerRoutes.router);

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

