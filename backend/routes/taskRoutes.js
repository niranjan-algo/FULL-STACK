const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controller/taskController");

router.post("/", authmiddleware, createTask);
router.get("/", authmiddleware, getTasks);
router.get("/:taskId", authmiddleware, getTaskById);
router.patch("/:taskId", authmiddleware, updateTask);
router.delete("/:taskId", authmiddleware, deleteTask);

module.exports = router;