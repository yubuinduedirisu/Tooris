"use client";
import { useRef, useState } from "react";
type Msg={id:number;type:"text"|"voice";text?:string;url?:string;who:string};
export default function Chat(){
const [msgs,setMsgs]=useState<Msg[]>([{id:1,type:"text",text:"Welcome to Tooris Class Chat",who:"Teacher"}]);
const [input,setInput]=useState(""); const [rec,setRec]=useState(false);
const recRef=useRef<MediaRecorder|null>(null); const chunksRef=useRef<Blob[]>([]);
const send=()=>{if(!input.trim())return; setMsgs(m=>[...m,{id:Date.now(),type:"text",text:input,who:"You"}]); setInput("");};
const toggleRec=async()=>{ if(rec){recRef.current?.stop(); setRec(false); return;}
try{ const s=await navigator.mediaDevices.getUserMedia({audio:true}); const r=new MediaRecorder(s); recRef.current=r; chunksRef.current=[];
r.ondataavailable=e=>{if(e.data.size>0)chunksRef.current.push(e.data)};
r.onstop=()=>{const url=URL.createObjectURL(new Blob(chunksRef.current,{type:"audio/webm"})); setMsgs(m=>[...m,{id:Date.now(),type:"voice",url,who:"You"}]); s.getTracks().forEach((t: any) =>t.stop());};
r.start(); setRec(true);}catch{alert("Allow mic");}};
return <main style={{padding:20,maxWidth:600,margin:"auto",fontFamily:"sans-serif"}}><h1>10. Chat + Voice Notes</h1>
<div style={{border:"1px solid #ddd",borderRadius:12,padding:12,minHeight:250}}>{msgs.map((m: any) =><div key={m.id} style={{textAlign:m.who==="You"?"right":"left",margin:"8px 0"}}><small>{m.who}</small><br/>{m.type==="text"?<span style={{background:m.who==="You"?"#000":"#eee",color:m.who==="You"?"#fff":"#000",padding:"8px 12px",borderRadius:12,display:"inline-block"}}>{m.text}</span>:<audio controls src={m.url} style={{width:220}}/>}</div>)}</div>
<div style={{display:"flex",gap:8,marginTop:12}}><input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Type..." style={{flex:1,padding:12,borderRadius:8,border:"1px solid #ddd"}}/><button onClick={toggleRec} style={{padding:12,borderRadius:8,background:rec?"red":"#eee"}}>{rec?"Stop":"🎙️"}</button><button onClick={send} style={{padding:12,background:"#000",color:"#fff",borderRadius:8}}>Send</button></div><p><a href="/voice">Voice Class</a> | <a href="/group-voice">Group Voice →</a></p></main>
}
