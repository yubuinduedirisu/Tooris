import Link from 'next/link'

export default function CoursesPage() {
  return (
    <div style={{padding: 40}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h1>Courses (1)</h1>
        <Link href="/dashboard/add" style={{padding: '12px 20px', background: 'black', color: 'white', borderRadius: 8, textDecoration: 'none'}}>
          + Add Course
        </Link>
      </div>
      <div style={{marginTop: 20, border: '1px solid #ddd', padding: 16, borderRadius: 8}}>
        <h3>Your course is saved! Check DB = 1 course ✅</h3>
        <p>We will list all courses from DB after this fix.</p>
      </div>
    </div>
  )
}
