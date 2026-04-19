import express from "express";
import authMiddleware from "./middleware/auth.js";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
} from "./endpoints/tasks.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(authMiddleware);

app.get("/tasks", getTasks);
app.get("/tasks/:id", getTaskById);
app.post("/tasks", createTask);
app.delete("/tasks/:id", deleteTask);

app.listen(PORT, () => {
  console.log(`Servidor escoltant al port ${PORT}`);
});