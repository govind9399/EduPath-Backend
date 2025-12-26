import { Video } from "../models/video.model.js";
import { fetchYouTubeMetadata } from "../services/youtube.service.js";

export const addYouTubeVideo = async (req, res) => {
  try {
    const { videoId } = req.body;

    const exists = await Video.findOne({ videoId });
    if (exists) {
      return res.status(409).json({ message: "Video already exists" });
    }

    const metadata = await fetchYouTubeMetadata(videoId);

    const video = await Video.create(metadata);

    res.status(201).json(video);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
