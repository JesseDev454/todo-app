import { useState, useEffect } from "react";
import api from "./api/axiosClient";
import type { Todo } from "./types/Todo";
import "./App.css";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  // Fetch all todos
  const fetchTodos = async () => {
    const response = await api.get("/todos");
    setTodos(response.data);
  };

  // Create a new todo
  const addTodo = async () => {
    if (!title.trim()) return;
    const response = await api.post("/todos", { title });
    setTodos([...todos, response.data]);
    setTitle("");
  };

  // Toggle complete
  const toggleTodo = async (id: number) => {
    try {
      const response = await api.patch(`/todos/${id}/complete`);
      setTodos(
        todos.map((todo) => (todo.id === id ? response.data : todo))
      );
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  // Delete
  const deleteTodo = async (id: number) => {
    await api.delete(`/todos/${id}`);
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="app-container">
      <div className="todo-container">
        <h1 className="todo-title">✨ Todo List ✨</h1>

        <div className="input-container">
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button className="add-button" onClick={addTodo}>
            ➕ Add Todo
          </button>
        </div>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <div className="todo-content">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="todo-checkbox"
                />
                <span
                  className={`todo-text ${todo.completed ? 'completed' : ''}`}
                >
                  {todo.title}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="delete-button"
              >
                🗑️ Delete
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            color: '#888', 
            fontStyle: 'italic',
            marginTop: '40px',
            fontSize: '18px'
          }}>
            No todos yet. Add one above! 🚀
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
