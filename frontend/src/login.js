import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";
const Login = () => {
  useEffect(() => {
    const auth = localStorage.getItem("user");
    if (auth) {
      navigate("/");
    }
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handle_login = async () => {
    let result = await fetch("http://localhost/login", {
      //using th api developed by app.post method in backend
      method: "post",
      body: JSON.stringify({ email, password }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    result = await result.json();
    if (result.name) {
      localStorage.setItem("user", JSON.stringify(result));
      navigate("/");
    } else alert("please enter correct login details");
    console.log(result);
  };

  return (
    <div className="login_body">
      <div className="image_div">
        
      </div>
      <div className="login-div">
        <h1>Please Login</h1>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your passworld"
        />
        <button onClick={handle_login} className="login_button" type="button">
          Login
        </button>
      </div>
    </div>
  );
};
export default Login;
