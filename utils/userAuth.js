//protected routes
//user based access
import jwt from "jsonwebtoken"
import User from "../models/userModel.js"
export const isAuthenticatedUser = async(req, res,next)=>{
    try {
       // const token = req.cookies.token
       const {token} = req.cookies     //destructuring token
       if(!token){
        return res.status(400).json({
            success : false,
            message: "plz login first"
        })
       }
       const decodedData = jwt.verify(token,process.env.JWT_SECERT)
       req.user = await User.findById(decodedData.id)
       next()    
    } catch (error) {
        return res.status(500).json({
            sucess: false,
            error: error.message
        })
        
    }

}
export const isAdmin = (...roles)=>{
    return(req,res,next) =>{
        if(!roles.includes(req.user.role))
            return res.status(400).json({
             success:false,
             message : "you are not an admin"
         })

    }
    next()
}