import mongoose from "mongoose";
const OrderSchema=mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    },
    ordernumber:{
        type:Number,
        unique:true,
        required:true
    },
    items:[],
    subtotal:Number,
    discount:Number,
    tax:Number,
    shippingcharges:Number,
    grandtotal:Number,
    payment:{
        method:String,
        transid:String,
        status:String
    },
    billingdetails:{

    },
    orderstatus:String

},
{timestamps:true}
);
const OrderModal=mongoose.model("Orders",OrderSchema);
export default OrderModal;