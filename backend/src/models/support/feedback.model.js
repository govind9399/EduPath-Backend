// import { feedback } from "../controllers/support.controller";
import mongoose from "mongoose"
const feedbackSchema= new mongoose.Schema(
    {
        email:{
            type: String,
            required:true
        },
        category:{
            type:String,
            required:true
        },
        topic:{
            type:String,
            required:true
        },
        feedback:{
            type:String,
            required:true
        }
    },
    {timestamps:true}
)
// collection or model 
 export const Feedback = mongoose.model("Feedback",feedbackSchema)
