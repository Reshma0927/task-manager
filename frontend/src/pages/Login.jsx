import "../styles/auth.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = "https://task-manager-cpgi.onrender.com";

function Login(){
  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${BASE_URL}/api/auth/login`, {
        email,
        password
      });

      console.log(res.data);

      navigate("/dashboard"); // ✅ redirect works now

    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  // ✅ FIXED useEffect (MUST be BEFORE return)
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
}

export default Login;