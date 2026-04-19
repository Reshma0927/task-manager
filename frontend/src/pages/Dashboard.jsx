import { useState, useEffect } from "react";
import axios from "axios";
const BASE_URL = "https://task-manager-cpgi.onrender.com";

function Dashboard(){

  const [task,setTask] = useState("");
  const [tasks,setTasks] = useState([]);

  const userId = "123"; // simple for now

  // ADD TASK
  const addTask = async ()=>{
   await axios.post(`${BASE_URL}/api/tasks/add`,{
      title: task,
      userId
    });
    getTasks();
  };

  // GET TASKS
  const getTasks = async ()=>{
  try{
const res = await axios.get(`${BASE_URL}/api/tasks/${userId}`);    console.log(res.data); // 👈 ADD THIS
    setTasks(res.data);
  }catch(err){
    console.log(err); // 👈 ADD THIS
  }
};

  // DELETE TASK
  const deleteTask = async (id)=>{
await axios.delete(`${BASE_URL}/api/tasks/${id}`);    getTasks();
  };

  useEffect(()=>{
    getTasks();
  },[]);

return(
  <div className="dashboard">

    {/* Sidebar */}
    <div className="sidebar">
      <h2>🚀 Task App</h2>
      <p>Welcome User</p>
    </div>

    {/* Main Content */}
    <div className="main">
      <h2>Your Tasks</h2>

      <div className="task-input">
        <input 
          placeholder="Add a new task..."
          onChange={(e)=>setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="task-grid">
        {tasks.map(t=>(
          <div key={t._id} className="task-card">
            <p>{t.title}</p>
            <button 
              className="delete-btn"
              onClick={()=>deleteTask(t._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  </div>
);
}

export default Dashboard;