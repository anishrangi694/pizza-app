const mongoose= require('mongoose');

const productSchema= new mongoose.Schema({
    productName:{
        type:String,
        required:[true,'product name should be required'],
        minlength:[5,"product name must be atleast 5 character"],
        trim:true
    },

    description:{
        type:String,
        minlength:[5,' product description must be 5 character']
    },

    productImage:{
        type:String
    },

    quantity:{
        type:Number,
        required:true,
        default:10
    },

    price:{
        type:Number,
        required:[true,'price of product must be required']
    },

    category:{
        type:String,
        enum:['veg','non-veg','drinks','sides'],
        default:'veg'
    },

    inStock:{
        type:Boolean,
        default:true
    }
},{
    timestamps:true
});

const Product= mongoose.model('Product',productSchema);

module.exports= Product;