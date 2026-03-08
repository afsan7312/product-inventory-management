const mongoose = require('mongoose');

// User Schema-va create panrom
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: 6
    }
}, {
    timestamps: true // Idhu automatically 'created at' and 'updated at' time-ah save pannum
});

// Model-ah export panrom
const User = mongoose.model('User', userSchema);
module.exports = User;
