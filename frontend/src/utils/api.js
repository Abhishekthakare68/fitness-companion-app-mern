import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const fetchExercises = (target) =>
  API.get(`/exercises${target ? `?target=${target}` : ""}`);

export const fetchYouTubeVideos = (query) =>
  API.get(`/youtube?query=${query}`);
