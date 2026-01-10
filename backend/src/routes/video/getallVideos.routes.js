import express from "express";
import { getAllVideos } from "../../controllers/video/getallVideos.controller.js";

const router= express.Router();

router.route("/").get(getAllVideos);

export default router;
