
import { signIn } from 'next-auth/react'
import '../styles/globals.css'
export default function Login(){
  return (
    <div className="container">
      <div className="card">
        <h3>Entrar</h3>
        <p>Login mock disponível. Configure NextAuth para OAuth.</p>
        <div style={{display:'flex',gap:8}}>
          <button onClick={()=>signIn('google')} className="btn">Google</button>
          <button onClick={()=>signIn('github')} className="btn">GitHub</button>
          <button onClick={()=>signIn('discord')} className="btn">Discord</button>
        </div>
      </div>
    </div>
  )
}
