
import mongoose from "mongoose";

const reportIssueSchema= new mongoose.Schema(
    {
        email:{
            type:String,
            required:true
        },
        type:{
            type:String,
            required:true
        },
        title:{
            type:String,
            required:true
        },
        description:{
            type:String,
            required:true
        },
        photo:{
             type:String,
             required:true
        }
    },
    {timestamps:true}
)

export const Report = mongoose.model("Report",reportIssueSchema);
