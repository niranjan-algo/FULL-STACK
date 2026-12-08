const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: [3, "No of charaters must be greater than 3"],
        required: true,
        trim: true
    },
    email: {
        type: String,
        lowercase: true,
        trim: true,
        required: true,
    },
    password: {
        type: String,
        require: true,
        minlength: [8, "Password should be more than 8 chracter"],
    },
    age: {
        type: Number,
        required: true,
    },
    role: {
        type: String,
        default: "user",
    },
    profilePhotoKey: {
        type: String,
        default: null
    }
})

module.exports = mongoose.model("User", userSchema);