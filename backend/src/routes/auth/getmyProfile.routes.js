import express from "express"
import { verifyToken } from "../../middlewares/auth/auth.middleware.js"
import { getMyProfile } from "../../controllers/auth/profile.controller.js"

const router= express.Router()

 router.route("/me").get(verifyToken,getMyProfile);

 export default router;
