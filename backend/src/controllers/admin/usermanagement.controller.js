import { User } from "../../models/user.model.js";

 export const getAllusersData= async(req,res)=>{
      try{
        const users= await User.find({'role':{$ne:'admin'}},{'username':1,email:1,role:1,_id:0});
        const totalUsers= await User.countDocuments({'role':{$ne:'admin'}});
        // console.log(users);
        res.status(200).json({
            success:true,
            users,
            totalUsers
        })
      }catch(error){
        res.status(500).json({
            success:false,
         
        })
      }
 }
