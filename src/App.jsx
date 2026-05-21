import "./App.css";
import { useState } from "react";
import avatar from "./assets/avatar.jpg";

function App() {
  const student = {
    id: "HE191839",
    name: "Nguyen Huu Hung",
    className: "DE333",
    major: "Software Engineering",
    hobbies: ["Gaming", "Music", "Gym", "Sleeping"]
  };

  
  const [isOnline, setIsOnline] = useState(true);

  
  const [darkMode, setDarkMode] = useState(false);

  
  const [likes, setLikes] = useState(0);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="card">
        <img src={avatar} alt="avatar" className="avatar" />

        <h1>{student.name}</h1>

        <p>
          <strong>Student ID:</strong> {student.id}
        </p>

        <p>
          <strong>Class:</strong> {student.className}
        </p>

        <p>
          <strong>Major:</strong> {student.major}
        </p>

        {/* hobby list */}
        <div>
          <h3>Hobbies</h3>

          <ul>
            {student.hobbies.map((hobby, index) => (
              <li key={index}>{hobby}</li>
            ))}
          </ul>
        </div>

        {/* status */}
        <h3>
          Status:
          {isOnline ? (
            <span className="online"> Online</span>
          ) : (
            <span className="offline"> Offline</span>
          )}
        </h3>

        <button onClick={() => setIsOnline(!isOnline)}>
          Change Status
        </button>

        {/* dark mode */}
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        {/* like */}
        <div className="like-section">
          <h3>Total Likes: {likes}</h3>

          <button onClick={() => setLikes(likes + 1)}>
            Like 
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;