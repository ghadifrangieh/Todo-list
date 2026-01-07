import { useEffect, useState } from "react";
import "./TodoItem.css";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  useEffect(() => setDraft(todo.text), [todo.text]);

  const save = () => {
    onEdit(draft);
    setIsEditing(false);
  };

  return (
    <li className={todo.completed ? "todoitem done" : "todoitem"}>
      <label className="check">
        <input type="checkbox" checked={todo.completed} onChange={onToggle} />
        <span className="mark" />
      </label>

      <div className="content">
        {isEditing ? (
          <input
            className="edit"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") {
                setDraft(todo.text);
                setIsEditing(false);
              }
            }}
            autoFocus
          />
        ) : (
          <span className="text" onDoubleClick={() => setIsEditing(true)} title="Double click to edit">
            {todo.text}
          </span>
        )}

        <div className="actions">
          {isEditing ? (
            <>
              <button className="btn-ghost" onClick={save} type="button">Save</button>
              <button className="btn-ghost" onClick={() => { setDraft(todo.text); setIsEditing(false); }} type="button">
                Cancel
              </button>
            </>
          ) : (
            <button className="btn-ghost" onClick={() => setIsEditing(true)} type="button">Edit</button>
          )}

          <button className="btn-ghost dangerText" onClick={onDelete} type="button">Delete</button>
        </div>
      </div>
    </li>
  );
}
