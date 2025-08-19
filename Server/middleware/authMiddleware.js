// here we used authmiddleware that is custom middleware what we wrote we know 
// if something must happen in between request,response lifecycle then there we will use middleware here when the user gives his username and password we need to verify it then we need to generate token and next we must verify that token and allow them go to dashboard page from when the user clicks the login button and before he sees the dashboard page and  so that only here we use custom middleware

import jwt from "jsonwebtoken"


export const protect = (req, res, next) => {
    const token = req.cookies.token

    // if condition to check whether jwt is expired or not 
    if(!token){
        return res.status(401).json({message: "Not authorized, no token that is you have been logged out or you have not given your credentials or sathi velai happened or token might be expired"})
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded // decoded → { id: 1, username: "sai", role: "admin"}

        // ✅ If JWT is valid, we decode the token → it gives user info (id, username, role).
        // ✅ We attach it as req.user, so that any next route can access it (like dashboard route).
        // 🔁 So req.user comes after verifying the token, and req.body is what user sends in the request.

        next()
    }catch(err){
        return res.status(401).json({message: "Invalid token"})
    }

}