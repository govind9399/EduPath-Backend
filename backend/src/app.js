import express from "express";
import cors from "cors";
import path from "path";

import registerRoutes from "./routes/auth/register.routes.js";
import loginRoutes from "./routes/auth/login.routes.js";
import profileRoutes from "./routes/auth/profile.routes.js";
import getProfileRoutes from "./routes/auth/getmyProfile.routes.js"

import feedbackRoutes from "./routes/support/feedback.routes.js";
import reportRoutes from "./routes/support/reportIssue.routes.js";

import videoRoutes from "./routes/video/video.routes.js";
import videoDetailsRoutes from "./routes/video/videoDetails.routes.js";
import thumbnailRoutes from "./routes/video/uploadThumbnail.routes.js";
import getallVideosRoutes  from "./routes/video/getallVideos.routes.js"
import videoStreamRoutes from "./routes/video/videoStream.routes.js";

import adminRoutes from "./routes/admin.routes.js"
const app = express();

app.use(
  cors({
    origin:
    ["http://localhost:5173",
    "https://edu-path-frontend-git-main-govind-patel-s-projects.vercel.app"
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
/* ================= ROUTES ================= */
// auth routes
app.use("/api/auth", registerRoutes);
app.use("/api/auth", loginRoutes);
app.use("/api/auth", profileRoutes);
app.use("/api/auth", getProfileRoutes);


app.use("/api/support", feedbackRoutes);
app.use("/api/report", reportRoutes);

/**
 * Video related routes
 */
app.use("/api/video", videoRoutes);
app.use("/api/video", videoDetailsRoutes);
app.use("/api/video", thumbnailRoutes);
app.use("/api/videos",getallVideosRoutes)
app.use("/stream", videoStreamRoutes);

app.use("/admin",adminRoutes);
// app.use("/admin",adminRoutes)
export default app;
