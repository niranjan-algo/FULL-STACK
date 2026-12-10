const mongoose = require("mongoose");
const Task = require("../models/task");
const User = require("../models/user");
const getUserId = (req) => req.user && (req.user.id || req.user._id);
const isAdmin = (req) => String(req.user && req.user.role || "").toLowerCase() === "admin";
const isObject = (value) => value && typeof value === "object" && !Array.isArray(value);

const handleError = (error, res, next) => {
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ message: error.message });
    }
    return next(error);
};

const createTask = async(req, res, next) => {
    try {
        if (!isObject(req.body)) {
            return res.status(400).json({ message: "A task object is required" });
        }

        const userId = getUserId(req);
        const admin = isAdmin(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }

        const assignedTo = admin ? req.body.assignedTo : userId;
        if (admin && !assignedTo) {
            return res.status(400).json({ message: "Please select a user to assign the task to" });
        }
        if (!mongoose.isValidObjectId(assignedTo)) {
            return res.status(400).json({ message: "Invalid assigned user ID" });
        }
        if (admin) {
            const userExists = await User.exists({ _id: assignedTo, role: "user" });
            if (!userExists) {
                return res.status(404).json({ message: "Assigned user not found or is not a regular user" });
            }
        }

        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
            dueDate: req.body.dueDate || null,
            assignedTo
        });

        await task.populate("assignedTo", "name email");
        return res.status(201).json({ message: "Task created successfully", task });
    } catch (error) {
        return handleError(error, res, next);
    }
};

const getTasks = async(req, res, next) => {
    try {
        const userId = getUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }

        const filter = isAdmin(req) ? {} : { assignedTo: userId };
        const tasks = await Task.find(filter)
            .populate("assignedTo", "name email")
            .sort({ createDate: -1 });

        return res.status(200).json({ count: tasks.length, tasks });
    } catch (error) {
        return handleError(error, res, next);
    }
};

const getTaskById = async(req, res, next) => {
    try {
        const userId = getUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        if (!mongoose.isValidObjectId(req.params.taskId)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const filter = isAdmin(req) ? { _id: req.params.taskId } : { _id: req.params.taskId, assignedTo: userId };
        const task = await Task.findOne(filter).populate("assignedTo", "name email");
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({ task });
    } catch (error) {
        return handleError(error, res, next);
    }
};

const updateTask = async(req, res, next) => {
    try {
        if (!isObject(req.body)) {
            return res.status(400).json({ message: "A task update object is required" });
        }
        const userId = getUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        if (!mongoose.isValidObjectId(req.params.taskId)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const updates = {};
        ["title", "description", "status", "dueDate"].forEach((field) => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = field === "dueDate" && req.body[field] === "" ?
                    null :
                    req.body[field];
            }
        });

        if (isAdmin(req) && Object.prototype.hasOwnProperty.call(req.body, "assignedTo")) {
            if (!mongoose.isValidObjectId(req.body.assignedTo)) {
                return res.status(400).json({ message: "Invalid assigned user ID" });
            }
            const userExists = await User.exists({
                _id: req.body.assignedTo,
                role: "user"
            });
            if (!userExists) {
                return res.status(404).json({ message: "Assigned user not found or is not a regular user" });
            }
            updates.assignedTo = req.body.assignedTo;
        }
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: "No editable task fields were provided" });
        }

        const filter = isAdmin(req) ? { _id: req.params.taskId } : { _id: req.params.taskId, assignedTo: userId };
        const task = await Task.findOneAndUpdate(filter, updates, {
            new: true,
            runValidators: true
        }).populate("assignedTo", "name email");
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({ message: "Task updated successfully", task });
    } catch (error) {
        return handleError(error, res, next);
    }
};

const deleteTask = async(req, res, next) => {
    try {
        const userId = getUserId(req);
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }
        if (!mongoose.isValidObjectId(req.params.taskId)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const filter = isAdmin(req) ? { _id: req.params.taskId } : { _id: req.params.taskId, assignedTo: userId };
        const task = await Task.findOneAndDelete(filter);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        return handleError(error, res, next);
    }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };