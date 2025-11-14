const express = require("express");


const app = express();
const port = 2005;

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");


let todos = [];


app.get("/", (req, res) => {
    res.render("index", { todos });
});


app.post("/add", (req, res) => {
    const task = req.body.task;
    if (task.trim() !== "") {
        todos.push(task);
    }
    res.redirect("/");
});


app.post("/delete/:id", (req, res) => {
    const id = req.params.id;
    todos.splice(id, 1);
    res.redirect("/");
});


app.get("/edit/:id", (req, res) => {
    const id = req.params.id;
    res.render("edit", { id, task: todos[id] });
});


app.post("/update/:id", (req, res) => {
    const id = req.params.id;
    const updatedTask = req.body.task;
    todos[id] = updatedTask;
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
