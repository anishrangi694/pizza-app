const mongoose=require('mongoose');
const { DB_URL } = require('./serverConfig');

const connectDB= async ()=>{
    try{
        await mongoose.connect(DB_URL);
        console.log("connect with the mongodb...")
    }catch(error){
        console.log('cannot connect with the mongodb server');
        console.log(error);
    }
}

module.exports=connectDB;