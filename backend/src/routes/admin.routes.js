 import { getAllusers } from "../controllers/admin/dashboard.controller.js";
 import { getAllusersData } from "../controllers/admin/usermanagement.controller.js";
import express from "express"

const router= express.Router()

router.route('/dashboard').get(getAllusers)
router.route('/management').get(getAllusersData);

export default router;
