import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
function Verifyseller(verifiedpath=""){
    const navigate=useNavigate();
 useEffect(()=>{
    const storedtoken=localStorage.getItem("token");
if(!storedtoken){
    navigate("/seller");
    return;
}
else{
fetch("http://localhost:3200/seller/verify",{
    method:"POST",
    headers:{
        "content-type":"application/json",
        Authorization:`JWT ${storedtoken}`
    }
    })
    .then(d=>d.json())
    .then(data=>{console.log(data);data.success ? navigate(verifiedpath): navigate('/seller')})
    .catch((e)=>console.log("error",e))
}
    
},[]);
}
export default Verifyseller;