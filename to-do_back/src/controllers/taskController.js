import { Task } from "../models/index.js";

export const getTasks = async (req, res) => {
  try {
    const { status } = req.query;
    const where = { userId: req.userId };
    if (status) where.status = status;

    const tasks = await Task.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json(tasks);
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!task) return res.status(404).json({ message: "task not found" });
    res.status(200).json(task);
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;
    if (!title) return res.status(400).json({ message: "title is mandatory" });

    const task = await Task.create({
      title,
      description,
      status,
      userId: req.userId,
    });
    res.status(201).json(task);
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId },
    });
    if (!task) return res.status(404).json({ message: "task not found" });

    await task.update({ title, description, status });
    res.status(200).json(task);
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!task) return res.status(404).json({ message: "task not found" });

    await task.destroy();
    res.status(200).json({ message: "task deleted" });
  } catch (e) {
    res.status(500).json({ message: "server error", error: e.message });
  }
};
