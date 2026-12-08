"use client";import {useState} from 'react';import {useRouter} from 'next/navigation';
export default function FaceOne(){
const r=useRouter();const [f,setF]=useState<Record<string,string>>({name:'',phone:'',gmail:'',admission:'',regcode:'',age:'',sex:'',country:'Nigeria',middle:'',nick:'',guardianPhone:'',marital:'Single',husbandPhone:''});
const [mode,setMode]=useState('new');const [email,setEmail]=useState('');const [pass,setPass]=useState('');const [photo,setPhoto]=useState('');
const under17=parseInt(f.age||'0')<17&&f.age!=='';
const update=(k:string,v:string)=>setF(p=>({...p,[k]:v}));
const submitNew=(e: React.FormEvent)=>{e.preventDefault();
 const missing=['name','phone','gmail','admission','regcode','age','sex','country'].filter(k=>!f[k]);
 if(missing.length>0){alert('Create Account incomplete. Missing: '+missing.join(', ')+'. You cannot enter Next Step.');return;}
 if(under17&&!f.guardianPhone){alert('Below 17: Guardian phone + signature / written permission required.');return;}
 if(f.marital==='Married'&&!f.husbandPhone){alert('Married: Husband phone required.');return;}
 localStorage.setItem('face1',JSON.stringify(f));localStorage.setItem('face1_pass',pass||'face1pass');
 r.push('/face-two');
};
const submitMissingCode=(e: React.MouseEvent)=>{e.preventDefault();localStorage.setItem('face1_partial',JSON.stringify(f));r.push('/face-two?nocode=1');};
return(<main style={{padding:20,maxWidth:520,margin:'0 auto',fontFamily:'sans-serif'}}>
<h2 style={{textAlign:'center'}}>TRS ◆ TOORIS - Create Account - Need help? Tap (?) beside any field.</h2>
<p style={{textAlign:'center',fontSize:13,color:'#555'}}>New Users / Existing Users. No platform access yet.</p>
<div style={{display:'flex',gap:8}}><button onClick={()=>setMode('new')} style={{flex:1,padding:12,background:mode==='new'?'#000':'#eee',color:mode==='new'?'#fff':'#000',borderRadius:8}}>New User</button><button onClick={()=>setMode('existing')} style={{flex:1,padding:12,background:mode==='existing'?'#000':'#eee',color:mode==='existing'?'#fff':'#000',borderRadius:8}}>Existing User</button></div>
{mode==='existing'?<form onSubmit={(e)=>{e.preventDefault();if(!email||!pass){alert('Name/Email + Password required');return;}localStorage.setItem('existing_user',JSON.stringify({email,pass}));r.push('/face-three');}} style={{marginTop:16}}>
<label>Name or Email *</label><input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 12px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Password *</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 12px',borderRadius:8,border:'1px solid #ccc'}} />
<p style={{fontSize:12}}>Ordinary users: Name/Email + Password only. Go directly to Dashboard. Admin/Staff: extra security required on Dashboard.</p>
<button style={{width:'100%',padding:14,background:'#000',color:'#fff',borderRadius:8}}>Continue to Dashboard →</button></form>:
<form onSubmit={submitNew} style={{marginTop:16}}>
<label>Name *</label><input value={f.name} onChange={e=>update('name',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Phone Number *</label><input value={f.phone} onChange={e=>update('phone',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Gmail Address *</label><input value={f.gmail} onChange={e=>update('gmail',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Admission Number *</label><input value={f.admission} onChange={e=>update('admission',e.target.value)} placeholder="Admission Code" style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Registration Code *</label><input value={f.regcode} onChange={e=>update('regcode',e.target.value)} placeholder="Pre-registration Number" style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Age *</label><input type="number" value={f.age} onChange={e=>update('age',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Sex *</label><select value={f.sex} onChange={e=>update('sex',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8}}><option value="">Select</option><option>Male</option><option>Female</option></select>
<label>Country *</label><input value={f.country} onChange={e=>update('country',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Middle Name (Optional)</label><input value={f.middle} onChange={e=>update('middle',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Nickname (Optional)</label><input value={f.nick} onChange={e=>update('nick',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />
<label>Passport Photograph (Optional)</label><input type="file" onChange={e=>setPhoto(e.target.files?.[0]?.name||'')} style={{width:'100%',padding:12,margin:'6px 0 10px'}} />{photo&&<p style={{fontSize:12}}>Selected: {photo}</p>}
<label>Marital Status</label><select value={f.marital} onChange={e=>update('marital',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8}}><option>Single</option><option>Married</option></select>
{f.marital==='Married'&&<><label>Husband Phone / Info</label><input value={f.husbandPhone} onChange={e=>update('husbandPhone',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} /></>}
{(under17||f.marital==='Single')&&<><label>Guardian Phone {under17?'(Required - Below 17)':'(Unmarried - Guardian Info)'}</label><input value={f.guardianPhone} onChange={e=>update('guardianPhone',e.target.value)} style={{width:'100%',padding:12,margin:'6px 0 10px',borderRadius:8,border:'1px solid #ccc'}} />{under17&&<p style={{fontSize:12,color:'red'}}>Below 17: Guardian signature / written permission / confirmation also required.</p>}</>}
<button style={{width:'100%',padding:14,background:'#000',color:'#fff',borderRadius:8,marginTop:6}}>Proceed to Next Step →</button>
<button type="button" onClick={submitMissingCode} style={{width:'100%',padding:12,background:'#fff',border:'1px solid #000',borderRadius:8,marginTop:8}}>Test: Continue WITHOUT Registration Code / Admission Number (Will return in 10s)</button>
</form>}</main>)}
