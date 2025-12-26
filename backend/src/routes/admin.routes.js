import express from "express";
import {
  adminDashboard,
  getAllUsers,
  getAllVideos,
  deleteUser,
  deleteVideo
} from "../controllers/admin.controller.js";

import { verifyToken } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";

const router = express.Router();

// All admin routes are protected
router.use(verifyToken);
router.use(authorizeRoles("super_admin", "content_admin", "support_admin"));

// Dashboard
router.get("/dashboard", adminDashboard);

// User management
router.get("/users", authorizeRoles("super_admin"), getAllUsers);
router.delete("/users/:id", authorizeRoles("super_admin"), deleteUser);

// Video management
router.get("/videos", authorizeRoles("super_admin", "content_admin"), getAllVideos);
router.delete("/videos/:id", authorizeRoles("super_admin", "content_admin"), deleteVideo);

export default router;
