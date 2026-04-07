const express = require('express');
const router1 = express.Router();
const productController = require('../Controllers/productController');

//bring in middleware
const { protect } = require('../Middlewares/authMiddleware');
const { authorizeRoles } = require('../Middlewares/roleMiddleware');

//router1.use(protect)

// Create
router1.post('/products', protect, authorizeRoles('admin'), productController.createProduct);
router1.post('/createproductwithemail', productController.createProductwithEmail);

// Read
router1.get('/products', protect, authorizeRoles('salesperson'), productController.getProducts);
router1.get('/products/:id', productController.getProduct);

//Update
router1.put('/products/:id', productController.updatedProduct);
router1.patch('/upload/:id', productController.updateProductImage);

// Delete
router1.delete('/products/:id', protect, authorizeRoles('admin'), productController.deleteProduct);


module.exports = router1;