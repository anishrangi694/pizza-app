const { loginUser } = require("../services/authService");

const login= async (req,res)=>{
    try{
        const userDetails= req.body;

        const response= await loginUser(userDetails);

        res.cookie("authToken",response,{
            httpOnly:true,
            secure:false,
            maxAge: 7*24*60*60*1000
        })

        return res.status(200).json({
            success:true,
            message:"user logged in successfully",
            data:{},
            error:{}
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message,
            data:{},
            error:error
        })
    }
}

module.exports={
    login
}