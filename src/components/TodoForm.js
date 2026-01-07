import { useState } from "react";
import "./TodoForm.css";

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onAdd(text);
    setText("");
  };

  return (
    <form className="todoform" onSubmit={submit}>
      <input
        className="todoform-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        maxLength={120}
      />
      <button className="todoform-btn" type="submit">Add</button>
    </form>
  );
}
