import React from "react";
import ExerciseList from "../components/ExerciseList";
import "../index.css"; // Make sure global styles apply

const Home = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>🏋️ Fitness Companion App</h1>
        <p>Your personalized exercise & video guide</p>
      </header>

      <main>
        <ExerciseList />
      </main>
    </div>
  );
};

export default Home;
