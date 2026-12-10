const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 1,
        maxlength: 120
    },
    description: {
        type: String,
        trim: true,
        maxlength: 2000
    },
    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },
    dueDate: {
        type: Date,
        default: null
    },
    createDate: {
        type: Date,
        default: Date.now,
        immutable: true
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { versionKey: false });

module.exports = mongoose.model("Task", taskSchema);