
const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} = require("../controllers/taskController");

// Create Task
router.post("/", createTask);

// Task Summary
router.get("/stats", getTaskStats);

// Get All Tasks
router.get("/", getTasks);

// Get Single Task
router.get("/:id", getTaskById);

// Update Task
router.patch("/:id", updateTask);

// Delete Task
router.delete("/:id", deleteTask);

module.exports = router;
