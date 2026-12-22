import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import crypto from "crypto"
const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        min: [3,"minimum 3 characters"],
        max: [12, "maximum 12 characters allowed"]
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
        min: 3,
        max: 8

    },
    role:{
        required: true,
        type: String,
        default: "user"
    },
    profile:{
        type: String,
        required: true
    },
    resetPasswordToken : String,
    resetPasswordExpire : Date

},{
    timestamps: true
})
userSchema.pre("save", async function(){
    //if password not changed then return from here no need to go below
    if(!this.isModified(this.password)){
        return
    }
    //if password changes below line will work
    this.password =await bcrypt.hash(this.password, 10)

})
userSchema.methods.comparePassword = async function (enteredPassword) {
   return await bcrypt.compare(enteredPassword,this.password)
   user

    
}
userSchema.methods.getJWT = function(){
    return jwt.sign({id : this._id}, process.env.JWT_SECERT,{expiresIn : "7d"})
    
}
userSchema.methods.resetPassword = function(){
    const resetToken = crypto.randomBytes(20).toString("hex")
    this.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex")
    this.resetPasswordExpire = Date.now()+ 30*60*1000
    return resetToken
}
const User  = mongoose.model("User", userSchema)
export default User