export const adminOnly = (req,res,next) => {
    if(req.user && req.user.role === "admin"){
        next() //user is an admin continue
    }else{
        res.status(403).json({message: "Access denied.Admins only"})
    }
}