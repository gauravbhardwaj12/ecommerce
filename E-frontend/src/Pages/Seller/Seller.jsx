import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchapi } from "../../Apis/api";
import { useEffect } from "react";
import Verifyseller from "../../Components/Verifyseller";
function Seller(){
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const navigate=useNavigate();
const seller={
    email,
    password
}
Verifyseller("/seller/dashboard")



async function handleSellerlogin(e){
    e.preventDefault();
    const res=await fetchapi("/seller/login",{
        method:"POST",
        body:JSON.stringify(seller)
    });

    //console.log(res);
    res.success ? (
    localStorage.setItem("token",res.token),
    console.log(res.token),
    navigate('/seller/dashboard')
    ) : '';
}

    return(<>
    <h1>Login </h1>
    <form action="" onSubmit={handleSellerlogin}>
        <div>
            <label htmlFor="">Email id</label><input type="email" onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div>
            <label htmlFor="">Password</label><input type="password" onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <input type="submit" value="submit" />
        
    </form>
    <p>if not have account <Link to="/seller/register">Create your account</Link></p>
    </>);
}

export default Seller;