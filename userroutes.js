const express = require('express');
const router = express.Router();
// Controller-la irundhu register mattrum login functions-ah import pandrom
const { registerUser, loginUser } = require('../controllers/usercontroller');

// 1. Register route
router.post('/register', registerUser);

// 2. Login route 
router.post('/login', loginUser);

module.exports = router;