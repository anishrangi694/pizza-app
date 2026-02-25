const User= require('../schemas/userSchema');

const findUser= async (parameters)=>{
    try{
        const response= await User.findOne({...parameters});
        return response;
    }catch(error){
        console.log('error while finding the user');
        console.log(error);
    }
}

const createUser= async (userDetails)=>{
    try{
        const response= await User.create(userDetails);
        return response;
    }catch(error){
        console.log('error while creating the user');
        console.log(error);
    }
}

module.exports={
    findUser,
    createUser
}