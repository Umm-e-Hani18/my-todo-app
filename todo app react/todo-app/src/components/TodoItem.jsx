export default function TodoItem({ todo, toggle, remove }) {
  return (
    <div
      className={`todo-item ${todo.completed ? "completed" : ""}`}
      onClick={toggle}
    >
      <span>{todo.text}</span>
      <button onClick={remove}>🗑</button>
    </div>
  );
}