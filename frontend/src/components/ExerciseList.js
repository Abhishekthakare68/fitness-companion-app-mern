import React, { useEffect, useState } from "react";
import { fetchExercises } from "../utils/api";
import ExerciseCard from "./ExerciseCard";

const ExerciseList = () => {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await fetchExercises("biceps");
        setExercises(data);
      } catch (err) {
        console.error("Error fetching exercises:", err);
      }
    };
    getData();
  }, []);

  return (
    <div>
      <h2>Biceps Exercises 💪</h2>
      <div className="exercise-grid">
        {exercises.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} />
        ))}
      </div>
    </div>
  );
};

export default ExerciseList;
