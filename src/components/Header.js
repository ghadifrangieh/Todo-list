import "./Header.css";

export default function Header({ onToggleAll, disabled }) {
  return (
    <header className="header">
      <div>
        <h1 className="header-title">To-Do List</h1>
        <p className="header-sub">Saved automatically in Local Storage</p>
      </div>

      <button className="btn-ghost" onClick={onToggleAll} disabled={disabled} type="button">
        Toggle all
      </button>
    </header>
  );
}
