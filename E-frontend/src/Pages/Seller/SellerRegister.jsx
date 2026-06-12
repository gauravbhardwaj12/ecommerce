import { useState } from "react";

function SellerRegister(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const newseller={
        name,
        email,
        password
    }
    function handleRegister(e){
        e.preventDefault();
        console.log(newseller)
        fetch("http://localhost:3200/seller/register",{
            method:"POST",
            credentials:"include",
            headers:{
            "Content-Type":"application/json"
            },
            body:JSON.stringify(newseller)
        })
        .then((d)=>d.json())
        .then((data)=>console.log("registerd",data))
        .catch((e)=>console.log("error",e));
        

    }
    return(<>
    <h2>Register as a seller</h2>
    <form action="" onSubmit={handleRegister} >
        <div><label htmlFor="">Full Name</label><input type="text" onChange={(e)=>setName(e.target.value)} /></div>
        <div><label htmlFor="">Email</label><input type="email" onChange={(e)=>setEmail(e.target.value)} /></div>
        <div><label htmlFor="">Password</label><input type="password" onChange={(e)=>setPassword(e.target.value)} /></div>
        <input type="submit" value="Register" />
    </form>
    </>);
}

export default SellerRegister;