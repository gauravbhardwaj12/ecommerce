import express from "express";
import Auth from "../middleware/auth.js";
import { registerSeller,loginSeller,getsellerproducts } from "../controller/seller.controller.js";
const sellerrouter=express.Router();
sellerrouter.post("/register",registerSeller);
sellerrouter.post("/login",loginSeller);
sellerrouter.post("/verify",Auth,(req,res)=>{
        res.status(200).json({success:true,message:"seller is verified"});

});
sellerrouter.get("/products",Auth,getsellerproducts);

export default sellerrouter;