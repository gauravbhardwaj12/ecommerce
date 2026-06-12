import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { additem } from "../Store/Cartslice";

function SingleProduct(){
    const dispatch=useDispatch();
    const {id}=useParams();
    const [product,setProduct]=useState('');
    useEffect(()=>{
    fetch(`http://localhost:3200/product/${id}`)
    .then((d)=>d.json())
    .then((data)=>setProduct(data.product))
    .catch((e)=>console.log("error",e))

    },[]);
    function handleaddtocart(product){
        dispatch(additem(product));
    }
    return(<>
    This is the information about product
   <h2>{product.name}</h2>
   <p>{product.price}</p>
   <img src={`http://localhost:3200/uploads/${product.file}`} alt="" width="100px" height="100px" />
   <button className="bg-green-400 my-5 p-2" onClick={()=>handleaddtocart(product)}>Add to cart</button>
    </>)
}
export default SingleProduct;