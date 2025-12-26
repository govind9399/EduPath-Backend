import express from "express"
import { register, login } from "../controllers/auth.controller.js";

const router= express.Router();

//Register
// router.route("/register").get( register)

router.route("/register").post(register)
router.route("/login").post(login)
 export default router;
