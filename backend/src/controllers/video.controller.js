 
import { Video } from "../models/video.model.js";

export const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No video file uploaded",
      });
    }

    const videoPath = req.file.path;

    const newVideo = new Video({
      video: videoPath,
    });

    await newVideo.save();

    return res.status(201).json({
      success: true,
      message: "Video uploaded successfully",
      videoId: newVideo._id,
      videoPath,
    });

  } catch (error) {
    console.error("Video upload error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during video upload",
    });
  }
};
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 

// export const getAllVideos = async (req,res)=>{
    //   try{
    //   const videos= (await Video.find()).toSorted({createdAt: -1}).select("-__v");
    //   res.status(200).json({
        //   success:true,
        //   count:videos.length, videos,
    //   })
    //   } catch(error){
    //    console.error("Fetch videos error:", error);
    //    res.status(500).json({
        //   success:false,
        //   message:"Failed to fetch videos",
    //    })
    //   }
// }
