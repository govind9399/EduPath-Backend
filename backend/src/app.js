import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import feedbackRoutes from"./routes/support/feedback.routes.js";
import reportRoutes from "./routes/support/reportIssue.routes.js"
import videoRoutes from "./routes/video.routes.js"
const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/support", feedbackRoutes)
app.use("/api/report",reportRoutes )
app.use("/api/video",videoRoutes)
export default app;
