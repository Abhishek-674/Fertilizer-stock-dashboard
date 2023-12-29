import React from "react";
import './sell_details.css'
import { useEffect,useState } from "react";
const Sell_details=()=>{
    const [details,setDetails]=useState([]);
    useEffect(()=>{
          getsell_list();
    },[])

    const getsell_list=async ()=>{
        let result= await fetch("http://localhost/sell_details");
        result= await result.json();
        setDetails(result);

    }


    const search_handler=async(event)=>{
        // ("" + e.target.value).toUpperCase ()}
        let key=(event.target.value)
        if(key)
        {
          let result=await fetch(`http://localhost/search_sell/${key}`)
          result= await result.json();
          if(result)
          {
            setDetails(result);
          }
         
        }
        else
        {
          getsell_list();
        }
       
  
      }

    return (
          <>
         <div className="details-div">
            <div className="details_heading_outer">
            <h1>Details of products sold</h1>
            <input type="text"onChange={search_handler} placeholder="Search"/>
            </div>
         <div className="details_inner_div">
       
         <ul className="details_heading label">
                <li>S.No</li>
                <li>Customer Name</li>
                <li>Father's Name</li>
                <li>Address</li>
                <li>Product name</li>
                <li>Quantity</li>
                <li>Amount</li>
                <li>Date</li>
            </ul>
          
        

            {
             details.length>0?
                details.map((item,index)=>
                <ul className="details_heading value" >
                    <li>{index+1}</li>
                    <li>{item.customer}</li>
                    <li>{item.father_name}</li>
                    <li>{item.address}</li>
                    <li>{item.product}</li>
                    <li>{item.cus_quantity}</li>
                    <li>{item.amount}</li>
                    <li>{item.date}</li>
                    {/* <li> <Link to={"/sell/"+item._id}>
                    <button>Sell</button>
                    </Link></li>
                   <li> <Link to={"/update/"+item._id}>Update</Link></li>
                   <li> <button onClick={()=>deleteProduct(item._id,item.name)}>Delete</button></li> */}
                   
                   
                   
                </ul>)
                :<h1>No Selling details Found</h1>
            }

            
         </div>
         </div>
        
          </>
    )
};
export default Sell_details;