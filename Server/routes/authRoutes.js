import express from "express"
import {loginUser, getDashboard, logoutUser, registerUser, requestpasswordReset, verifyOtp, resetPassword} from "../controllers/authController.js"
import {protect} from "../middleware/authMiddleware.js"
import {adminOnly} from "../middleware/adminMiddleware.js"


//mini router instance
const router = express.Router()

router.post("/login", loginUser)
router.get("/dashboard",protect, getDashboard)
router.post("/logout", logoutUser)

router.post("/admin", protect, adminOnly, (req, res) => {
    res.json({message: `hello admin ${req.user.username}`})
})

router.post("/signup", registerUser)
router.post("/request-reset", requestpasswordReset)
router.post("/verify-otp", verifyOtp)
router.post("/reset-password", resetPassword)


export default router