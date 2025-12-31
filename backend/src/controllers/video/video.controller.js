 
import { Video } from "../../models/video.model.js";
 
 export const uploadVideo = async (req, res) => {
  try {
    const videoPath = req.file.path;

    const video = await Video.create({
      videoUrl: videoPath,
      // uploadedBy: req.user._id,
    });

   return res.status(201).json({
      success: true,
      videoId: video._id,
    });
  } catch (error) {
    res.status(500).json({ message: "Video upload failed" });
  }
};
