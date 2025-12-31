import mongoose from "mongoose";
import bcrypt from "bcrypt"

const userSchema = new mongoose.Schema(
  {
    // ===== AUTH DATA =====
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: ["student", "educator", "admin"],
      default: "student",
    },

    // ===== PROFILE DATA =====
    username: {
      type: String,
      trim: true,
    },
    firstname: {
      type: String,
      trim: true,
    },
    lastname: {
      type: String,
      trim: true,
    },
    pictureUrl: {
      type: String,
      default: null,
    },
    tags: {
      type: [String],
      default: [],
    },

    // ===== FLOW CONTROL =====
    isProfileCompleted: {
      type: Boolean,
      default: false,
    },

    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

 
// secure the password with the bcrypt
 userSchema.pre("save", async function(next){
    const user=this;
    if(!user.isModified("password")){
       next();
    }
    try{
      const saltRound = await bcrypt.genSalt(10);
      const hash_password= await bcrypt.hash(user.password, saltRound)
      user.password = hash_password;
    }catch(error){
      next(error);
    }
 })

// model or collection
export const User = mongoose.model("User", userSchema);
