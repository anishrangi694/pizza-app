const { getCardById, addToCart, removeFromCart, clearToCart } = require("../services/cartService");
const AppError = require("../utils/appError");

const getCart= async (req,res)=>{
    try{
        const cart= await getCardById(req.user.id);
        return res.status(200).json({
            success:true,
            messgae:"successfully fetched the cart",
            error:{},
            data:cart
        })
    }catch(error){
        if(error instanceof AppError){
            return res.status(error.statusCode).json({
                success:false,
                messgae:"not fetched the cart",
                error:error,
                data:{}
            })
        }
        return res.status(500).json({
            success:false,
            messgae:"something went wrong",
            error:error,
            data:{}
        })
    }
}

const addProductToCart= async (req,res)=>{
    try{
        const cart= await addToCart(req.user.id,req.params.productId);
        console.log(cart)
        return res.status(200).json({
            success:true,
            messgae:"successfully added th eproduct in to the cart",
            error:{},
            data:cart
        })
    }catch(error){
        if(error instanceof AppError){
            return res.status(401).json({
                success:false,
                messgae:"not added product in the the cart",
                error:error,
                data:{}
            })
        }
        return res.status(500).json({
            success:false,
            messgae:"something went wrong",
            error:error,
            data:{}
        })
    }
}

const removeProductToCart= async (req,res)=>{
    try{
        const cart= await removeFromCart(req.user.id,req.params.productId);
        console.log("after removing cart",cart)
        return res.status(200).json({
            success:true,
            messgae:"successfully remove the product in to the cart",
            error:{},
            data:cart
        })
    }catch(error){
        if(error instanceof AppError){
            return res.status(401).json({
                success:false,
                messgae:"not remove product in the the cart",
                error:error,
                data:{}
            })
        }
        return res.status(500).json({
            success:false,
            messgae:"something went wrong",
            error:error,
            data:{}
        })
    }
}


const clearCart= async (req,res)=>{
    try{
        const cart= await clearToCart(req.user.id);
        console.log("after clearing cart",cart)
        return res.status(200).json({
            success:true,
            messgae:"successfully clear the cart",
            error:{},
            data:cart
        })
    }catch(error){
        if(error instanceof AppError){
            return res.status(401).json({
                success:false,
                messgae:"not clear the cart",
                error:error,
                data:{}
            })
        }
        return res.status(500).json({
            success:false,
            messgae:"something went wrong",
            error:error,
            data:{}
        })
    }
}

    

module.exports={
    getCart,
    addProductToCart,
    removeProductToCart,
    clearCart
}