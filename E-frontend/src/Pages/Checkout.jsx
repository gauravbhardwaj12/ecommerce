import { useContext, useEffect, useState } from "react";
import { Country, State, City }  from 'country-state-city';
import cartstore from "../Store/Cartstore";
import { useSelector } from "react-redux";
import { Authcontext } from "../Context/Authcontext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Checkout(){

   const {user,verified}=useContext(Authcontext); // getching user and verified details
   const [userexist,setUserexist]=useState(false);
   const [email,setEmail]=useState('');
   const [name,setName]=useState('');
   const [password,setPassword]=useState('');
   const [islogin,setLogin]=useState(false);
   const [hideform,sethideform]=useState(false);
   const navigate=useNavigate();
// seting the value of login 
   useEffect(() => {
   setLogin(verified);
}, [verified]);

    const cartitems=useSelector((state)=>state.cart.items);
    const allcountry=Country.getAllCountries();
    const [allstate,setallstate]=useState([]);
    const [Countrycode,setCountrycode]=useState("");
    const [Statecode,setStatecode]=useState("");
    const [allcities,setAllcities]=useState([]);
    useEffect(()=>{
         setallstate(State.getStatesOfCountry(Countrycode));
         if(Countrycode && Statecode)
         {
           setAllcities(City.getCitiesOfState(Countrycode,Statecode))
         }
         
    },[Countrycode,Statecode]);
    const [House,setHouse]=useState("");
    const [Cityname,setCity]=useState("");
    const [Statename,setState]=useState("");
    const [Countryname,setCountry]=useState("");
    
    const [Pincode,setPincode]=useState("");

    function handleuserexist(e){
        e.preventDefault();
        axios.post("http://localhost:3200/user/checkemail",{email})
        .then((data)=>{
            console.log(data);
            setUserexist(data.data.success)})
        .catch((e)=>console.log("error",e));
        sethideform(true);
    }

    function handlelogin(e){
          e.preventDefault();
         axios.post("http://localhost:3200/user/login",{"email":email,"password":password})
        .then((d)=>{
            console.log(d.data);
            if(d.data.success){
                localStorage.setItem("usertoken",d.data.token);
                setLogin(d.data.success);
            } })
        .catch((e)=>console.log(e));
    }
    function handlesignup(e){
        e.preventDefault();
         const res=axios.post("http://localhost:3200/user/register",{
    "name":name,"email":email,"password":password    
    });
    res.then((data)=>{
        console.log(data)
        if(data.data.success){
            console.log(data.data.success);
                         axios.post("http://localhost:3200/user/login",{"email":email,"password":password})
        .then((d)=>{
            console.log(d.data);
            if(d.data.success){
                localStorage.setItem("usertoken",d.data.token);
                setLogin(d.data.success);
            } })
        .catch((e)=>console.log(e));
        }

    })
    .catch((e)=>console.log("error".e));

    }

    function handlebillingdetails(e){
        e.preventDefault();
        const order={
          "name":user.name,
          "email":user.email,
          "house":House,
          "City":Cityname,
          "State":Statecode,
          "Country":Countrycode,
          "cartitems":cartitems
        }
localStorage.setItem("order",JSON.stringify(order));
navigate("/payment");

        console.log(order);
    }


    return(<>
    {islogin ? (<>
        <h1>enter your billing details</h1>
    <form action="" onSubmit={handlebillingdetails} >
        <div>
            <label htmlFor="">Your name</label>
            <input type="text" value={user.name} />
        </div>
        <div>
            <label htmlFor="">Your email</label>
            <input type="email" name="" id="" value={user.email}  />
        </div>
        <div>
            <label htmlFor="">House No</label>
            <input type="text" onChange={(e)=>setHouse(e.target.value)} />
        </div>
        <div>
            <label htmlFor="">Country</label>
            <select name="" id="" onChange={(e)=>setCountrycode(e.target.value)}>
                {allcountry.map((c,i)=>{
                    return(
                    <option value={c.isoCode} key={i}>{c.name}</option>
                    )
                })}
            </select>
        </div>
        <div>
            <label htmlFor="">Select your state</label>
            <select name="" id="" onChange={(e)=>setStatecode(e.target.value)}>
                {allstate.length>0 ? (allstate.map((s,i)=>{
                    return(
                    <option value={s.isoCode} key={i}>{s.name}</option>
                    )
                })) : ""
            }
            </select>
        </div>
        <div>
            <label htmlFor="">Select your city</label>
            <select name="" id="" onChange={(e)=>setCity(e.target.value)}>
                {allcities.map((ci)=>{
                    return(<>
                    <option value={ci.name}>{ci.name}</option>
                    </>)
                })}
            </select>
        </div>


// cart items is
{cartitems.map((item,i)=>{
    return(<>
    <h3>{item.name}</h3>
    <h3>{item.price}</h3>
    </>);
})}
        <button type="submit">to to the Payment</button>
    </form>
    </>
    )
    :
    (<>
    {hideform ? "" :<form action="" onSubmit={handleuserexist}>
        <input type="email" name="" id="" onChange={(e)=>setEmail(e.target.value)} />
        <button className="bg-green-400 p-2 m-2" type="submit">continue</button>
        </form> }</>
        )
        }

        {hideform ? (<>
         {userexist ? (
            <form onSubmit={handlelogin}>
                <div>
                    <label htmlFor="">Your email</label>
                    <input type="email" value={email} />
                </div>
                <div>
                    <label htmlFor="">Enter your password</label>
                    <input type="password" name="" id="" onChange={(e)=>setPassword(e.target.value)} />
                </div>
                <button type="submit">continue</button>
            </form>
        ) :(
            <form onSubmit={handlesignup}>
                <div>
                    <label htmlFor="">Enter your name</label>
                    <input type="text" name="" id="" onChange={(e)=>setName(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="">Enter your email</label>
                    <input type="email" onChange={(e)=>setEmail(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="">Enter your password</label>
                    <input type="password"  onChange={(e)=>setPassword(e.target.value)}/>
                </div>
                <button type="submit">signup</button>
            </form>
        )}</>) :"" }
       
    
    </>)
}

export default Checkout;