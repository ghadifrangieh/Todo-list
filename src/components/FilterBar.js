import "./FilterBar.css";

export default function FilterBar({ filter, setFilter, leftCount, onClearCompleted }) {
  return (
    <div className="toolbar">
      <div className="filters">
        <button className={filter === "all" ? "filter-btn active" : "filter-btn"} onClick={() => setFilter("all")} type="button">
          All
        </button>
        <button className={filter === "active" ? "filter-btn active" : "filter-btn"} onClick={() => setFilter("active")} type="button">
          Active
        </button>
        <button className={filter === "completed" ? "filter-btn active" : "filter-btn"} onClick={() => setFilter("completed")} type="button">
          Completed
        </button>
      </div>

      <div className="meta">
        <span className="left">{leftCount} left</span>
        <button className="btn-danger" type="button" onClick={onClearCompleted}>
          Clear completed
        </button>
      </div>
    </div>
  );
}
