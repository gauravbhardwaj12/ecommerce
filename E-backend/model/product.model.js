import mongoose from "mongoose";
const productSchema=new mongoose.Schema({
name:{
type:String,
unique:true
},
desc:String,
price:Number,
file:String,
sellerId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"sellers"
}
})
const productModel=mongoose.model("products",productSchema);
export default productModel;
