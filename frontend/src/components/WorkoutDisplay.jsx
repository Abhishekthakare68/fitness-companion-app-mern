import React, { useEffect, useState } from "react";

const WorkoutDisplay = ({ target = "biceps" }) => {
  const [exercises, setExercises] = useState([]);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const exRes = await fetch(`http://localhost:5000/api/exercises?target=${target}`);
      const exData = await exRes.json();
      setExercises(exData);

      const vidRes = await fetch(`http://localhost:5000/api/youtube?query=${target} workout`);
      const vidData = await vidRes.json();
      setVideos(vidData);
    };
    fetchData();
  }, [target]);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Exercises Section */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Exercises for {target}</h2>
        <div className="space-y-4 overflow-y-auto max-h-[80vh] pr-2">
          {exercises.map((ex, idx) => (
            <div key={idx} className="p-4 border rounded-2xl shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold">{ex.name}</h3>
              <p><b>Equipment:</b> {ex.equipment}</p>
              <p><b>Target:</b> {ex.target}</p>
              <p><b>Difficulty:</b> {ex.difficulty}</p>
              <p className="text-sm text-gray-600 mt-2">{ex.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* YouTube Section */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Workout Videos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 overflow-y-auto max-h-[80vh]">
          {videos.map((vid, idx) => {
            const video = vid.video;
            if (!video) return null;
            return (
              <a
                key={idx}
                href={`https://www.youtube.com/watch?v=${video.videoId}`}
                target="_blank"
                rel="noreferrer"
                className="block border rounded-2xl overflow-hidden hover:shadow-md transition"
              >
                <img
                  src={video.thumbnails?.[0]?.url}
                  alt={video.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-2">
                  <h4 className="font-medium text-sm line-clamp-2">{video.title}</h4>
                  <p className="text-xs text-gray-500">{video.channelName}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkoutDisplay;
