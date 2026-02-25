const { createCart } = require("../repositories/cartRepository");
const { findUser, createUser } = require("../repositories/userRepository")

const registerUser= async (userDetails)=>{

    const user= await findUser({
        email:userDetails.email,
        mobileNumber:userDetails.mobileNumber
    })

    if(user){
        throw {reason: 'user with given email or mobile number is already exits',statusCode:400}
    }

    const newUser= await createUser(userDetails);

    

    if(!newUser){
        throw {reason:'something went wrong , can not create user',statuscode:400}
    }

    await createCart(newUser._id);

    return user;
}

module.exports={
    registerUser
}