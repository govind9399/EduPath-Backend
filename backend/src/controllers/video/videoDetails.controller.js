import { Video } from "../../models/video.model.js";

export const updateVideoDetails = async (req, res) => {
  const { title, description, tags } = req.body;

  const video = await Video.findByIdAndUpdate(
    req.params.id,
    { title, description, tags },
    { new: true }
  );

  res.json({ success: true, video });
};
