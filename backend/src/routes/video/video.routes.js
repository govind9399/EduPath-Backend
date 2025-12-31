import express from "express"
  // import { uploadVideo } from "../controllers/video/video.controller.js";
  import { uploadVideo } from "../../controllers/video/video.controller.js";
 import { upload } from "../../middlewares/videos/uploadVideo.middleware.js";
const router= express.Router();

router.route("/upload").post( upload.single("video"), uploadVideo)


export default router;
