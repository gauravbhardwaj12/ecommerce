import mongoose from "mongoose";
import bcrypt from "bcrypt";
const sellerSchema=mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
});
sellerSchema.pre("save",async function(){
    if(!this.isModified("password")) {
        return ;
    }
    this.password= await bcrypt.hash(this.password,10);
    
});
sellerSchema.methods.comparepassword=async function(enteredpassword){
return await bcrypt.compare(enteredpassword,this.password);
}
const sellersmodel=mongoose.model("sellers",sellerSchema);
export default sellersmodel;