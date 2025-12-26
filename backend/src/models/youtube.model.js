import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    videoId: {
      type: String,
      required: true,
      unique: true,
    },
    title: String,
    description: String,
    thumbnail: String,
    duration: String,
    channelId: String,
    channelTitle: String,
    tags: [String],
    categoryId: String,
    publishedAt: Date,
    viewCount: Number,
    likeCount: Number,
    commentCount: Number,
    embedUrl: String,
    source: {
      type: String,
      enum: ["youtube", "upload"],
      default: "youtube",
    },
  },
  { timestamps: true }
);

export const Video = mongoose.model("Video", videoSchema);
