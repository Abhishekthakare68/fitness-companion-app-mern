import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// ✅ Exercise API
app.get("/api/exercises", async (req, res) => {
  const target = req.query.target || "biceps"; // default if none given

  try {
    const response = await axios.get(
      `https://exercisedb.p.rapidapi.com/exercises/target/${target}`,
      {
        headers: {
          "x-rapidapi-host": "exercisedb.p.rapidapi.com",
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error(
      "Error fetching exercises:",
      error.response?.status,
      error.response?.data || error.message
    );
    res.status(500).json({ message: "Error fetching exercises" });
  }
});

// ✅ YouTube API
app.get("/api/youtube", async (req, res) => {
  const query = req.query.query || "biceps workout";

  try {
    const response = await axios.get(
      "https://youtube-search-and-download.p.rapidapi.com/search",
      {
        params: { query },
        headers: {
          "x-rapidapi-host": "youtube-search-and-download.p.rapidapi.com",
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
        },
      }
    );

    res.json(response.data.contents);
  } catch (error) {
    console.error(
      "Error fetching videos:",
      error.response?.status,
      error.response?.data || error.message
    );
    res.status(500).json({ message: "Error fetching videos" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
