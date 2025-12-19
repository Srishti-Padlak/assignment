import React,{useEffect,useState} from 'react';
const API = process.env.REACT_APP_API || "http://localhost:5000";

function App(){
  const [projects,setProjects]=useState([]);
  const [clients,setClients]=useState([]);
  const [email,setEmail]=useState("");

  useEffect(()=>{
    fetch(API+"/projects").then(r=>r.json()).then(setProjects);
    fetch(API+"/clients").then(r=>r.json()).then(setClients);
  },[]);

  const subscribe=async()=>{
    await fetch(API+"/subscribe",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email})
    });
    alert("Subscribed");
  };

  return (
    <div>
      <h1>Landing Page</h1>

      <h2>Our Projects</h2>
      {projects.map(p=>(
        <div key={p._id}>
          <img src={API+"/"+p.image} width="200"/>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
        </div>
      ))}

      <h2>Happy Clients</h2>
      {clients.map(c=>(
        <div key={c._id}>
          <img src={API+"/"+c.image} width="150"/>
          <p>{c.description}</p>
          <b>{c.name}</b> - {c.designation}
        </div>
      ))}

      <h2>Newsletter</h2>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
      <button onClick={subscribe}>Subscribe</button>
    </div>
  );
}
export default App;
