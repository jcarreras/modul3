import express from "express";

const app = express();
app.use(express.json());

class API {
    constructor() {
        this.tasks = [
            { id: 1, title: "Menjar", completed: false },
            { id: 2, title: "Sopar", completed: false},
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
            ...data,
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

const authMiddleware = (req, res, next) => {
    const apiKey = req.get("x-api-key");
    if (apiKey !== "12345") {
        return res.status(403).json({ message: "No autoritzat" });
    }
    next();
}


app.get("/", (req, res) => {
    res.send("Benvinguts a la web senzilla de l'app2");
});

app.get("/tasks", (req, res) => {
    res.json(api.getTasks());
});

app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = api.getTaskById(id);
    if (!task){
        return res.status(404).json({message:"Tasca no existeix"});
    }
    res.json(task);
});


app.post("/tasks", (req, res) => {
    if (!req.body || typeof req.body !== 'object' || !req.body.title){
        return res.status(400).json({message: "Falta informació"});
    }
    const task = api.createTask(req.body);

    res.status(201).json({
        message:"Tasca creada",
        task: task,
    });

}); 

app.delete('tasks/:id', (req, res)=> {
    const id = Number(req.params.id);
    const dtask = api.deleteTask(id);
    if (!dtask){
        return res.status(404).json({message: 'No existeix la tasca'});
    }
    res.json({
        message: 'Tasca esborrada',
        task:dtask,
    });
});


app.listen(3000, ()=>{
    console.log("en marxa app2");
});