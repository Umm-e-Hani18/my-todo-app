import { useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { text: input, completed: false }]);
    setInput("");
  };

  const toggleTodo = (index) => {
    const copy = [...todos];
    copy[index].completed = !copy[index].completed;
    setTodos(copy);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="todo-container">
      <h1>My Tasks ✨</h1>

      <div className="todo-input">
        <input
          placeholder="What’s on your mind?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTodo}>+</button>
      </div>

      <div className="todo-list">
        {todos.map((todo, index) => (
          <TodoItem
            key={index}
            todo={todo}
            toggle={() => toggleTodo(index)}
            remove={() => deleteTodo(index)}
          />
        ))}
      </div>
    </div>
  );
}