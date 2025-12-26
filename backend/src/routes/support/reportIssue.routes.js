import express from "express";
import { upload } from "../../middlewares/support/reportIssues.middlewares.js";
 import { report } from "../../controllers/support/reportIssue.controller.js";
const router = express.Router();

 router.route("/report-issues").post( upload.single("image"), report)

export default router;
