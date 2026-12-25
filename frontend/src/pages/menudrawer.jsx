import "./menudrawer.css";

function MenuDrawer({ onClose, onFunChat }) {
  return (
    <div className="menu-overlay" onClick={onClose}>
      <aside className="menu-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="menu-head">
          <div className="menu-avatar">👤</div>
          <div className="menu-user">
            <p className="menu-name">Guest User</p>
            <p className="menu-sub">Krikbuzz Fan</p>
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

        <button className="menu-logout">
          <span>🚪</span> Log Out
        </button>
      </aside>
    </div>
  );
}

export default MenuDrawer;