const BASE_URL="http://localhost:3200";
export function fetchapi(endpoint,options){
return fetch(`${BASE_URL}${endpoint}`,{
    headers:{
        "Content-type":"application/json",
        ...options.headers
    },
    credentials:"include",
    ...options
})
.then((d)=>d.json())
.then((data)=> {return data})
.catch((e)=>console.log("error",e))
}