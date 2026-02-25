const { JWT_SECRET, JWT_EXPIRY } = require("../config/serverConfig");
const { findUser } = require("../repositories/userRepository");
const bcrypt= require('bcrypt');
const jwt = require('jsonwebtoken');

const loginUser= async (userDetails)=>{
    const email= userDetails.email;
    const plainPassword= userDetails.password;

    //1.  user exists or not in the databse
    const user=await findUser({email});

    //if user not exits in the db throw an error
    if(!user){
        throw {message:"no user found with the given email",statusCode:404};
    }

    //2. if user exits in that case compare the both passwords
    const isPasswordValidated= await bcrypt.compare(plainPassword,user.password);

    if(!isPasswordValidated){
        throw {message:"invalid password",statusCode:401};
    }

    //3.if passwords matched generate token and return it

    const userRole= user.role ? user.role: "USER"

    const token= jwt.sign({email:user.email,id:user._id, role:userRole},JWT_SECRET,{
        expiresIn: JWT_EXPIRY
    });

    return token;
}

module.exports={
    loginUser
}
