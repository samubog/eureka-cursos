import useSWR from 'swr'
import Link from 'next/link'
const fetcher = (url)=> fetch(url).then(r=>r.json())

export default function Home(){
  const { data } = useSWR('/api/courses', fetcher)
  const courses = data?.courses || []
  return (
    <div className="container">
      <div className="banner">
        <h1 style={{margin:0}}>EUREKA</h1>
        <p style={{marginTop:6}}>Tu biblioteca de cursos — +200 cursos</p>
      </div>
      <h2>Últimos cursos</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:16 }}>
        {courses.slice(0,12).map(c=>(
          <Link key={c.id} href={'/course/'+c.id}>
            <a className="course-card">
              <h3 style={{margin:0}}>{c.title}</h3>
              <p style={{fontSize:13, color:'#6b7280'}}>{c.description}</p>
              <p style={{fontSize:12, color:'#9ca3af'}}>Horas: {c.hours} • Módulos: {c.modules}</p>
            </a>
          </Link>
        ))}
      </div>
    </div>
  )
}
