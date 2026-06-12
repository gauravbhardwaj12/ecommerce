import { Link } from "react-router-dom";
import Verifyseller from "../../Components/Verifyseller";
import { useEffect, useState } from "react";
import Product from "../../Components/Product";
import "./sellerdashboard.css";

function SellerDashboard(){
  const [products,setProducts]=useState([]);
  Verifyseller();
  const token=localStorage.getItem("token");
  useEffect(()=>{
    fetch("http://localhost:3200/seller/products",{
      method:"GET",
      headers:{
        Authorization:`JWT ${token}`
      }
    })
    .then((d)=>d.json())
    .then((data)=>{setProducts(data.products);})
    .catch((e)=>console.log("error",e));
  },[]);
  
    return(<>
    Welcome to the seller dashbaord .
    <Link className="bg-green-400" to={'/seller/addproduct'}>Add Product</Link>

    {products.map((product)=>{
      return(<>
      <div className="sellerproductlisting">
           <Product product={product}/>
      </div>
      
      </>)
    })}
    
    </>);
}
export default SellerDashboard;