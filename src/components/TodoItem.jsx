export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li className="todo-item">
      <span
        onClick={() => toggleTodo(todo.id)}
        className={todo.done ? "done" : ""}
      >
        {todo.title}
      </span>

      <button onClick={() => deleteTodo(todo.id)}>Hapus</button>
    </li>
  );
}
