const { registerUser } = require("../services/userService");

async function createUser(req, res) {
    try{
        const response= await registerUser(req.body);

        return res.status(201).json({
            success:true,
            message:"user created successfully",
            data:response,
            error:{}
        })
    }catch(error){
        return res.status(401).json({
            success:false,
            message:"error while creating user",
            data:{},
            error:error
        })
    }
}

module.exports={
    createUser
}