import Task from '../models/Task.js';

export async function listTasks(req, res) {
  const tasks = await Task.find({ user: req.userId }).sort({ dueDate: 1, createdAt: -1 });
  res.json(tasks);
}

export async function createTask(req, res) {
  const { title, description, dueDate, status } = req.body;
  const task = await Task.create({ user: req.userId, title, description, dueDate, status });
  res.status(201).json(task);
}

export async function updateTask(req, res) {
  const { id } = req.params;
  const updates = req.body;
  const updated = await Task.findOneAndUpdate({ _id: id, user: req.userId }, updates, { new: true });
  if (!updated) return res.status(404).json({ message: 'Task not found' });
  res.json(updated);
}

export async function deleteTask(req, res) {
  const { id } = req.params;
  const deleted = await Task.findOneAndDelete({ _id: id, user: req.userId });
  if (!deleted) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Deleted' });
}


