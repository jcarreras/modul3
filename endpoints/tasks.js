import api from "../api/task.js";

export const getTasks = (req, res) => {
  res.json(api.getTasks());
};

export const getTaskById = (req, res) => {
  const id = Number(req.params.id);
  const task = api.getTaskById(id);
  if (!task) {
    return res.status(404).json({ message: "Task no trobada" });
  }
  res.json(task);
};

export const createTask = (req, res) => {
  if (!req.body || !req.body.title) {
    return res.status(400).json({ message: "Falta el camp title" });
  }
  const task = api.createTask(req.body);
  res.status(201).json({
    message: "Task creada",
    task,
  });
};

export const deleteTask = (req, res) => {
  const id = Number(req.params.id);
  const deletedTask = api.deleteTask(id);
  if (!deletedTask) {
    return res.status(404).json({ message: "Task no trobada" });
  }
  res.json({
    message: "Task eliminada",
    task: deletedTask,
  });
};