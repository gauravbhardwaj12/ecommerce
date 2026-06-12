import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import sellerrouter from "./route/seller.route.js";
import productrouter from "./route/product.route.js";
import userRouter from "./route/user.route.js";
import OrderRouter from "./route/order.route.js";
const app= express();
app.use(cors({origin:"http://localhost:5173",credentials:true}));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

mongoose.connect("mongodb://localhost:27017/ecommerce")
.then(()=>{
    console.log("database connected")
})
.catch((error)=>{
console.log("error in connection",error)
});
app.listen(3200,()=>{
    console.log("server is running");
});
// app.get("/",(req,res)=>{
// res.send("iam working fine");
// })
app.use("/seller",sellerrouter);
app.use('/',productrouter);
app.use("/user",userRouter);
app.use("/order",OrderRouter);
