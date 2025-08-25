import { useEffect, useState } from "react";
import "./App.css";
import { ExerciseBasicEleven } from "./exercises/ExerciseBasicEleven";
import { Notification } from "./states/Notification";
import { ExerciseBasicFour } from "./exercises/ExerciseBasicFour";
import { Website } from "./exercises/ExerciseBasicNine";
import { ExerciseBasicSeventeen } from "./exercises/ExerciseBasicSeventeen";
import { ExerciseBasicSixteen } from "./exercises/ExerciseBasicSixteen";
import { ExerciseBasicTen } from "./exercises/ExerciseBasicTen";
import { ExerciseBasicTwo } from "./exercises/ExerciseBasicTwo";

function Exercises() {
  return (
    <>
      <ExerciseBasicTwo />
      <ExerciseBasicFour />
      <Website />
      <ExerciseBasicTen />
      <ExerciseBasicEleven numbers={[9, 4, 1, 6, 8, 4, 5, 3]} />
      <Notification message="Ett fel uppstod!" />
      <Notification message="Success!" />
      <Notification message="Grattis!" />
      <ExerciseBasicSixteen />
      <ExerciseBasicSeventeen />
    </>
  );
}

/*function App() {
  const [notification, setNotification] = useState({
    id: 0,
    show: false,
    message: "",
    type: "",
  });

  const closeNotification = () => {
    setNotification({
      id: 0,
      show: false,
      message: "",
      type: "",
    });
  };

  const sendInfo = () => {
    const random = Math.random();
    setNotification({
      id: random,
      show: true,
      message: "Visar info!",
      type: "info",
    });

    // Capturing
    setTimeout(() => {
      setNotification((current) => {
        if (current.id === random) {
          return {
            id: 0,
            show: false,
            message: "",
            type: "",
          };
        } else {
          return current;
        }
      });
    }, 5000);
  };

  return (
    <>
      <button onClick={sendInfo}>Info</button>
      <div id="notifications">
        {notification.show && (
          <Notification
            message={notification.message}
            close={closeNotification}
          />
        )}
      </div>
    </>
  );
}*/

function App() {
  const [notifications, setNotifications] = useState([]);

  const fetchData = () => {
    alert("Fetch data!");
  };

  useEffect(() => {
    fetchData();
  }, []);

  const extendNotification = (notification) => {
    clearTimeout(notification.timeoutId);

    const timeoutId = setTimeout(() => {
      closeNotification(notification);
    }, 5000);

    setNotifications((current) =>
      current.map((all) => {
        if (all.id === notification.id) {
          return { ...all, timeoutId: timeoutId };
        } else {
          return all;
        }
      })
    );
  };

  const closeNotification = (notification) => {
    setNotifications((current) =>
      current.filter((all) => all.id !== notification.id)
    );
  };

  const addNotification = (notification) => {
    notification.timeoutId = setTimeout(() => {
      closeNotification(notification);
    }, 5000);

    setNotifications((current) => [...current, notification]);
  };

  const sendInfo = () => {
    const notification = {
      id: Math.random(),
      message: "Visar info!",
      type: "info",
    };

    addNotification(notification);
  };

  const sendWarning = () => {
    const notification = {
      id: Math.random(),
      message: "Visar varning!",
      type: "warn",
    };

    addNotification(notification);
  };

  const sendError = () => {
    const notification = {
      id: Math.random(),
      message: "Visar fel!",
      type: "error",
    };

    addNotification(notification);
  };

  const sendSuccess = () => {
    const notification = {
      id: Math.random(),
      message: "Visar success!",
      type: "success",
    };

    addNotification(notification);
  };

  return (
    <>
      <button onClick={sendInfo}>Info</button>
      <button onClick={sendWarning}>Warning</button>
      <button onClick={sendError}>Error</button>
      <button onClick={sendSuccess}>Success</button>
      <div id="notifications">
        {notifications.map((notification) => (
          <Notification
            key={notification.id}
            message={notification.message}
            type={notification.type}
            close={() => closeNotification(notification)}
            extend={() => extendNotification(notification)}
          />
        ))}
      </div>
    </>
  );
}

export default App;
