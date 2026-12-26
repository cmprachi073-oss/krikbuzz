import "./menudrawer.css";

function MenuDrawer({ onClose, onFunChat, user, onLogout, onLogin }) {
  return (
    <div className="menu-overlay" onClick={onClose}>
      <aside className="menu-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="menu-head">
          <div className="menu-avatar">👤</div>
          <div className="menu-user">
            <p className="menu-name">{user ? user : "Guest User"}</p>
            <p className="menu-sub">{user ? "Logged in" : "Krikbuzz Fan"}</p>
          </div>
          <button className="menu-close" onClick={onClose}>✕</button>
        </div>

        <nav className="menu-list">
          <button className="menu-item" onClick={onFunChat}>
            <span>💬</span> Fan Chat
          </button>
          <button className="menu-item">
            <span>🕘</span> History
          </button>
          <button className="menu-item">
            <span>👤</span> Profile
          </button>
        </nav>

        {user ? (
          <button className="menu-logout" onClick={onLogout}>
            <span>🚪</span> Log Out
          </button>
        ) : (
          <button className="menu-logout" onClick={onLogin}>
            <span>🔑</span> Log In
          </button>
        )}
      </aside>
    </div>
  );
}

export default MenuDrawer;