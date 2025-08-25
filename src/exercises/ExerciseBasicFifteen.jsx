import "./Notification.css";

export function Notification({ message }) {
  return (
    <div className="notification">
      <div className="notification-content">{message}</div>
    </div>
  );
}
