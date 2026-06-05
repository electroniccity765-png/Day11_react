import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addOrUpdateTodo = () => {
    if (!text.trim()) return;

    if (editId !== null) {
      setTodos(
        todos.map((t) =>
          t.id === editId ? { ...t, text, priority } : t
        )
      );
      setEditId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text,
        priority,
        completed: false,
      };
      setTodos([newTodo, ...todos]);
    }

    setText("");
    setPriority("Medium");
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const startEdit = (todo) => {
    setText(todo.text);
    setPriority(todo.priority);
    setEditId(todo.id);
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "Active") return !t.completed;
    if (filter === "Completed") return t.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>To Do System</h1>

      {/* INPUT AREA */}
      <div className="inputBox">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task..."
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button onClick={addOrUpdateTodo}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* FILTERS */}
      <div className="filters">
        {["All", "Active", "Completed"].map((f) => (
          <button key={f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {/* LIST */}
      <ul className="list">
        {filteredTodos.map((todo) => (
          <li
            key={todo.id}
            className={`item ${todo.completed ? "done" : ""}`}
          >
            <div>
              <h3>{todo.text}</h3>
              <span className={`tag ${todo.priority}`}>
                {todo.priority}
              </span>
            </div>

            <div className="actions">
              <button onClick={() => toggleComplete(todo.id)}>
                ✔
              </button>
              <button onClick={() => startEdit(todo)}>✏</button>
              <button onClick={() => deleteTodo(todo.id)}>🗑</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}