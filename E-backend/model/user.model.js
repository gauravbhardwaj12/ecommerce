import mongoose from "mongoose";
import bcyrpt from "bcrypt";
const userSchema=mongoose.Schema({
name:String,
email:{
    type:String,
    unique:true
},
password:String
});
userSchema.pre("save",async function () {
if(!this.isModified("password")){
    return;
}
this.password=await bcyrpt.hash(this.password,10);
})
userSchema.methods.comparepassword=async function (enteredpassword) {
    return await bcyrpt.compare(enteredpassword,this.password);
}
const userModel=mongoose.model("User",userSchema);
export default userModel;