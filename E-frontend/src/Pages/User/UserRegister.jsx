import { useState } from "react";
import axios from "axios";
function UserRegister(){
const [name,setName]=useState('');
const [email,setEmail]=useState('');
const [password,setPassword]=useState('');
function handleuserregister(e){
    e.preventDefault();
    const res=axios.post("http://localhost:3200/user/register",{
    "name":name,"email":email,"password":password    
    });
    res.then((data)=>console.log(data))
    .catch((e)=>console.log("error".e));
   
}

    return(<>
    <form action="" onSubmit={handleuserregister}>
        <div>
            <label htmlFor="">Your Name</label>
            <input type="text" name="" id="" onChange={(e)=>setName(e.target.value)} />
        </div>
        <div>
            <label htmlFor="">Your Email</label>
            <input type="email" name="" id="" onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div>
            <label htmlFor="">Password</label>
            <input type="password" name="" id="" onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button type="submit">Register</button>
    </form>
    </>);
}

export default UserRegister;