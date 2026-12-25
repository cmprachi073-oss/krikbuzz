import "./notificationpage.css";

function NotificationPage({ onClose }) {
  const notifications = [];

  return (
    <div className="notif-page">
      <div className="notif-top">
        <button className="notif-icon-btn" onClick={onClose} aria-label="Back">
          ←
        </button>
        <h2 className="notif-title">Notifications</h2>
        <button className="notif-mark">Mark all read</button>
      </div>

      <div className="notif-body">
        {notifications.length === 0 ? (
          <div className="notif-empty">
            <div className="notif-empty-icon">🔔</div>
            <p className="notif-empty-title">No notifications yet</p>
            <p className="notif-empty-text">
              Match alerts and updates will appear here
            </p>
          </div>
        ) : (
          notifications.map((item) => (
            <div className="notif-item" key={item.id}>
              <p className="notif-item-title">{item.title}</p>
              <p className="notif-item-text">{item.text}</p>
              <p className="notif-item-time">{item.time}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default NotificationPage;