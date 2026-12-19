function Header({ isDarkMode, toggleTheme }) {
  return (
    <header className="header">

      <div className="logo">
        <div className="logo-icon">
          ✓
        </div>

        <span>
          TaskFlow
        </span>
      </div>

      <div className="header-actions">
        <div className="header-badge">
          React Todo
        </div>

        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
          aria-pressed={isDarkMode}
        >
          <span aria-hidden="true">{isDarkMode ? "☀" : "☾"}</span>
          {isDarkMode ? "Light mode" : "Dark mode"}
        </button>
      </div>

    </header>
  );
}

export default Header;