import express from "express"
  import { uploadVideo } from "../controllers/video.controller.js";
 import { upload } from "../middlewares/upload.middleware.js";
const router= express.Router();

router.route("/upload-video").post( upload.single("video"), uploadVideo)

export default router;
