import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function verifyuser(path=""){

    const navigate=useNavigate();
const usertoken=localStorage.getItem("usertoken");
if(!usertoken){
return navigate("/user/login");
}
useEffect(()=>{
    axios.get("http://localhost:3200/user/verify",{
    headers:{
        Authorization:`jwt ${usertoken}`
    }
}).then((d)=>{ d.data.success ? navigate(path) :navigate("/user/login")})
.catch(e=>console.log("error",e));

},[])


}
export default verifyuser;