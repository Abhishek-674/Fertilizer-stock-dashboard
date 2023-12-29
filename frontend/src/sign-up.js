import React from "react";
import './sign_up.css'
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
const Sign_up=()=>{
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate();
 


    const dataentry_intodb=async ()=>{
        console.warn(name,email,password)
        let result= await fetch('http://localhost/sign_up',{  //using th api developed by app.post method in backend 
            method:'post',
            body: JSON.stringify({name,email,password}),
            headers:{
                'Content-Type':'application/json'
            },

        });
        result=await result.json()
        localStorage.setItem("user",JSON.stringify(result));
        navigate('/')
      
        // window.location.reload();

    }

    useEffect(()=>{
        const auth=localStorage.getItem('user');
        if(auth)
        {
          navigate('/');
        }
    })


   return(
    <div className="signup_body">
        <div className="signup-div">
        <h1>Sign-up</h1>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter your name"/>
        <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter your email"/>
        <input type="password" value={password}  onChange={(e)=>setPassword(e.target.value)} placeholder="Enter your passworld"/>
        <button onClick={dataentry_intodb}  className="signup_button" type="button">Sign up</button>
    </div>
    </div>
  
   )
}
export default Sign_up;