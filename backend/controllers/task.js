import Task from "../models/Task.js";

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ msg: "Could not fetch tasks" });
  }
};

export const addTask = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ msg: "Task title is required" });
    }

    const task = await Task.create({ title: title.trim(), user: req.user });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ msg: "Could not add task" });
  }
};

export const updateTask = async (req, res) => {
  try {
    console.log(req.params.id);

    const { title, completed } = req.body;
    const updates = {};

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ msg: "Task title cannot be empty" });
      }
      updates.title = title.trim();
    }

    if (completed !== undefined) {
      updates.completed = completed;
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    if (task.user.toString() !== req.user) {
      return res.status(403).json({ msg: "Not allowed to update this task" });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ msg: "Could not update task" });
  }
};

export const delTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user });

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json({ msg: "Task deleted" });
  } catch (error) {
    res.status(500).json({ msg: "Could not delete task" });
  }
};
