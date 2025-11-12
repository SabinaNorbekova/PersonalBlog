import { ApiError } from "../helper/errorMessage.js";

export const roleGuard=(...roles)=>{
    return(req,res,next)=>{
        try{
            if(!req.user||!req.user.role){
                return next(new ApiError(401, `Unauthorized,please resgister and verify your otp!`))
            }
            const userRole=req.user.role
            if(!roles.includes(userRole)){
                return next(new ApiError(403, `Forbidden, your role has been denied for this access!`))
            }
            next()
        }catch(error){
            return next(new ApiError(500, `Error with role guard`))
        }
    }
}