// src/App.js
import { useEffect, useMemo, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import FilterBar from "./components/FilterBar";
import TodoList from "./components/TodoList";

const STORAGE_KEY = "todos_v1";

function uid() {
  return (
    crypto?.randomUUID?.() ||
    String(Date.now()) + Math.random().toString(16).slice(2)
  );
}

export default function App() {
  // ✅ BEST FIX: Load from localStorage inside useState (no load useEffect)
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all"); // all | active | completed

  // ✅ Save whenever todos change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (err) {
      console.error("LocalStorage save failed:", err);
    }
  }, [todos]);

  const leftCount = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  // Actions
  const addTodo = (text) => {
    const value = text.trim();
    if (!value) return;

    setTodos((prev) => [
      { id: uid(), text: value, completed: false, createdAt: Date.now() },
      ...prev,
    ]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id, newText) => {
    const value = newText.trim();
    if (!value) return;

    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: value } : t))
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const toggleAll = () => {
    const allDone = todos.length > 0 && todos.every((t) => t.completed);
    setTodos((prev) => prev.map((t) => ({ ...t, completed: !allDone })));
  };

  return (
    <div className="page">
      <div className="card">
        <Header onToggleAll={toggleAll} disabled={todos.length === 0} />

        <TodoForm onAdd={addTodo} />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
          leftCount={leftCount}
          onClearCompleted={clearCompleted}
        />

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        <footer className="app-footer">
          <small>
           © {new Date().getFullYear()} Ghadi Frangieh.
          </small>
        </footer>
      </div>
    </div>
  );
}
