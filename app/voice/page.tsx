"use client";
import { useRef, useState } from "react";
export default function Voice(){
 const [joined,setJoined]=useState(false);
 const [muted,setMuted]=useState(false);
 const [hand,setHand]=useState(false);
 const streamRef=useRef<MediaStream|null>(null);
 const audioRef=useRef<HTMLAudioElement|null>(null);
 const join=async()=>{
  try{
   const s=await navigator.mediaDevices.getUserMedia({audio:true, video:false});
   streamRef.current=s;
   if(audioRef.current){ audioRef.current.srcObject=s; }
   setJoined(true);
  }catch(e){ alert("Mic blocked. Allow microphone to join voice class."); }
 };
 const leave=()=>{ streamRef.current?.getTracks().forEach(t=>t.stop()); setJoined(false); setMuted(false); setHand(false); };
 const toggleMute=()=>{ stream
