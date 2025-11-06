import React from "react";
import WorkoutDisplay from "./components/WorkoutDisplay";

function App() {
  return (
    <div>
      <h1 className="text-center text-3xl font-bold mt-4">Fitness App 💪</h1>
      <WorkoutDisplay target="chest" />
    </div>
  );
}

export default App;
