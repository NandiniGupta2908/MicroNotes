import { useState, useEffect } from "react";
import "./App.css";
 
function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
 
  // TODO 3: on page load, fetch all notes from GET /api/notes
  // hint: use useEffect + async/await, same pattern as warmup.js A5
  useEffect(() => {
    fetch("http://localhost:5000/api/notes", 
      {method : "GET"}
    )
    .then(res => res.json())
    .then(data => setNotes(data));
  }, []);
 
  // TODO 4: send a POST request with { title, content }, then update the list
  const handleAddNote = async () => {
    const res = await fetch("http://localhost:5000/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  });
  const newNote = await res.json();
  setNotes([...notes, newNote]);
  setTitle("");
  setContent("")
  };
  //for handling deletion
  const handleDelete = async (id) => {
  await fetch(`http://localhost:5000/api/notes/${id}`, {
    method: "DELETE"
  });

  setNotes(notes.filter(note => note.id !== id));
};
 
  return (
  <div className="app">

    <div className="container">

      <h1>MicroNotes</h1>

      <div className="form">

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />

        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Content"
        />

        <button onClick={handleAddNote}>
          Add Note
        </button>

      </div>

      <ul className="notes">
        {notes.map((note) => (
          <li className="note" key={note.id}>

    <strong>{note.title}</strong>

    <p>{note.content}</p>

    <small>{note.createdAt}</small>

    <br />

    <button
        className="delete"
        onClick={() => handleDelete(note.id)}
    >
        Delete
    </button>

</li>
        ))}
      </ul>

    </div>

  </div>
);

}
 
export default App;