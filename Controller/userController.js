/** @format */

import mongoose from "mongoose";
import User from "../models/userModel.js";
import { response } from "express";
import { SendToken } from "../utils/jwtToken.js";
import { sendEmail } from "../utils/sendMail.js";
import crypto from "crypto"
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, profile } = req.body;
    const user = await User.create({
      name,
      email,
      password,
      role,
      profile,
    });
    if (!name || !email || !password || !role || !profile) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "user not created",
      });
    }
    // return res.status(200).json({
    //   success: true,
    //   message: "user created",
    //   user,
    // });
    SendToken(user,200,res)
  } catch (error) {
    return res.status(500).json({
      success: false,
      error:error.message
    });
  }
};
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!email || !password) {
      return res.status(401).json({
        success: false,
        message: "all fields are required",
      });
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "user not found",
      });
    }
    const isPasswordMatched = await user.comparePassword(password)

    if (!isPasswordMatched) {
      return res.status(401).json({
        success: true,
        message: "wrong credentials",
      });
    }

    // return res.status(200).json({
    //   success: true,
    //   message: "logged in",
    //   user,
    // });
    SendToken(user,200,res)
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
export const userProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "user not found",
      });
    }
    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error,
    });
  }
};
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    if (!users) {
      return res.status(400).json({
        success: false,
        message: "user not found",
      });
    }
    return res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error,
    });
  }
};
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id,req.body,{new: true ,runValidators: true})
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "user not found",
      });
    }
    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error,
    });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id)
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "user not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "user deleted"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error,
    });
  }
};
export const resetPasswordRequest = async(req,res)=>{
  try {
      const email = req.body.email
  const user = await User.findOne({email: email})
  if(!user){
    return res.status(400).json({
      success : false,
      message : "user not found"
    })
  }
  let resetToken = user.resetPassword()
  await user.save()
  const resetPasswordURL = `http://localhost/5173/reset-password/${resetToken}`
  const message = `if you want to reset your password click on above link ${resetPasswordURL}`
  await sendEmail({
    email: user.email,
    subject: "Reset Password",
    message
  })
  return res.status(200).json({
    success: true,
    message : `email sent successfuly to ${user.email}`

  })  
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success : false,
      message : error.message
    })
    
  }
}
export const resetPassword = async (req,res)=>{
  try {
    const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex")
    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire:{ $gt : Date.now()}
    })
    if(!user){
      return res.status(400).json({
        success : false,
        message : "user not found"

      })

    }
    const {password,confirmPassword} =  req.body
    if(password !== confirmPassword){
      return res.status(400).json({
        success: false,
        message : "password does not match with each other"

      })
    }
    user.password = password
    user.resetPasswordToken = undefined
    resetPasswordExpire = undefined
    await user.save()
    SendToken(user,200,res)
    
  } catch (error) {
    return res.status(500).json({
      success:false,
      meassage : error.message
    })
    
  }
}
