import express from "express"

const router= express.Router();

//Register
router.get("/register",(req,res)=>{
     res.json({message:"This is register route"});
})
router.post("/register",(req,res)=>{
     console.log(req.body);
     res.json({message:"Got the feedback"});
})

export default router;
