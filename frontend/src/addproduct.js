import React from "react";
import './addproduct.css'
import { Navigate, useNavigate } from "react-router-dom";
const Addproduct=()=>{
    const [name,setName]=React.useState("");
    const [price,setPrice]=React.useState("");
    const [company,setCompany]=React.useState("");
    const [quantity,setQuantity]=React.useState("");
    const [error,setError]=React.useState(false);

    const navigate = useNavigate();
    const add_product_handler= async ()=>{
        //  console.log(name,price,company);
        if(!name || !price ||!company||!quantity)
        {
            setError(true);
            return false;
        }

         let result= await fetch("http://localhost/add",{
            method:'post',
            body:JSON.stringify({name,price,company,quantity}),
            headers:{
                "Content-Type":"application/json"
            }
         });
         result=await result.json();
         console.log(result);
         alert("product added succefully");
         navigate("/product_list")
    }

    return (
        <>
        <div className="add_product_div">
         <div className="product">
         <h1>Enter Products Details</h1>
         <input type="text" placeholder="Enter name of products" value={name} onChange={(e)=>{setName(e.target.value)}}/>
         {error&& !name && <span>Enter Valid Name</span>}
         <input type="text" placeholder="Enter companny"  value={company} onChange={(e)=>{setCompany(e.target.value)}}/>
         {error&& !company && <span>Enter Valid Name</span>}
         <input type="text" placeholder="Enter price "  value={price} onChange={(e)=>{setPrice(e.target.value)}} />
         {error&& !price && <span>Enter Valid Name</span>}
        
         <input type="number" placeholder="Enter quantity"  value={quantity} onChange={(e)=>{setQuantity(e.target.value)}}/>
         {error&& !quantity && quantity<0 && <span>Enter Valid quantity</span>}
         {/* {error&& !company && <span>Enter Valid Name</span>} */}
         <button onClick={add_product_handler} >Add Product</button>
        </div>
        </div>
        
        </>
       
    )
}
export default Addproduct;