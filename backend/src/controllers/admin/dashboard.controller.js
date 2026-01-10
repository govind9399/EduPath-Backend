import { User } from "../../models/user.model.js";
import { Video } from "../../models/video.model.js";
export const getAllusers = async (req, res) => {
  try {
    // const [totalUsers, totalCreators, totalStudents] = await Promise.all([
      // User.countDocuments(),
      // User.countDocuments({ role: "educator" }),
      // User.countDocuments({ role: "student" }),
    // ]);
  const totalUsers= await User.countDocuments({'role':{$ne:'admin'}})
  const totalStudents= await User.countDocuments({'role':{$eq:'student'}})
  const totalCreators= await User.countDocuments({'role':{$eq:'educator'}});
  const totalVideos = await Video.countDocuments();
    console.log({ totalCreators, totalStudents, totalUsers });

    res.status(200).json({
      success: true,
      totalUsers,
      totalCreators,
      totalStudents,
      totalVideos
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
    });
  }
};
