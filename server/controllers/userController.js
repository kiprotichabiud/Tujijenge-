import userModel from "../models/userModel.js";
export const getUserData = async (req, res) => {
  try {
    // Change this line to use req.user.id instead of req.user.userId
    const userId = req.user.id; // Match what's set in userAuth middleware
    
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      userData:{
          name: user.name,
          isAccountVerified: user.isAccountVerified
      }
    });
  } catch (error) {
      res.status(500).json({
          success: false,
          message: error.message,
      });
  }
}