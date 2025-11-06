import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

router.get("/", async (req, res) => {
  const { query } = req.query; // e.g., "biceps workout"

  try {
    const response = await axios.get(
      "https://youtube-search-and-download.p.rapidapi.com/search",
      {
        params: { query },
        headers: {
          "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
          "X-RapidAPI-Host": "youtube-search-and-download.p.rapidapi.com",
        },
      }
    );

    res.json(response.data.contents);
  } catch (error) {
    console.error("Error fetching YouTube videos:", error.message);
    res.status(500).json({ message: "Failed to fetch videos" });
  }
});

export default router;
