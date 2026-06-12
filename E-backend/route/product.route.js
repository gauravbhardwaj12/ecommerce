import express from "express";
import Auth from "../middleware/auth.js";
import { addproduct,getproducts, singleproduct } from "../controller/product.controller.js";
import upload from "../middleware/Multer.js";
const productrouter=express.Router();
productrouter.post("/addproduct",Auth,upload.single("file"),addproduct);
productrouter.get("/products",getproducts);
productrouter.get("/product/:id",singleproduct)
export default productrouter;