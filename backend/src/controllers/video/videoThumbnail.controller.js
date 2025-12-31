 import { Video } from "../../models/video.model.js";
//  import { upload } from "../../middlewares/upload.middleware.js";
 export const uploadThumbnail = async (req, res) => {
  const thumbnailPath = req.file.path;

  const video = await Video.findByIdAndUpdate(
    req.params.id,
    { thumbnailUrl: thumbnailPath },
    { new: true }
  );

  res.json({ success: true, video });
};
