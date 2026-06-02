import React, { Component } from "react";
import "./App.css";
import avatar from "./assets/avatar.jpg";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isOnline: true,
      darkMode: false,
      likes: 0
    };

    this.student = {
      id: "HE191839",
      name: "Nguyen Huu Hung",
      className: "DE333",
      major: "Software Engineering",
      hobbies: ["Gaming", "Music", "Gym", "Sleeping"]
    };
  }

  toggleStatus = () => {
    this.setState({ isOnline: !this.state.isOnline });
  };

  toggleDarkMode = () => {
    this.setState({ darkMode: !this.state.darkMode });
  };

  increaseLike = () => {
    this.setState({ likes: this.state.likes + 1 });
  };

  render() {
    const { isOnline, darkMode, likes } = this.state;
    const student = this.student;

    return (
      <div className={darkMode ? "app dark" : "app"}>
        <div className="card">
          <img src={avatar} alt="avatar" className="avatar" />

          <h1>{student.name}</h1>

          <p><strong>Student ID:</strong> {student.id}</p>
          <p><strong>Class:</strong> {student.className}</p>
          <p><strong>Major:</strong> {student.major}</p>

          <div>
            <h3>Hobbies</h3>
            <ul>
              {student.hobbies.map((hobby, index) => (
                <li key={index}>{hobby}</li>
              ))}
            </ul>
          </div>

          <h3>
            Status:
            {isOnline ? (
              <span className="online"> Online</span>
            ) : (
              <span className="offline"> Offline</span>
            )}
          </h3>

          <button onClick={this.toggleStatus}>
            Change Status
          </button>

          <button onClick={this.toggleDarkMode}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          <div className="like-section">
            <h3>Total Likes: {likes}</h3>

            <button onClick={this.increaseLike}>
              Like
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default App;