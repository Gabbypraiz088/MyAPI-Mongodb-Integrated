require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Product = require('./productModel');
const productRoutes = require('./Routes/productRoutes')
const app = express();
const PORT = process.env.PORT || 5000

app.use(express.json());   //middleware parser

//enable all form of data input aside json
app.use(express.urlencoded({extended:false})); 

//routes
app.use("/api/products", productRoutes)


app.get("/", (req,res) => {
    res.send("Hello From API DB Server!");
});



mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Hey Bud! you're connected to database!");
        app.listen(PORT, () => {
    console.log(`Hey Bud!, your server is listening on Port ${PORT}`);
    })
    })
    .catch((err) => {
        console.log("Hey Bud! connection failed!");
        console.error(err);
    })
 
     