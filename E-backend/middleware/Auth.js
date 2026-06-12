import jwt from "jsonwebtoken";
async function Auth(req,res,next){
    try{
 const authtoken=req.headers.authorization;
    if(!authtoken){
        return res.status(401).json({success:false,message:"no token provided"})
    }
    const token=authtoken.split(" ")[1];
    const decoded=await jwt.verify(token,"gaurav");
    console.log(decoded);
    req.seller=decoded;
    next();
    }
    catch(error){
        res.status(401).json({success:false,message:"token is expired"});
    }
   
}
export default Auth;