import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import auth from "../middleware/auth.js";

const router = Router();
router.use(auth);

router.get("/", async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, description = "", priority = "Medium", dueDate = null } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: "Task title is required." });
    if (title.trim().length > 100) return res.status(400).json({ message: "Title cannot exceed 100 characters." });
    if (!["Low", "Medium", "High"].includes(priority)) return res.status(400).json({ message: "Choose a valid priority." });
    const task = await Task.create({ user: req.userId, title: title.trim(), description, priority, dueDate: dueDate || null });
    res.status(201).json({ task });
  } catch (error) { next(error); }
});

router.patch("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const allowed = ["title", "description", "priority", "status", "dueDate"];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    if (updates.title !== undefined && !updates.title.trim()) return res.status(400).json({ message: "Task title cannot be empty." });
    if (updates.priority && !["Low", "Medium", "High"].includes(updates.priority)) return res.status(400).json({ message: "Invalid priority." });
    if (updates.status && !["Pending", "Completed"].includes(updates.status)) return res.status(400).json({ message: "Invalid status." });
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.userId }, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ task });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ message: "Task deleted successfully." });
  } catch (error) { next(error); }
});

export default router;
