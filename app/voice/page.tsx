"use client"; import {useState,useRef} from "react";
export default function Voice(){
const [on,setOn]=useState(false); const [muted,setMuted]=useState(false);
const streamRef=useRef<any>(null);
const join=async()=>{ try{ const s=await navigator.mediaDevices.getUserMedia({audio:true}); streamRef.current=s; setOn(true); }catch(e){ alert("Mic blocked. Allow microphone"); } };
const leave=()=>{ if(streamRef.current){ streamRef.current.getTracks().forEach((t:any)=>t.stop()); } setOn(false); };
const toggleMute=()=>{ if(streamRef.current){ streamRef.current.getAudioTracks().forEach((t:any)=>{ t.enabled=!t.enabled; }); setMuted(!muted); } };
return <main style={{padding:20,maxWidth:600,margin:"auto",fontFamily:"sans-serif",textAlign:"center"}}><h1>Voice Class</h1><p>{on?"Live - Mic On":"Not Joined"}</p><button onClick={join} style={{padding:12,background:"#000",color:"#fff",borderRadius:8,margin:5}}>Join Voice</button><button onClick={toggleMute} style={{padding:12,border:"1px solid #000",borderRadius:8,margin:5}}>{muted?"Unmute":"Mute"}</button><button onClick={leave} style={{padding:12,background:"red",color:"#fff",borderRadius:8,margin:5}}>Leave</button><br/><a href="/face-one">Back to Face One</a></main>
}
