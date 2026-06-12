import axios from "axios";
import { createContext, useEffect, useState } from "react";
export const Authcontext=createContext();

function AuthProvider({children}){

    const [user,setUser]=useState('');
    const [loading,setLoading]=useState(true);
    const [verified,setVerified]=useState(false);
useEffect(()=>{
    const token=localStorage.getItem("usertoken");
    if(!token){
        setLoading(false);
        return;
    }
     axios.get("http://localhost:3200/user/verify", {
            headers: {
                Authorization: `jwt ${token}`
            }
        })
        .then((res) => {
            console.log(res.data);

            if (res.data.success) {
                setUser(res.data.user);
                setVerified(res.data.success);
            } 
            else {
                localStorage.removeItem("usertoken");
            }

        })
        .catch(() => {
            localStorage.removeItem("usertoken");
        })
        .finally(() => {
            setLoading(false);
        });
},[]);

return(<>
<Authcontext.Provider value={{user,setUser,verified,loading}}>
    {children}
</Authcontext.Provider>
</>);

}
export default AuthProvider;
