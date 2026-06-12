import { useEffect } from "react";
import { useState } from "react";
import Verifyseller from "../../../Components/Verifyseller";

function Addproduct(){
  Verifyseller();
 
    const [name,setName]=useState('');
    const [desc,setDesc]=useState('');
    const [price,setPrice]=useState('');
    const [file,setFile]=useState(null);
    const formdata=new FormData();
    formdata.append("name",name);
    formdata.append("desc",desc);
    formdata.append("price",price);
    formdata.append("file",file);
    const token=localStorage.getItem("token");
    function handleaddproduct(e){
         e.preventDefault();
        fetch("http://localhost:3200/addproduct",{
      method:"POST",
      headers:{
       Authorization:`JWT ${token}`
      },
      body:formdata
    })
    .then((d)=>d.json())
    .then((finaldata)=>console.log(finaldata))
    .catch((e)=>console.log("error",e));

    }

    
    return(<>
    Enter the details of the new product
    <form action="" onSubmit={handleaddproduct}>
      <div>
        <label htmlFor="">Product Name</label><input type="text" onChange={(e)=>setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="">Product Description</label><textarea onChange={(e)=>setDesc(e.target.value)}/>
      </div>
      <div>
        <label htmlFor="">Product price</label><input type="number" onChange={(e)=>setPrice(e.target.value)} />
      </div>
      <div><label htmlFor="">Product image</label><input type="file" name="" id="" onChange={(e)=>setFile(e.target.files[0])} /></div>
      
      <button className="bg-green-400 p-2 m-2" type="submit">Add product</button>
    </form>
    </>)
}

export default Addproduct;