import productModel from "../model/product.model.js";

export async function addproduct(req,res){
    const {name,desc,price}=req.body;
    
     const product= new productModel({
        name,
        desc,
        price,
        "file":req.file.filename,
        "sellerId":req.seller.id
     });
     product.save()
     .then(()=>{
        res.json({success: true,
      product:product
        })
     })
     .catch((e)=>console.log("error",e)) 
}

//get all products 
export async function getproducts(req,res){
   const products=await productModel.find();
   res.status(200).json({success:true,products:products});
}


// fetching single product info

export async function singleproduct(req,res){
const id=req.params.id;
const product=await productModel.findById({"_id":id});
product.sellerId=null;
res.status(200).json({product:product});
}