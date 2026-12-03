"use client"; import { useEffect } from "react";
export default function R(){ useEffect(()=>{ window.location.href="/landing"; },[]); return <main style={{padding:20}}>Redirecting to TOORIS Landing...</main>; }
