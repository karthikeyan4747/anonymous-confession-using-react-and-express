import { useState , useEffect} from 'react';

export default function App(){
  const [text,settext] = useState("");
  const [messages,setmessages] = useState([]);


  async function Send(){
    if(!text) return;

    await fetch("http://localhost:3000/confessions",
      {
        method:"POST",
        headers:{"Content-Type" : "application/json"},
        body:JSON.stringify({text})
      }
    )
    settext("");
    load();

  }



  async function load(){
    const res = await fetch("http://localhost:3000/confessions");
    const data = await res.json();
    setmessages(data) 
  }

  useEffect(()=>{
    load();
  },[]);


  return(
    <div>
      <h1>Anonymous confession</h1>
      <hr></hr>
      <input placeholder='Confession...' value={text} onChange={(e)=> settext(e.target.value)}/>
      <button onClick={Send}>Send confession</button>
      <ul>
        {messages.map((m,i)=>(<li key={i}>{m}</li>))}
      </ul>
    </div>
  )
}
