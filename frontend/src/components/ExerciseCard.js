import React, { useEffect, useState } from "react";
import { fetchYouTubeVideos } from "../utils/api";

const ExerciseCard = ({ exercise }) => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const getVideos = async () => {
      try {
        const { data } = await fetchYouTubeVideos(`${exercise.name} workout`);
        setVideos(data.slice(0, 1)); // top 1 video
      } catch (err) {
        console.error(err);
      }
    };
    getVideos();
  }, [exercise.name]);

  return (
    <div className="exercise-card">
      <h3>{exercise.name}</h3>
      <img src={exercise.gifUrl} alt={exercise.name} width="250" />
      {videos.length > 0 && (
        <iframe
          width="300"
          height="200"
          src={`https://www.youtube.com/embed/${videos[0].video.videoId}`}
          title={exercise.name}
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
};

export default ExerciseCard;
