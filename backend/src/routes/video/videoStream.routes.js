import express from "express";
// import { streamVideo } from "../../controllers/video/videoStream.controller.js";
import { streamVideo } from "../../controllers/video/videoStream.controller.js";

const router = express.Router();

// ✅ REGEX ROUTE — works with ALL routers
router.get(/^\/(.+)/, streamVideo);

export default router;
