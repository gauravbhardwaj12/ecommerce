import { useEffect, useState } from "react";
import { fetchapi } from "../Apis/api";
import Product from "../Components/Product";
import "./Home.css";
function Home(){
const [products,setProducts]=useState([]);
useEffect(()=>{
fetch("http://localhost:3200/products")
    .then((d)=>d.json())
    .then((data)=>setProducts(data.products))
    .catch((e)=>console.log("error",e))
},[])
    
    console.log(products);
    return(<>
    this is the Gaurav-Ecommerce
    <ul className="flex gap-4 m-5 flex-wrap">
        
    {products.map((p,i)=>{
        return(
        <li key={i}>
        <a href={`/product/${p._id}`}>
        <Product product={p}/>
        </a>
        </li>
        )
    })}
    </ul>
    </>);
}
export default Home;