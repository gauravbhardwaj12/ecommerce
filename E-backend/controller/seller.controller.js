import sellersmodel from "../model/seller.model.js";
import productModel from "../model/product.model.js";
import jwt from "jsonwebtoken";

//register a seller
export async function registerSeller(req,res){
    const {name,email,password}=req.body;
    const seller={
        name,
        email,
        password
    };
    const newseller=await sellersmodel.create(seller);
    newseller.save()
    .then(()=>{
        res.json({success:true,seller:newseller})
    })
    .catch((e)=>{
        console.log("error:",e);
        res.json({success:false});
    });
}

// login a seller

export async function loginSeller(req,res){
const {email,password}=req.body;
const seller=await sellersmodel.findOne({email});
if(!seller){
    res.json({success:false,message:"invalid email"});
    return;
}
const ismatch=await seller.comparepassword(password);
if(!ismatch){
res.json({success:false,message:"invalid password"});
return;
}
const token=jwt.sign({id:seller._id},"gaurav",{expiresIn:"1h"})
res.json({success:true,message:"login successfully",token:token});
}

// getsellerproducts
export async function getsellerproducts(req,res){
const sellerId=req.seller.id;
console.log(req.seller.id);
const products=await productModel.find({"sellerId":sellerId })
res.json({success:true,products:products})
}