import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const getExercises = async (req, res) => {
  try {
    const { target } = req.query;
    const endpoint = target
      ? `https://exercisedb.p.rapidapi.com/exercises/target/${target}`
      : "https://exercisedb.p.rapidapi.com/exercises";

    const options = {
      method: "GET",
      url: endpoint,
      headers: {
        "X-RapidAPI-Key": process.env.RAPID_API_KEY,
        "X-RapidAPI-Host": "exercisedb.p.rapidapi.com",
      },
    };

    const response = await axios.request(options);
    res.json(response.data);
  } catch (error) {
    console.error("Error fetching exercises:", error.response?.status, error.response?.data);
    res
      .status(error.response?.status || 500)
      .json({ message: "Failed to fetch exercises", details: error.message });
  }
};
