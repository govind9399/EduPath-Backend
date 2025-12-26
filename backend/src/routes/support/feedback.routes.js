import express from "express";
// import { feedback } from "../support/feedback.controller.js";
import { feedback } from "../../controllers/support/feedback.controller.js";
const router = express.Router();

// POST /api/feedback
router.route("/feedback").post(feedback)

export default router;
