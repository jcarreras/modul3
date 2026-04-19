class API {
  constructor() {
    this.tasks = [
      { id: 1, title: "Preparar entrega", delivered: false },
      { id: 2, title: "Enviar documentacio", delivered: true },
    ];
  }

  getTasks() {
    return this.tasks;
  }

  getTaskById(id) {
    return this.tasks.find((task) => task.id === id);
  }

  createTask(data) {
    const task = {
      id: Date.now(),
      title: data.title,
      delivered: typeof data.delivered === "boolean" ? data.delivered : false,
    };

    this.tasks.push(task);
    return task;
  }

  deleteTask(id) {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) return null;
    return this.tasks.splice(index, 1)[0];
  }
}

const api = new API();
export default api;

