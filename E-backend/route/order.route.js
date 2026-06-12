import express from "express";
import Authuser from "../middleware/Authuser.js";
import { createorder } from "../controller/order.controller.js";
const OrderRouter=express.Router();
OrderRouter.post("/create",createorder);
export default OrderRouter;
