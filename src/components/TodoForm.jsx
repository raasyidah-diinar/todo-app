import { useState } from "react";

export default function TodoForm({ addTodo }) {
  const [input, setInput] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addTodo(input);
    setInput("");
  };

  return (
    <form onSubmit={submit} className="todo-form">
      <input
        type="text"
        placeholder="Tambah todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Tambah</button>
    </form>
  );
}
