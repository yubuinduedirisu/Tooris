"use client";
import { useState } from "react";
export default function Student(){
 const [tab,setTab]=useState("tutor");
 const [q,setQ]=useState(""); const [ans,setAns]=useState(""); const [loading,setLoading]=useState(false);
 const [topic,setTopic]=useState("Maths"); const [quiz,setQuiz]=useState<any>(null);
 const [recs,setRecs]=useState<string[]>([]);
 const call=async(url:string,body:any,setter:(v:any)=>void)=>{
   setLoading(true); try{ const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}); const j=await r.json(); setter(j); }catch{ setter({error:"Failed"}); } setLoading(false);
 };
 return(<main style={{padding:20,fontFamily:"sans-serif",maxWidth:700,margin:"0 auto"}}>
  <h1>TOORIS</h1><h2>Student | Class: JSS 1</h2>
  <div style={{display:"flex",gap:8}}>{["tutor","practice","recommend"].map((t: any) =>(<button key={t} onClick={()=>setTab(t)} style={{padding:"8px 14px",borderRadius:8,background:tab===t?"#111":"#eee",color:tab===t?"#fff":"#111"}}>{t}</button>))}</div>
  {tab==="tutor"&&(<div style={{marginTop:16}}><h3>AI Tutor</h3><textarea value={q} onChange={e=>setQ(e.target.value)} placeholder="Ask e.g. Explain fractions..." style={{width:"100%",height:80,padding:10}}/><br/><button onClick={()=>call("/api/ai/tutor",{question:q},(j)=>setAns(j.answer||j.error||JSON.stringify(j)))} disabled={loading||!q} style={{padding:10,marginTop:8}}>{loading?"Thinking...":"Ask Tutor"}</button>{ans&&<div style={{background:"#f5f5f5",padding:14,marginTop:12,whiteSpace:"pre-wrap"}}>{ans}</div>}</div>)}
  {tab==="practice"&&(<div style={{marginTop:16}}><h3>Practice Quiz</h3><input value={topic} onChange={e=>setTopic(e.target.value)} style={{padding:10}}/><button onClick={()=>call("/api/ai/practice",{topic,level:"JSS1"},setQuiz)} disabled={loading} style={{padding:10,marginLeft:8}}>{loading?"Generating...":"Generate Quiz"}</button>{quiz&&<pre style={{background:"#f5f5f5",padding:14,marginTop:12,whiteSpace:"pre-wrap"}}>{JSON.stringify(quiz,null,2)}</pre>}</div>)}
  {tab==="recommend"&&(<div style={{marginTop:16}}><h3>Recommendations</h3><button onClick={()=>call("/api/ai/recommend",{scores:[{subject:"Maths",score:85},{subject:"English",score:60}],interests:["Maths"]},(j)=>setRecs(j.recommendations||[]))} disabled={loading} style={{padding:10}}>{loading?"Loading...":"Get Recommendations"}</button>{recs.map((r: any, i: any) =>(<div key={i} style={{background:"#eee",padding:12,marginTop:8,borderRadius:8}}>{r}</div>))}</div>)}
 </main>);
}
