
import '../styles/globals.css'
import {useState} from 'react'
export default function Upload(){
  const [text,setText] = useState('')
  const [media,setMedia] = useState('/media/placeholder.mp4')
  async function submit(e){
    e.preventDefault()
    const res = await fetch('/api/posts/create',{method:'POST',headers:{'Content-Type':'application/json'},body: JSON.stringify({user:'Anon',text,media})})
    const data = await res.json()
    if(data.ok) window.location='/feed'
  }
  return (
    <div className="container">
      <div className="card">
        <h3>Novo Post</h3>
        <form onSubmit={submit}>
          <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Descrição" style={{width:'100%',height:80}}/>
          <div style={{marginTop:8}}>
            <label>URL do media (use /media/placeholder.mp4 para teste)</label>
            <input value={media} onChange={e=>setMedia(e.target.value)} style={{width:'100%'}} />
          </div>
          <button className="btn" style={{marginTop:8}}>Postar</button>
        </form>
      </div>
    </div>
  )
}
