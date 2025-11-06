import React, { useState, useEffect } from "react";
import axios from "axios";
import ExerciseList from "../components/ExerciseList";
import VideoList from "../components/VideoList";
import SearchBar from "../components/SearchBar";
import "../index.css";

const Home = () => {
  const [muscle, setMuscle] = useState("biceps");
  const [exercises, setExercises] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [exRes, ytRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/exercises?target=${muscle}`),
        axios.get(`http://localhost:5000/api/youtube?query=${muscle}+workout`),
      ]);

      setExercises(exRes.data);
      setVideos(ytRes.data);
    } catch (error) {
      console.error("Error fetching data:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [muscle]);

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>🏋️ Fitness Companion</h1>
        <p>Find the best exercises and watch related workout videos</p>
      </header>

      <SearchBar onSearch={setMuscle} />

      {loading ? (
        <p className="loading">Fetching workouts...</p>
      ) : (
        <>
          <section className="exercise-section">
            <h2>💪 Exercises for {muscle}</h2>
            <ExerciseList exercises={exercises} />
          </section>

          <section className="video-section">
            <h2>🎥 Workout Videos</h2>
            <VideoList videos={videos} />
          </section>
        </>
      )}
    </div>
  );
};

export default Home;
