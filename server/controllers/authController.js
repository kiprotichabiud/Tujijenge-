import bcrypt from "bcryptjs";
import  jwt from 'jsonwebtoken';
import  userModel from "../models/userModel.js";
import transporter from "../config/nodemailer.js";
import {EMAIL_VERIFY_TEMPLATE, PASSWORD_RESET_TEMPLATE} from "../config/emailTemplates.js";

export const register = async (req, res) => { 
    
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please fill all the fields",
        });
    }



    try {
       const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

      
       const hashedPassword = await bcrypt.hash(password, 10);

       const user = new userModel({
            name,
            email,
            password: hashedPassword,
        });
        await user.save();


        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });
         

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: "Welcome to Tujijenge Community Developers",
            text: `Hello ${name},\n\nWelcome to our Community! We're glad to have you on board.\n\nBest regards,\nTujijenge Team`,
        };
        await transporter.sendMail(mailOptions);
        


        res.status(201).json({
            success: true,
            message: "User created successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}



export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please fill all the fields",
        });
    }

    try {
        const user = await userModel.findOne({ email });

        if(!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials",
            });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });
        res.status(200).json({
            success: true,
            message: "User logged in successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}




export const logout = async (req, res) => {
    try {
        res.clearCookie("token",{

            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict",
        
        });
        return res.status(200).json({
            success: true,
            message: "User logged out successfully",
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
        
    }
}





export const sendVerifyOtp = async (req, res) => {
    try {
        // Get user ID from authenticated request (via middleware)
        const userId = req.user.id; // Changed from req.body to req.user
        
        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required",
            });
        }

        const user = await userModel.findById(userId);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        if (user.isAccountVerified) {
            return res.status(400).json({
                success: false,
                message: "User already verified",
            });
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000; // 24hrs
        await user.save();

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Verify your account",
            html:EMAIL_VERIFY_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}", user.email),
        };
        
        await transporter.sendMail(mailOptions);

        res.status(200).json({
            success: true,
            message: "OTP sent successfully",
        });

    } catch (error) {
        console.error("Error in sendVerifyOtp:", error);
        res.status(500).json({
            success: false,
            message: "Failed to send OTP",
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}



export const verifyEmail = async (req, res) => {
    const { otp } = req.body;
    const userId = req.user.id; // Get from authenticated user

    if (!otp) {
        return res.status(400).json({
            success: false,
            message: "OTP is required",
        });
    }

    try {
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        if (user.isAccountVerified) {
            return res.status(400).json({
                success: false,
                message: "Account already verified",
            });
        }

        if (!user.verifyOtp || user.verifyOtp !== otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP",
            });
        }

        if (user.verifyOtpExpireAt < Date.now()) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired",
            });
        }

        user.isAccountVerified = true;
        user.verifyOtp = undefined;
        user.verifyOtpExpireAt = undefined;
        await user.save();

        res.status(200).json({
            success: true,
            message: "Email verified successfully",
        });

    } catch (error) {
        console.error("Verification error:", error);
        res.status(500).json({
            success: false,
            message: "Verification failed",
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}



export const isAuthenticated = async (req, res) => {
try {
    return res.status(200).json({
        success: true,
        message: "User is authenticated",
       
    });
} catch (error) {
    res.status(500).json({
        success: false,
        message: error.message,
    });
    
}

}


export const sendResetOtp = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email is required",
        });
    }
    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 15 * 60  * 1000;
        await user.save();

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Password reset otp ",
           
            html:PASSWORD_RESET_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}", user.email),
        };
        
        await transporter.sendMail(mailOption);

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
        
    }


   
}

export const resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
        return res.status(400).json({
            success: false,
            message: "All fields are required",
        });
    }
    try {
        const user = await userModel.findOne({ email }); 

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        if (user.resetOtp === "" || user.resetOtp !== otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP",
            });
        }
        if (user.resetOtpExpireAt < Date.now()) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired",
            });
        }
      const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetOtp = undefined;
        user.resetOtpExpireAt = 0;
        await user.save();

        
        return res.status(200).json({
            success: true,
            message: "Password reset successfully",
        }); 
         
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
    

   
}