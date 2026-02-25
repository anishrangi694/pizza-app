const Product= require('../schemas/productSchema');
const BadRequestError = require('../utils/badRequestError');
const InternalServerError = require('../utils/internalServerError');

async function createProduct(productDetails){
    try{
        const response= await Product.create(productDetails);
        return response;
    }
    catch(error){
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

async function getProductById(productId){
    try{
        const response= await Product.findById(productId);
        return response;
    }catch(error){
        console.log(error);
        throw new InternalServerError();
    }
}

async function DeleteById(productId){
    try{
        const response= await Product.findByIdAndDelete(productId);
        return response;
    }catch(error){
        console.log(error);
        throw new InternalServerError();
    }
}

module.exports={
    createProduct,
    getProductById,
    DeleteById
    
}