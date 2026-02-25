const express= require('express');
const { upload } = require('../config/multerConfig');
const {createProduct, getProduct, deleteProduct}=require('../controllers/productController');
const { isLoggedIn, isAdmin } = require('../validations/authValidator');

const productRouter= express.Router();

productRouter.post('/',isLoggedIn,isAdmin,upload.single('productImage'),createProduct);
productRouter.get('/:id',getProduct);
productRouter.delete('/:id', deleteProduct)

module.exports= productRouter;