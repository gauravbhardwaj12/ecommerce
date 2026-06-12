import express from "express"
import { checkemail, userlogin, userregister, verifyuser } from "../controller/user.controller.js";
import Authuser from "../middleware/Authuser.js";
const userRouter=express.Router();
userRouter.post("/register",userregister);
userRouter.post("/login",userlogin);
userRouter.get("/verify",Authuser,verifyuser);
userRouter.post("/checkemail",checkemail);

export default userRouter;