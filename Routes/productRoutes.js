const express = require("express");
const Product = require("../productModel");
const router = express.Router ();
const {getProducts, getProduct, createProduct, updatedProduct, deleteProduct } = require('../Controllers/productController');
const { get } = require("mongoose");

router.get('/', getProducts);

router.get('/:id', getProduct);

router.post('/', createProduct);

router.put('/:id', updatedProduct);

router.delete('/:id',deleteProduct);

console.log(getProducts);


module.exports = router;