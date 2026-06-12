import { useContext, useEffect, useState } from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Authcontext } from "../../Context/Authcontext";

function UserLogin(){
    const navigate=useNavigate();
    const {user,verified}=useContext(Authcontext);
    if(verified){
        navigate("/user/profile");
    }
    
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');

    function handlelogin(e){
        e.preventDefault();
         axios.post("http://localhost:3200/user/login",{"email":email,"password":password})
        .then((d)=>{
            if(d.data.success){
                localStorage.setItem("usertoken",d.data.token);
                navigate("/user/profile");
            } })
        .catch((e)=>console.log(e));
       
    }

    return(<>
    <form action="" onSubmit={handlelogin}>
        <div>
            <label htmlFor="">Enter your Registerd Email</label>
            <input type="text" name="" id="" onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div>
            <label htmlFor="">Enter your Password</label>
            <input type="password" name="" id="" onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button type="submit">submit</button>
    </form>
    </>)
}
export default UserLogin;