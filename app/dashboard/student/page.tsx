import { SCHOOLS } from "@/lib/schools";
export default function Page({ searchParams }: { searchParams: { code?: string } }) {
  const code = searchParams.code || "1F2n3s4b5b6";
  const school = SCHOOLS[code];
  if (!school) return <div style={{padding:20}}><h1>Wrong Code</h1></div>;
  const subjects = ["English", "Maths", "Science", "Social Studies", "Computer"];
  return (
    <div style={{padding:20}}>
      <h1>{school.name}</h1>
      <p>Code: {code} | TOORIS | Owner: Mamerika</p>
      <h2>Student Dashboard</h2>
      <h3>My Subjects</h3>
      {subjects.map(s => <p key={s}>📚 {s}</p>)}
      <h3>Attendance</h3>
      <p>Present: 18 / 20 Days = 90%</p>
      <h3>Results</h3>
      <p>English: 78 | Maths: 85 | Science: 92</p>
      <br/><a href={`/dashboard?code=${code}`}><button>Back</button></a>
    </div>
  );
}
