import { useEffect } from "react";
import "./Notification.css";

export function Notification({ message, close, type, extend }) {
  useEffect(() => {
    console.log("Ny notification!");

    return () => {
      console.log("Notification borttagen!");
    };
  }, []);

  return (
    <div className={"notification " + type}>
      <button onClick={close}>Close</button>
      <button onClick={extend}>Extend</button>
      <div className="notification-content">{message}</div>
    </div>
  );
}
