const express = require("express");
const cors = require("cors");
 
const app = express();
app.use(cors());
app.use(express.json());
let notes = [];
let nextId = 1;
 
app.get("/api/notes", (req, res) => {
  res.json(notes);
});
 
app.post("/api/notes", (req, res) => {
  const newNote = { id: nextId++, title: req.body.title, content: req.body.content, createdAt: new Date() };
  notes.push(newNote);
  res.status(201).json(newNote);
});

//for delete 
app.delete("/api/notes/:id", (req, res) => {
    const id = Number(req.params.id);

    notes = notes.filter(note => note.id !== id);

    res.json({ message: "Note deleted successfully" });
});
 
app.listen(5000, () => console.log("Server running on port http://localhost:5000/api/notes"));