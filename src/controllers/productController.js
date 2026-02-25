const {addProduct,getProductWithId,deleteProductWithId}= require('../services/productService');
const AppError = require('../utils/appError');

const createProduct= async (req,res)=>{
    try{
        const imageUrl= req.file?.path;

        const response= await addProduct({
            productName:req.body.productName,
            description:req.body.description,
            productImage:imageUrl,
            price:req.body.price,
            category:req.body.category,
            inStock:req.body.inStock

        })

        return res.status(201).json({
            success:true,
            message:'created product successfully',
            data:response,
            error:{}
        })}
        
        catch(error){
        return res.status(500).json({
            success:false,
            message:'product not created',
            error:error
         })
        }
}

const getProduct= async (req,res)=>{
    try{
        const response= await getProductWithId(req.params.id);
        return res.status(200).json({
            success:true,
            message:"successfully fetched the product",
            error:{},
            data:response
        })
    }catch(error){
        if(error instanceof AppError){
            return res.status(500).json({
                success:false,
                message:error.message,
                data:{},
                error:error
            });
        }
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"can not fetched the product",
            data:{},
            error:error
        })
    }
}

const deleteProduct= async (req,res)=>{
    try{
        const response= await deleteProductWithId(req.params.id);
        return res.status(200).json({
            success:true,
            message:"deleted product successfully ",
            error:{},
            data:response
        })
    }catch(error){
        if(error instanceof AppError){
            return res.status(500).json({
                success:false,
                message:error.message,
                data:{},
                error:error
            });
        }
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"can not delete the product",
            data:{},
            error:error
        })
    }
}

module.exports={
    createProduct,
    getProduct,
    deleteProduct
}