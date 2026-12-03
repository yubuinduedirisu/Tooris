"use client";
import { useState } from "react";
export default function Quiz(){
 const [score,setScore]=useState<number|null>(null);
 return <main style={{padding:24,fontFamily:"sans-serif"}}><h1>Quick Quiz</h1><p>What is 2 + 2?</p>
 <button onClick={()=>setScore(100)} style={{padding:10,margin:4}}>4</button>
 <button onClick={()=>setScore(0)} style={{padding:10,margin:4}}>5</button>
 {score!==null && <p>Score: {score}%</p>}</main>
}
