import React, { useEffect } from "react";
import {  useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
const Update_product=()=>{
    const [name,setName]=React.useState("");
    const [price,setPrice]=React.useState("");
    const [company,setCompany]=React.useState("");
    const [quantity,setQuantity]=React.useState("");
    const [error,setError]=React.useState(false);
    const params=useParams();
    const navigate = useNavigate();
    useEffect(()=>{
        // console.log(params)
        get_data();
    },[])
   const get_data=async()=>{
    let result=await fetch(`http://localhost/product_list/${params.id}`);
    result =await result.json();
    setName(result.name);
    setPrice(result.price);
    setCompany(result.company);
    setQuantity(result.quantity)
    console.log(result);

   }
  const update_product=async()=>{
    // console.log(name,price,company,quantity)
    let result=await fetch(`http://localhost/product_list/${params.id}`,{
             method:'put',
             body:JSON.stringify({name,price,company,quantity}),
             headers:{
              'Content-Type':"application/json"
             }

    });
    result=await result.json()
      console.log(result);
      navigate("/product_list");
  }
   
    // const add_product_handler= async ()=>{
    //      console.log(name,price,company);
    //     if(!name || !price ||!company)
    //     {
    //         setError(true);
    //         return false;
    //     }

    //      let result= await fetch("http://localhost/add",{
    //         method:'post',
    //         body:JSON.stringify({name,price,company,quantity}),
    //         headers:{
    //             "Content-Type":"application/json"
    //         }
    //      });
    //      result=await result.json();
    //      console.log(result);
    //      alert("product added succefully");
    //      navigate("/product_list")
    // }

    return (
        <>
         <div className="add_product_div">
         <div className="product">
         <h1>Update Products Details</h1>
         <input type="text" placeholder="Enter name of products" value={name} onChange={(e)=>{setName(e.target.value)}}/>
       
         <input type="text" placeholder="Enter price "  value={price} onChange={(e)=>{setPrice(e.target.value)}} />
        
         <input type="text" placeholder="Enter companny"  value={company} onChange={(e)=>{setCompany(e.target.value)}}/>
      
         <input type="number" placeholder="Enter quantity"  value={quantity} onChange={(e)=>{setQuantity(e.target.value)}}/>
        
         <button  onClick={update_product}>Update Products</button>
        </div>
         </div>
       
        </>
       
    )
}
export default Update_product;