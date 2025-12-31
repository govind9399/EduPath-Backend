import express from "express"
import { getMyProfile, updateProfile } from "../../controllers/auth/profile.controller.js"
import { upload } from "../../middlewares/auth/profile.middleware.js";
import { verifyToken } from "../../middlewares/auth/auth.middleware.js";

 const router= express.Router();

router.route("/profile").put( verifyToken, upload.single("image"), 
updateProfile)

export default router;
