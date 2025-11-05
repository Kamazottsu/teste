
import useSWR from 'swr'
import '../styles/globals.css'
const fetcher = (url)=> fetch(url).then(r=>r.json())
export default function Feed(){
  const {data: posts} = useSWR('/api/posts', fetcher, {refreshInterval: 3000})
  return (
    <div className="container">
      <div className="header"><h2>Feed</h2><a className="btn" href="/upload">Novo Post</a></div>
      <div style={{marginTop:12}}>
        {posts?.map(p=>(
          <div className="card feed-item" key={p.id}>
            <strong>{p.user}</strong>
            <p>{p.text}</p>
            {p.media && <video className="video" controls src={p.media}></video>}
            <div style={{display:'flex',gap:10,marginTop:8}}>
              <button onClick={async ()=> { await fetch('/api/posts/like',{method:'POST',body:JSON.stringify({id:p.id}),headers:{'Content-Type':'application/json'}}); }}>Curtir ({p.likes})</button>
              <a href={'/post/'+p.id}>Abrir</a>
            </div>
          </div>
        ))}
        {!posts && <p>Carregando...</p>}
      </div>
    </div>
  )
}
