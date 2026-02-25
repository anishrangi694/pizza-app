const mongoose= require('mongoose')
const bcrypt= require('bcrypt')

const userSchema= new mongoose.Schema({
    firstName:{
        type:String,
        trim:true,
        required:[true,'first name is required'],
        minlength:[3,'first name should be at least 3 characters long'],
        maxlength:[20,'first name should be at most 20 characters long']
    },

    lastName:{
        type:String,
        trim:true,
        required:[true,'last name is required'],
        minlength:[3,'last name should be at least 3 characters long'],
        maxlength:[20,'last name should be at most 20 characters long']
    },

    mobileNumber:{
        type:String,
        trim:true,
        required:[true,'mobile number is required'],
        unique:[true,'mobile number should be unique'],
        maxlength:[10,'mobile number should be 10 characters long'],
        minlength:[10,'mobile number should be 10 characters long']
    },

    email:{
        type:String,
        trim:true,
        required:[true,'email is required'],
        unique:[true,'email should be unique'],
        match:[/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,'please enter a valid email']
    },

    password:{
        type:String,
        trim:true,
        required:[true,'password is required'],
        minlength:[8,'password should be at least 8 characters long'],
        maxlength:[20,'password should be at most 20 characters long']
    },

    role:{
        type:String,
        enum:["USER", "ADMIN"],
        default:"USER"
    }
},{
    timestamps:true
})

userSchema.pre('save',async function(){
    const hashedPassword= await bcrypt.hash(this.password,10);
    this.password=hashedPassword;
})

const User= mongoose.model('User',userSchema);

module.exports=User;