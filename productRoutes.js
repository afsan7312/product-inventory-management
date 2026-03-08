const express = require('express');
const router = express.Router();

// 1. Controller path-a check pannunga (Small 'c' use pannunga)
const productController = require('../controllers/productcontroller');

// 2. Middleware path
const verifyToken = require('../middlewares/auth');

// 3. Route definition
router.post('/add', verifyToken, productController.createProduct);
router.get('/allproducts',productController.getProducts);
module.exports = router;
