import "../styles/auth.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
const BASE_URL = "https://task-manager-cpgi.onrender.com";

function Login(){
  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  

  const login = async ()=>{
    const res = await axios.post(`${BASE_URL}/api/auth/login`,{
  email,
  password
});

    alert(res.data);

    if(res.data === "Login success"){
      navigate("/dashboard");
    }
  };

  return(
    <div className="container">
      <div className="form-box">
        <h2>Login</h2>

        <input 
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input 
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={login}>Login</button>

        <div className="link">
          Don't have an account? 
          <span onClick={()=>navigate("/signup")}> Signup</span>
        </div>
      </div>
    </div>
  );
  useEffect(() => {
  const light = document.createElement("div");
  light.className = "cursor-light";
  document.body.appendChild(light);

  const move = (e) => {
    light.style.left = e.clientX + "px";
    light.style.top = e.clientY + "px";
  };

  document.addEventListener("mousemove", move);

  return () => {
    document.removeEventListener("mousemove", move);
    document.body.removeChild(light);
  };
}, []);
}

export default Login;