import { useContext } from "react";
import { Authcontext } from "./Authcontext";
import { Navigate } from "react-router-dom";

function ProtectedRoute({children}){
   const {user,loading}=useContext(Authcontext);
   if(loading){
    return <h1>Loading ...</h1>;
   } 
   if(!user){
    return <Navigate to="/user/login"/>;
   }
return children;
}
export default ProtectedRoute;