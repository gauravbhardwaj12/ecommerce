import userModel from "../model/user.model.js";
import jwt from "jsonwebtoken";
// registration of user
export async function userregister (req,res) {
   try{
      const {name,email,password}=req.body;
    const user=await userModel.create({name,email,password});
    user.save().then(()=>{
         res.status(200).json({success:true,user:user});
    }).catch((e)=>console.log("error",e))
   }
   catch(e){
    res.json({success:false,message:e})
   }
    
}

// user login

export async function userlogin(req,res){
 const {email,password}=req.body;
 const user=await userModel.findOne({email});
 if(!user){
    res.status(400).json({success:false,message:"user email not found"})
 }
 const ismatched=await user.comparepassword(password);
 console.log(ismatched)
 if(!ismatched){
    res.status(400).json({success:false,message:"user password is not correct"})
 }
const token=jwt.sign({id:user._id},"usersecret",{expiresIn:"1h"});

res.json({success:true,message:"logged in successfully",token:token});
 
 
}

export async function verifyuser(req,res){
   const userid=req.user.id;
   const user=await userModel.findOne({"_id":userid});
   res.json({success:true,message:"token is valid",user:user});
   
}
//check email exist or not
export async function checkemail(req,res){
   try{
      const {email}=req.body;
      const user=await userModel.findOne({email});
      if(!user){
         res.json({success:false});
      }
      res.status(200).json({success:true});

   }
   catch(e){
      res.json({sucess:false,message:e});
   }

}

// Register user at checkout and provide user authentication token