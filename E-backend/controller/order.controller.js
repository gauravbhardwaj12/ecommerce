import OrderModal from "../model/order.model.js";
export async function createorder(req,res){
    res.json({success:true,message:"order created successfully"});
}