import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/lyrics", async (req, res) => {
  const { track, artist } = req.body;

  try {
    const url = `http://api.musixmatch.com/ws/1.1/matcher.lyrics.get?q_track=${encodeURIComponent(
      track
    )}&q_artist=${encodeURIComponent(
      artist
    )}&apikey=${process.env.MUSIXMATCH_API_KEY}`;

    const response = await axios.get(url);
    const data = response.data;

    const lyrics = data?.message?.body?.lyrics?.lyrics_body || null;

    res.json({ lyrics });
  } catch (err) {
    res.json({
      lyrics: null,
      error: "Musixmatch request failed."
    });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Musix backend running.");
});
