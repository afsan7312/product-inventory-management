const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const registerUser =async (req, res) => {
    const {username, email, password} =req.body;
    try{
        const userExists =await User.findOne({email});
        if (userExists) {
            return res.status(400).json({message:"User already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create ({username, email, password: hashedPassword });
        return res.status(201).json({message: "User registered successfully"});
    }catch (error) {
        return res.status(500).json({message: error.message});
    }
};
        // 2. Login User (With JWT Token)
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // --- Inga dhaan token logic varum ---
        const token = jwt.sign(
            { id: user._id }, 
            process.env.JWT_SECRET || "default_secret", 
            { expiresIn: '1h' }
        );

        res.status(200).json({ 
            message: "Login successful", 
            token: token, // <--- Token ippo response-la pogum
            username: user.username 
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Kadaisiya indha rendu functions-aiyum export panna marandhadhinga
module.exports = { registerUser, loginUser };


