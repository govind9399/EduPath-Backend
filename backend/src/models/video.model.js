import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    video: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const Video = mongoose.model("Video", videoSchema);
