// controller/auth.controller.js
import { getAuthToken } from "../config/token.js";
import User from "../model/auth.model.js";

export const googleAuth = async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email || !name) {
      return res.status(400).json({
        success: false,
        message: "Name and Email are required",
      });
    }

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        credits: 0, 
      });
    }

    const token = await getAuthToken(user._id);

    // Send token in response body only (no cookie)
    return res.status(200).json({
      success: true,
      message: "Sign In Successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        credits: user.credits || 0,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const logOut = async (req, res) => {
  try {
    // No cookie to clear, just return success
    return res.status(200).json({ 
      success: true,
      message: "Logout Successfully" 
    });
  } catch (error) {
    return res.status(400).json({ 
      success: false,
      message: "Server Error" 
    });
  }
};