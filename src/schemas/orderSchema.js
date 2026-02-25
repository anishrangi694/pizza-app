const mongoose= require('mongoose');

const orderSchema= new mongoose.Schema({
    user:{
        types:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },

    items:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product',
                required:true
            },
            quantity:{
                type:Number,
                required:true,
                default:1
            }

        }
    ],

    totalPrice:{
        type: Number,
        required:true,
    },

    status:{
        type:String,
        enum:["ORDERED","CANCELLED","DELIVERED","PROCESSING","OUT FOR DELIVERY"],
        default:"ORDERED"
    },

    address:{
        type:String,
        minlength:[10,'Address must be atleast 10 character']
    },

    paymentMethod:{
        type:String,
        default:"CASH",
        enum:["CASH","ONLINE"]
    }
},{
    timestamps:true
})

const Order=  mongoose.model('Order',orderSchema);

module.exports= Order;