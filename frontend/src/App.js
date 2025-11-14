import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState("");

  // Fetch notes
  useEffect(() => {
    axios.get("http://localhost:5000/api/notes")
      .then(res => setNotes(res.data))
      .catch(err => console.log(err));
  }, []);

  // Add new note
  const addNote = () => {
    if (!note.trim()) return;
    axios.post("http://localhost:5000/api/notes", { content: note })
      .then(res => {
        setNotes([...notes, res.data]);
        setNote("");
      })
      .catch(err => console.log(err));
  };

  // Delete note
  const deleteNote = (id) => {
    axios.delete(`http://localhost:5000/api/notes/${id}`)
      .then(() => setNotes(notes.filter(n => n._id !== id)))
      .catch(err => console.log(err));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>📝 SmartNotes</h1>

      <input
        type="text"
        placeholder="Write your note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      />
      <button onClick={addNote}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {notes.map((n) => (
          <li key={n._id} style={{ margin: "10px 0" }}>
            {n.content}
            <button onClick={() => deleteNote(n._id)} style={{ marginLeft: "10px" }}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
