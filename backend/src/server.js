import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { connectDb } from "./config/db.js";
import { User } from "./models/user.model.js";
const PORT = process.env.PORT || 3000;

await connectDb();
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
