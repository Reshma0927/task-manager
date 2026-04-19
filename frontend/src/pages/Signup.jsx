import "../styles/auth.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
const BASE_URL ="https://task-manager-cpgi.onrender.com";

function Signup(){
  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const signup = async ()=>{
    const res = await axios.post(`${BASE_URL}/api/auth/signup`,{
  email,
  password
});

    alert(res.data);
    navigate("/");
  };
  
  return(
    <div className="container">
      <div className="form-box">
        <h2>Signup</h2>

        <input 
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input 
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={signup}>Signup</button>

        <div className="link">
          Already have an account? 
          <span onClick={()=>navigate("/")}> Login</span>
        </div>
      </div>
    </div>
  );
}

export default Signup;