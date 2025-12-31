import express from "express"
import { register} from "../../controllers/auth/register.controller.js";

 const router= express.Router();

//Register
// router.route("/register").get( register)

router.route("/register").post(register)

 export default router;
