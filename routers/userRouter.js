import express from 'express'
import { deleteUser, getAllUsers, loginUser, registerUser, resetPasswordRequest, updateProfile, userProfile } from "../Controller/userController.js";
import { isAuthenticatedUser,isAdmin } from '../utils/userAuth.js';
const userRouter = express.Router()

userRouter.post("/register-user/",registerUser)
userRouter.post("/login-user/",loginUser)
userRouter.get("/user-profile/:id",isAuthenticatedUser, userProfile)
userRouter.get("/get-all-users/",isAuthenticatedUser,isAdmin("admin"),getAllUsers)
userRouter.patch("/update-profile/:id",isAuthenticatedUser,updateProfile)
userRouter.delete("/delete-user/:id",isAuthenticatedUser,isAdmin("admin"),deleteUser)
userRouter.post("/reset-password-request", resetPasswordRequest)
export default userRouter