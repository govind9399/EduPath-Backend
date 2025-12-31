
import express from "express"
import { updateVideoDetails } from "../../controllers/video/videoDetails.controller.js"

const router= express.Router();

router.route("/:id/details").put(updateVideoDetails);

export default router;
