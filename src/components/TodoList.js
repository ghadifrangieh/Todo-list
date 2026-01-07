import "./TodoList.css";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  return (
    <ul className="todolist">
      {todos.length === 0 ? (
        <li className="todolist-empty">No tasks here 👌</li>
      ) : (
        todos.map((t) => (
          <TodoItem
            key={t.id}
            todo={t}
            onToggle={() => onToggle(t.id)}
            onDelete={() => onDelete(t.id)}
            onEdit={(val) => onEdit(t.id, val)}
          />
        ))
      )}
    </ul>
  );
}
