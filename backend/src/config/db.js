import mongoose from "mongoose";

export const connectDb = async () => {
  const URI = process.env.MONGO_URI;

  if (!URI) {
    console.error("MONGO_URI is undefined. Check your .env file.");
    process.exit(1);
  }

  try {
    await mongoose.connect(URI);
    console.log("Connection successful to DB");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};
