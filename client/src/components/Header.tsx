type HeaderProps = {
  onRefresh?: () => void;
};

// Top bar — student UI (menu, search, icons, profile)
function Header({ onRefresh }: HeaderProps) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <button type="button" className="icon-btn" aria-label="Menu">
            ☰
          </button>

          <div className="brand-block">
            <span className="brand-mark">S</span>
            <div className="brand-text">
              <span className="brand">SiteDash</span>
              <span className="brand-tag">Construction</span>
            </div>
          </div>

          <div className="search-box">
            <span aria-hidden="true">🔍</span>
            <input type="text" placeholder="Search sites, tasks..." />
            <span className="search-shortcut">Ctrl + K</span>
          </div>
        </div>

        <div className="topbar-right">
          <button
            type="button"
            className="icon-btn"
            aria-label="Refresh"
            title="Refresh data"
            onClick={onRefresh}
          >
            ↻
          </button>

          <div className="bell-wrap">
            <button type="button" className="icon-btn" aria-label="Notifications">
              🔔
            </button>
            <span className="bell-badge">4</span>
          </div>

          <div className="profile">
            <div className="avatar">M</div>
            <div className="profile-text">
              <span className="profile-name">Meya</span>
              <span className="profile-role">Site manager</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
