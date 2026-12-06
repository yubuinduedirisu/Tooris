"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register(){
 const router = useRouter();
  const [name,setName]=useState("");
   const [email,setEmail]=useState("");
    const [role,setRole]=useState("STUDENT");
     const [password,setPassword]=useState("");
      const [accessCode,setAccessCode]=useState("");
       const [msg,setMsg]=useState("");

        async function submit(){
           setMsg("Creating...");
              const res = await fetch("/api/auth/register",{
                   method:"POST",
                        headers:{"Content-Type":"application/json"},
                             body: JSON.stringify({name,email,password,accessCode,role})
                                });
                                   const data = await res.json();
                                      if(!res.ok){ setMsg(data.error || "Failed"); return; }
                                         setMsg("Success! Go to Login");
                                            setTimeout(()=>router.push("/login"),1000);
                                             }

                                              return(<main style={{padding:20,maxWidth:400,margin:"0 auto",fontFamily:"sans-serif"}}>
                                               <h1>Register</h1>
                                                <input placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} style={{display:"block",width:"100%",padding:12,marginTop:10}}/>
                                                 <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{display:"block",width:"100%",padding:12,marginTop:10}}/>
                                                  <select value={role} onChange={e=>setRole(e.target.value)} style={{display:"block",width:"100%",padding:12,marginTop:10}}>
                                                   <option value="STUDENT">Student</option>
                                                    <option value="TEACHER">Teacher</option>
                                                     <option value="SCHOOL_OWNER">School-Owner</option>
                                                      <option value="BUSINESS_OWNER">Business-Owner</option>
                                                       <option value="PARENT">Parent</option>
                                                        <option value="VENDOR">Vendor</option>
                                                         <option value="BUYER">Buyer</option>
                                                          </select>
                                                           <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{display:"block",width:"100%",padding:12,marginTop:10}}/>
                                                            <input placeholder="Access Code - e.g. TEST1234" value={accessCode} onChange={e=>setAccessCode(e.target.value)} style={{display:"block",width:"100%",padding:12,marginTop:10}}/>
                                                             <button onClick={submit} style={{width:"100%",padding:14,marginTop:14,background:"#000",color:"#fff",borderRadius:10}}>Create Account</button>
                                                              <p>{msg}</p>
                                                               </main>)
                                                               }