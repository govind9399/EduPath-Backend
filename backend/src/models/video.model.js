import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    /* ================= FILES ================= */
    videoUrl: {
      type: String,
      required: true, // required at upload step
    },

    thumbnailUrl: {
      type: String,
      default: null, // uploaded later
    },

    /* ================= METADATA ================= */
    title: {
      type: String,
      trim: true,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    duration: {
      type: String,
      default: "",
    },

    tags: {
      type: [String],
      default: [],
    },

    /* ================= RELATIONS ================= */
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false, // 👈 IMPORTANT (avoids 500 error)
    },

    /* ================= STATUS ================= */
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    /* ================= ANALYTICS ================= */
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Video = mongoose.model("Video", videoSchema);
