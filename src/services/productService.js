const { createProduct, getProductById, DeleteById } = require("../repositories/productRepoitory")

const addProduct= async (userdetails)=>{
    try{
          const response= await createProduct(userdetails);
          return response;
    }
    catch(error){
        console.log("error at service layer");
    }

}

const getProductWithId = async (productId)=>{
    const response= await getProductById(productId);
    if(!response){
        throw {reason:"not able to find the product", statusCode:404}
    }

    return response;
}

const deleteProductWithId= async (productId)=>{
    const response= await DeleteById(productId);
    if(!response){
        throw {reason:"can not delete the product",statusCode:404};
    }

    return response;
}

module.exports={
    addProduct,
    getProductWithId,
    deleteProductWithId
}