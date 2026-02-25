

const { createCartByUserId, getCardWithUserId, clearCartOfProducts } = require("../repositories/cartRepository");
const { getProductById } = require("../repositories/productRepoitory");
const AppError = require("../utils/appError");
const BadRequestError = require("../utils/badRequestError");
const NotFoundError = require("../utils/notFoundError");


const getCardById= async (userId)=>{
    const cart= await getCardWithUserId(userId);
    if(!cart){
        throw new NotFoundError();
    }
    return cart;
}

const addToCart= async (userId,productId)=>{
    const cart= await getCardById(userId);
    const product= await getProductById(productId);

    if(!product){
        throw new NotFoundError("Product");
    }

    if(!product.inStock && product.quantity<=0){
        throw new BadRequestError(["product is not available in stock"]);
    }

    let foundProduct= false
    cart.items.forEach(item=>{
        if(item.product._id==productId){
            if(item.quantity<product.quantity){
                item.quantity += 1;
            }else{
                throw new AppError("product quantity is not sufficient")
            }
            foundProduct=true;
        }
    })

    if(!foundProduct){
        cart.items.push({
            product:productId,
            quantity:1
        })
    }

    await cart.save();

    return cart;
}

const removeFromCart = async (userId, productId) => {

    const cart = await getCardById(userId);

    let foundProduct = false;

    cart.items.forEach((item, index) => {

        if (item.product._id == productId) {

            foundProduct = true;

            if (item.quantity > 1) {
                item.quantity -= 1;   // decrease quantity
            } else {
                // remove item completely
                cart.items.splice(index, 1);
            }
        }

    });

    if (!foundProduct) {
        throw new NotFoundError("Product not found in cart");
    }

    await cart.save();

    return cart;
};

const clearToCart= async (userId)=>{
    const response= await clearCartOfProducts(userId);
    return response;
}


module.exports={
    getCardById,
    addToCart,
    removeFromCart,
    clearToCart
}