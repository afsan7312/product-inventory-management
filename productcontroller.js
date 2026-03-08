const Product = require('../models/productModel');

// 2. Product create panna controller logic
const { createProduct, getProducts } = require('..controllers/productcontroller'); 
    const createProduct = async (req,req) => {
    try {
        // Sample response - ippo work aagudha-nu check panna
        console.log("Request Body:", req.body);
        const newProduct = await Product.create(req.body);
        res.status(201).json({
            status: 'success',
            message: 'Product created successfully!'
        });
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: err.message
        });
    }
};
exports.getProducts = async (req, res) => 
    const getProducts = async (req, res) => {
    try {
        const allProducts = await Product.find(); // DB-la irundhu products edukum
        res.status(200).json({
            status: 'success',
            data: allProducts
        });
    } catch (err) {
        res.status(404).json({
            status: 'fail',
            message: err.message
        });
    }
};
module.exports = { createProduct, getProducts };


