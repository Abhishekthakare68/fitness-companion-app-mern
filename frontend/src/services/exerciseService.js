import axios from "axios";

const API_URL = "/api/exercises";

export const fetchExercises = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
