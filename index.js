require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db')

const productRoutes = require('./Routes/productRoutes');
const userRoutes = require('./Routes/userRoutes');

const app = express();
app.use(express.json());   //middleware parser

//enable all form of data input aside json
app.use(express.urlencoded({extended:false})); 

//routes
app.use("/api", productRoutes);
app.use("/api", userRoutes);


app.get("/", (req,res) => {
    res.send("Hello! Welcome to Products API");
});


connectDB();
app.listen(PORT, () => {
    console.log(`Hey Bud!, your server is listening on Port ${PORT}`);
});
     