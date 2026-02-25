const express=require('express');
const { PORT } = require('./config/serverConfig');
const connectDB = require('./config/dbConfig');


const userRouter= require('./routes/userRoute');
const authRouter= require('./routes/authRoute');
const cookieParser = require('cookie-parser');
const { isLoggedIn } = require('./validations/authValidator');

const productRouter = require('./routes/productRoute.js');
const cartRouter = require('./routes/cartRouter.js');

const app= express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.text());
app.use(cookieParser());


//define rouets middleware here
app.use('/users',userRouter);
app.use('/auth',authRouter);
app.use('/products',productRouter);
app.use('/carts',cartRouter)

//middleware
app.get('/ping',isLoggedIn,(req,res)=>{
    console.log(req.body);
    console.log(req.cookies);
    return res.json({message:"pong"})
})

//image middleware
// app.post('/photo', upload.single('image'), (req,res)=>{
//     console.log(req.file);
//     const imageUrl= req.file.path;
//     console.log(imageUrl)

//     return res.json({
//         message:"file uploaded"
//     })
// })

app.use('/products',productRouter)


app.listen(PORT,async ()=>{
    console.log(`server started at ${PORT}`);
    await connectDB();

})