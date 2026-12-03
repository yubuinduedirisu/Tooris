import { SCHOOLS } from "@/lib/schools";
export default function Owner() {
  return (
    <div style={{padding:20}}>
      <h1>TOORIS - Owner Dashboard</h1>
      <p>Owner: Mamerika | ALL Schools</p>
      {Object.entries(SCHOOLS).map(([code, s]: any) => (
        <div key={code} style={{border:"1px solid #ccc", padding:10, marginBottom:10}}>
          <h3>{s.name}</h3>
          <p>Code: {code}</p>
          <a href={`/dashboard?code=${code}`}><button>Enter {s.name}</button></a>
        </div>
      ))}
      <br/><a href="/admin/add-school"><button>+ ADD NEW SCHOOL</button></a>
    </div>
  );
}
