 
 import { uploadThumbnail } from "../../controllers/video/videoThumbnail.controller.js";
import { upload } from "../../middlewares/videos/uploadThumbnail.middleware.js";

import express from "express";

const router= express.Router();

router.route("/:id/thumbnail").put( upload.single("thumbnail"),uploadThumbnail)

export default router;
