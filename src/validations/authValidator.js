const { JWT_SECRET } = require("../config/serverConfig");
const jwt = require('jsonwebtoken');
const UnAuthorizedError = require("../utils/unAuthorizedError");

const isLoggedIn= async (req,res,next)=>{

    const token= req.cookies['authToken'];

    if(!token){
        return res.status(401).json({
            success:false,
            data:{},
            error:"not authenticated",
            message:"no auth token provide"
        })
    }

    try{
        const decoded= jwt.verify(token, JWT_SECRET);


        if(!decoded){
            throw new UnAuthorizedError()
        }

        req.user={
            email:decoded.email,
            id:decoded.id,
            role:decoded.role
        }
        next();
    }catch(error){
        res.status(401).json({
            success:false,
            data:{},
            error:error
        })
    }

    //if reached here then user is authnticated and he will be access the api
    
}


function isAdmin(req,res,next){
    const loggedIn= req.user;

    if(loggedIn.role==="ADMIN"){
        next();
    }
    else{
        return res.status(401).json({
            success:false,
            message:"not authorized user for this action",
            data:{},
            error:{
                statusCode:401,
                reason:"unautorized access"
            }
        })
    }

}
module.exports={
    isLoggedIn,
    isAdmin
}