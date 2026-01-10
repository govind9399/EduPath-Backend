import { User } from "../../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

/* ================= REGISTER ================= */
export const register = async (req, res) => {
  try {
     console.log(req.body);
    const { username, email, password ,role} = req.body;
    // 1. Validate input
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Username, email, and password are required",
      });
    }
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters long",
      });
    }
     // 2. Check if user already exists (email OR username)
    const userExist = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (userExist) {
      return res.status(400).json({
        message: "User with this email or username already exists",
      });
    }
    // 4. Create user
    const user = await User.insertOne({
      username,
      email,
      password,
      role,
      isAdmin: false,
    });

    // 5. Ensure JWT secret exists
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT secret not configured",
      });
    }

    // 6. Generate JWT
    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
        isAdmin: user.isAdmin,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
  
    // 7. Send response
    res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        isAdmin: user.isAdmin,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
