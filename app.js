/*import express from "express";
const app = express();
const PORT = 3000;
app.get("/", (req, res) => {
    res.send("Hola d'es d'Express");
});
app.listen(PORT, () => {
    console.log(`Servidor escoltant al port ${PORT}`);
});
*/

import express from "express";
const app = express();
app.use(express.json());
class API {
    constructor() {
        this.users = [
            { id: 1, name: "Anna" },
            { id: 2, name: "Joan" },
        ];
    }
    getUsers() {
        return this.users;
    }
    getUserById(id) {
        return this.users.find((user) => user.id === id);
    }
    createUser(data) {
        const user = {
            id: Date.now(),
            ...data,
        };
        this.users.push(user);
        return user;
    }
    deleteUser(id) {
        const index = this.users.findIndex((user) => user.id === id);
        if (index === -1) return null;
        return this.users.splice(index, 1)[0];
    }
}

const api = new API();

//app.use(express.json());

app.use((req,res,next)=>{
    const header=req.get('x-api-key');
    console.log(header);
    if (header!=='12345'){
        return res.status(403).json({message: 'No es permet el accés'});
    }
    next();
});


app.get("/", (req, res) => {
    res.send("Welcome to the homepage");
});

//app.get("/users", (req, res) => {
 //   res.json(api.getUsers());
//});

app.get("/users", authMiddleware, (req, res) => {
    res.json(api.getUsers());
});

app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = api.getUserById(id);
    if (!user){
        return res.status(400).json({message:"Usuari no existeix"});
    }
    res.json(user);
});

app.post("/users", (req, res) => {
    if (!req.body || typeof req.body !== 'object' || !req.body.name){
        return res.status(400).json({message: "Falta informació"});
    }
    const user = api.createUsers(req.body);

    res.status(201).json({
        message:"user creat",
        user: user
    });

}); 

app.delete('user/:id', (req, res)=>{
    const id = Number(req.params.id);
    const user = api.deleteUser(id);
    if (!user){
        return res.status(404).json({message: 'No existeix el usuari'});
    }
    res.json({
        message: 'Usuari esborrat',
        user:user
    });
});

app.listen(3000, ()=>{
    console.log("en marxa");
});