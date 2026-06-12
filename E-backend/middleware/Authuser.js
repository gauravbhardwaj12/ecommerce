import jwt from "jsonwebtoken";
async function Authuser(req,res,next){
    const usertoken=req.headers.authorization;
    if(!usertoken){
        res.status(400).json({success:false,message:"no user token provided"})
    }
    const token=usertoken.split(" ")[1];
    const ismatch=jwt.verify(token,"usersecret");
    if(!ismatch){
        res.status(400).json({success:true, message:"token is not valid"})
    }
    req.user=ismatch;
    next();
}
export default Authuser;