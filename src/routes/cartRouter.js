const express= require('express');
const { getCart, addProductToCart, removeProductToCart, clearCart } = require('../controllers/cartController');
const { isLoggedIn } = require('../validations/authValidator');

const cartRouter= express.Router();

cartRouter.get('/', isLoggedIn,getCart);

cartRouter.post('/add/:productId',isLoggedIn,addProductToCart);
cartRouter.post('/remove/:productId',isLoggedIn, removeProductToCart)
cartRouter.delete('/clear',isLoggedIn,clearCart);

module.exports= cartRouter;