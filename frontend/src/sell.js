import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import './sell.css';

const Sell = () => {
  const params = useParams();
  const [customer, setCustomer] = useState("");
  const [father_name, setFather_name] = useState("");
  const [address, setAddress] = useState("");
  const [product, setProduct] = useState("");
  const [cus_quantity, setCusQuantity] = useState("");
  const [amount, setAmount] = useState("");
  const [sell, setSell] = useState(0);
  const [present, setPresent] = useState(0);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [company, setCompany] = useState("");
  const [quantity, setQuantity] = useState(-1);
  const [error,setError]=React.useState(false);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const navigate = useNavigate();

  const sell_handler1 = async () => {
    console.log("date"+date)
    if(!customer || !father_name ||!address|| cus_quantity<=0||cus_quantity>quantity)
    {
        setError(true);
        return false;
    }
    await sell_handler();
  };

  const get_data1 = async () => {
    try {
      let result = await fetch(`http://localhost/product_list/${params.id}`);
      result = await result.json();
      setPresent(result.quantity);
      console.log("getData1");
      console.log("present= " + present);
      setProduct(result.name)
    } catch (error) {
      console.error(error);
    }
  };

  const sell_handler = async () => {
    console.log("xxxxxxxxxxxxxxx"+price*cus_quantity);
    try {
      let result = await fetch(`http://localhost/sell/${params.id}`, {
        method: 'post',
        body: JSON.stringify({ customer, father_name, address, product, cus_quantity, amount,date }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log("amount "+amount);
      result = await result.json();
      console.log("sell handler");
      console.log("present= " + present);
      console.log("sell= " + sell);

      // Update sell state after selling
      setSell(result.cus_quantity);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    get_data1();
  }, [present]);

  useEffect(() => {
    get_data();
  }, [quantity, sell]);

  useEffect(() => {
    if (quantity !== -1&&sell>0 &&name!=="") {
      console.log(quantity);
      // Update product only when quantity state has been successfully updated
      update_product();
    }
   
  }, [quantity]);

  useEffect(() => {
    setAmount(cus_quantity * price);
  }, [cus_quantity, price]);

  const get_data = async () => {
    try {
      let result = await fetch(`http://localhost/product_list/${params.id}`);
      result = await result.json();
      setName(result.name);
      setPrice(result.price);
      setCompany(result.company);
      setQuantity(present - sell);
      setAmount(cus_quantity*price)
      console.log("after updation");
      console.log("left quantity= " + quantity);
    } catch (error) {
      console.error(error);
    }
  };

  const update_product = async () => {

    try {
      console.log("updateeeeeeeeeeee product");
      let result=await fetch(`http://localhost/product_list/${params.id}`,{
        method:'put',
        body:JSON.stringify({name,price,company,quantity}),
        headers:{
         'Content-Type':"application/json"
        }
     

});
result=await result.json()
navigate("/product_list");
    } catch (error) {
      console.error(error);
    }
    
  };

  return (
    <>
      <div className="sell_div">
        <div className="sell_div_inner">
        <div className="sell_heading">
          <h1>Enter Details Of Product To Sell</h1>
        </div>
        <div className="sell_div_input">
        <input id="product_name" type="text" placeholder="Enter product purchased" value={product} />
          <input type="text" placeholder="Enter customer name" onChange={(e) => setCustomer(e.target.value)} />
          {error&& !customer && <span>Enter Valid Name</span>}
          <input type="text" placeholder="Enter customer fathers name" onChange={(e) => setFather_name(e.target.value)} />
          {error&& !father_name && <span>Enter Valid Father Name</span>}
          <input type="text" placeholder="Enter customer Address" onChange={(e) => setAddress(e.target.value)} />
          {error&& !address && <span>Enter Valid Address</span>}
          <input type="number" placeholder="Enter quantity" onChange={(e) => setCusQuantity(e.target.value)} />
          {error   && <span>Enter Vaild quantity</span>}
          <input type="number" placeholder="Enter total amount" value={cus_quantity*price} onChange={(e) => setAmount(e.target.value)} />
          <input
          type="date"
          placeholder="Enter date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

          
          <button onClick={sell_handler1}>Sell</button>
        </div>
        </div>
       
      </div>
    </>
  );
};

export default Sell;
