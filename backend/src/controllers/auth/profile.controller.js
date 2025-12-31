import { User } from "../../models/user.model.js";

export const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, interests } = req.body;

    // User ID comes from JWT middleware
    const userId = req.user.userId;

    // Parse interests (sent as JSON string)
    const parsedInterests = interests ? JSON.parse(interests) : [];

    // Build update object dynamically
    const updateData = {
      firstName,
      lastName,
      tags: parsedInterests,
    };

    // If image is uploaded, save its path
    if (req.file) {
      updateData.pictureUrl = req.file.path;
    }

    const profile = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    ).select("-password");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      profile,
    });
    
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: "Profile update failed",
    });
  }
};

export const getMyProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId).select(
      " username pictureUrl role"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ✅ THIS WAS MISSING
    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Get profile error", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
    });
  }
};
