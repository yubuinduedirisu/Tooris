import { SCHOOLS } from "@/lib/schools";
export default function Page({ searchParams }: { searchParams: { code?: string } }) {
  const code = searchParams.code || "1F2n3s4b5b6";
  const school = SCHOOLS[code];
  if (!school) return <div style={{padding:20}}><h1>Wrong Code</h1></div>;
  return (<div style={{padding:20}}><h1>{school.name}</h1><p>Code: {code} | TOORIS | Owner: Mamerika</p><h2>teacher Dashboard</h2><p>Welcome to {school.name} - teacher Dashboard</p><a href="/dashboard?code={$code}"><button>Back</button></a></div>);
}
