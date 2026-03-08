require('dotenv').config();
const express = require('express');
const connectDB = require('./db/connection');

const app = express();

// Database connect panna
connectDB();

// Middleware
app.use(express.json());

// Routes connect panradhu (Indha line romba mukkiyam)
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/v1/products',require('./routes/productRoutes'));
// Basic Route
app.get('/', (req, res) => {
    res.send("Server and Database are running successfully! 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});

