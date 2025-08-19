import jwt from "jsonwebtoken"
import User from "../models/User.js"
import bcrypt from "bcryptjs"
import {sendEmail} from "../utils/sendEmail.js"



// const users = [{_id: 1, username: "sai", password: "Sai123@jwt", role: "user"}, 
//     {_id: 2, username: "koushik", password: "Koushik123@jwt", role: "admin"}]

// generating the token that is JWT
// jwt token is nothing but this token has your info,your secret and validity and all of them are SIGNED
const generateToken = (user) => {
    return jwt.sign(
        {id: user._id, username: user.username, role: user.role },
        process.env.JWT_SECRET,
        {expiresIn: process.env.JWT_EXPIRES_IN}
    )
}

export const registerUser = async (req, res) => {
    try{
        const {username,email, password, role} = req.body

        //check if username already exists if we are getting mail id then there is no need for this
        // const existingUser = await User.findOne({username})
        const existingUser = await User.findOne({ $or: [{username}, {email}] })
        if(existingUser) return res.status(400).json({message: "Username or mail id already taken"})

        //create new user
        const newUser = new User({username, email, password, role})
        await newUser.save()

        // ✅ Send confirmation email after signup
        await sendEmail(
        email,
        "Welcome to Sai Koushik's Auth App 🎉",
        `Hi ${username},Thanks for registering in our website`
    );

        res.status(201).json({message: "User registered successfully"})

    }catch(err){
        console.error("SignUp Error: ", err)
        res.status(500).json({message: "Server error during registration"})
    }
}


export const loginUser = async (req, res) => {
    // checking credentials if it is right then generate jwt for that user and set the token in cookie 
    const {username, password} = req.body

    // const user = users.find((u) => (u.username === username && u.password === password))

    try{
        const user = await User.findOne({username})

        //checking username exists or not
        if(!user) return res.status(401).json({message: "Invalid Crdentials wrong username"})

        //checking password matches or not
        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch) return res.status(401).json({message: "Invalid credentials wrong password"})

        //username exists, password matches now generate JWT token
        const token = generateToken(user)

        //cookie
        res.cookie("token", token,{
            httpOnly: true,
            secure: false, // set true in production with https now we r using httponly
            sameSite: "lax",
            maxAge: 24*60*60*1000,//1 day
        })

        res.json({message: "login done and cookie is made"})
    }catch(err){
        console.error("Login Error", err)
        res.status(500).json({message: "Server error during login"})
    }

}

export const getDashboard = (req, res) => {
    res.json({message: `Welcome ${req.user.username}`,
        role: req.user.role}    
    )
}

export const logoutUser = (req, res) => {
    
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
    })
    
    res.json({message: "logged out successfully"})
}

export const requestpasswordReset = async (req, res) => {
    try{

        const {email} = req.body

        const user = await User.findOne({ email });

        if (!user) return res.status(404).json({ message: "Email not found in DB" });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();//6 digit otp
        const otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

        user.otp = otp;
        user.otpExpiry = otpExpiry;
        user.isOtpVerified = false;

        await user.save();

        await sendEmail(
        user.email,
        "Your OTP for Password Reset",
        `Your OTP is ${otp}. It will expire in 5 minutes.`
        );


        res.status(200).json({message: "OTP sent to your mail ID"})

    }catch(err){
        console.error("Request error", err)
        res.status(500).json({message: "Failed to send OTP"})
    }
}

export const verifyOtp = async (req, res) => {
    try{

        const {email, otp} = req.body

        const user = await User.findOne({email})
        
        //check whether User gave mail id is there in db or not
        if(!user) return res.status(404).json({message: "Mail ID not found"})

        //if mail id is in db check whether he got a otp for him or not OR the otp is not expired
        if(!user.otp || !user.otpExpiry) return res.status(400).json({message: "user with this mail id is not requested for otp or expired"})

        //less than 5 mins?
        if(user.otpExpiry < new Date()){ 
            //clear the OTP which is expired
            user.otp = null
            user.otpExpiry = null
            await user.save()
            return res.status(400).json({message: "OTP is expired, request an OTP again"})
        }

        //check OTP
        if(user.otp !== otp) return res.status(400).json({message: "OTP you entered is WRONG"})


        //OTP is correct so remove otp stored
        user.isOtpVerified = true
        user.otp = null
        user.otpExpiry = null
        await user.save()

        res.status(200).json({message: "OTP is correct"})

    }catch(err){
        console.error("OTP Verification Error")
        res.status(500).json({message: "Server Error during otp verification"})
    }
}

export const resetPassword = async (req, res) => {
    try{

        const {email, newPassword} = req.body

        const user = await User.findOne({email})

        if(!user) return res.status(404).json({message: "Mail ID not found"})

        if(!user.isOtpVerified) {
            return res.status(403).json({message: "OTP verification required before password reset"})
        }


        //Hash new password

        // const salt = await bcrypt.genSalt(10)
        // user.password = await bcrypt.hash(newPassword, salt)

        user.password = newPassword;


        //reset OTP flag
        user.isOtpVerified = false
        await user.save()

        res.status(200).json({message: "Password reset is successful, please login"})


    }catch(err){
        console.error("Reset password", err)
        res.status(500).json({message: "Server error during password reset"})
    }
}


