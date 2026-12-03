import { SCHOOLS } from "@/lib/schools";
export default function Dashboard({ searchParams }: { searchParams: { code?: string } }) {
  const code = searchParams.code || "1F2n3s4b5b6";
  const school = SCHOOLS[code];
  if (!school) return <div style={{padding:20}}><h1>Wrong Code</h1><p>Cannot enter TOORIS</p></div>;
  return (
    <div style={{padding:20}}>
      <h1>{school.name}</h1>
      <p>Code: {code} | Owner: Mamerika | TOORIS</p>
      <h2>Select Dashboard</h2>
      <a href={`/dashboard/student?code=${code}`}><button>Student</button></a><br/><br/>
      <a href={`/dashboard/teacher?code=${code}`}><button>Teacher</button></a><br/><br/>
      <a href={`/dashboard/parent?code=${code}`}><button>Parent</button></a><br/><br/>
      <a href={`/dashboard/admin?code=${code}`}><button>Admin</button></a>
    </div>
  );
}
