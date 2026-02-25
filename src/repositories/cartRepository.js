const Cart = require('../schemas/cartSchema');
const InternalServerError = require('../utils/internalServerError');
const NotFoundError = require('../utils/notFoundError');

const createCart= async (userId)=>{
    try{
        const newCart= await Cart.create({user:userId});
        return newCart;
    }catch(error){
        if(error.name==='validationError'){

            const errorMessageList= Object.keys(error.erros).map((property)=>{
                return error.errors[property].message;
            })

            throw new BadRequestError(errorMessageList);
        }
        console.log(error);
        throw new InternalServerError()
    }
}

const getCardWithUserId= async (userId)=>{
    try{
        const cart= await Cart.findOne({user:userId}).populate("items.product");
        return cart;
    }catch(error){
        console.log(error);
        throw new InternalServerError()
    }
}

const clearCartOfProducts= async (userId)=>{
    try{
        const cart= await Cart.findOne({user:userId});
        if(!cart){
            throw new NotFoundError("Carts");
        }

        cart.items=[];

        await cart.save();
        return cart;
    }catch(error){
        console.log(error);
        throw new InternalServerError()
    }
}


module.exports={
    createCart,
    getCardWithUserId,
    clearCartOfProducts
}