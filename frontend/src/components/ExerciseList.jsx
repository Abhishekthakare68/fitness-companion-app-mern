import React from "react";
import "../index.css";

const ExerciseList = ({ exercises }) => {
  if (!exercises.length) return <p>No exercises found.</p>;

  return (
    <div className="card-grid">
      {exercises.map((ex, index) => (
        <div key={index} className="exercise-card">
          <h3>{ex.name}</h3>
          <p><b>Muscle:</b> {ex.muscle}</p>
          <p><b>Equipment:</b> {ex.equipment}</p>
          <p><b>Difficulty:</b> {ex.difficulty}</p>
          <p className="instructions">{ex.instructions}</p>
        </div>
      ))}
    </div>
  );
};

export default ExerciseList;
