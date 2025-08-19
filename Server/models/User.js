import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true,
    },
    email: { 
        type: String,
         required: true,
          unique: true
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    },
    otp: String,
    otpExpiry: Date,
    isOtpVerified: {
        type: Boolean,
        default: false
    },
})

userSchema.pre("save", async function (next){
    if(!this.isModified("password")) return next() // no need to hash if password is not changed or it is a new password

    //HASHING THE PASSWORD USING BCRYPT
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next()
})

const User = mongoose.model("User", userSchema)
export default User