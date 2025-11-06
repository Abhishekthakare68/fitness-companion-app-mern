import React from "react";
import "../index.css";

const VideoList = ({ videos }) => {
  if (!videos.length) return <p>No videos found.</p>;

  return (
    <div className="card-grid">
      {videos.map((item, i) => {
        const v = item.video;
        if (!v) return null;
        return (
          <a
            key={i}
            href={`https://www.youtube.com/watch?v=${v.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="video-card"
          >
            <img
              src={v.thumbnails?.[0]?.url}
              alt={v.title}
              className="video-thumb"
            />
            <div className="video-info">
              <h4>{v.title}</h4>
              <p>{v.channelName}</p>
            </div>
          </a>
        );
      })}
    </div>
  );
};

export default VideoList;
