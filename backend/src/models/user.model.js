import mongoose from "mongoose";
import bcrypt from "bcrypt"
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: ["student", "admin", "educator"],
      default: "student",
      required:true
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
