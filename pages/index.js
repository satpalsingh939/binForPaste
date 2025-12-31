import {useState} from "react";

export default function Home(){
  const [content,setContent]=useState("");
  const [ttl,setTtl]=useState("");
  const [views,setViews]=useState("");
  const [link,setLink]=useState("");

  const createPaste=async()=>{
    const res = await fetch("/api/pastes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content,ttl_seconds:Number(ttl)||undefined,max_views:Number(views)||undefined})});
    const data = await res.json();
    if(data.url) setLink(data.url);
    else alert(data.error);
  }

  return <div style={{padding:"20px",fontFamily:"sans-serif"}}>
    <h2>Create Paste</h2>
    <textarea rows="6" style={{width:"100%"}} value={content} onChange={e=>setContent(e.target.value)} />
    <input placeholder="TTL seconds" value={ttl} onChange={e=>setTtl(e.target.value)} />
    <input placeholder="Max views" value={views} onChange={e=>setViews(e.target.value)} />
    <button onClick={createPaste}>Create</button>
    {link && <p>Link: <a href={link}>{link}</a></p>}
  </div>
}

