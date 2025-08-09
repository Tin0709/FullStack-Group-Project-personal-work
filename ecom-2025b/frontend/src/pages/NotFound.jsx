import { Link } from "react-router-dom";
export default function NotFound(){
  return (
    <div className="container" style={{padding:"28px 0"}}>
      <div className="card" style={{textAlign:"center"}}>
        <h2 style={{marginTop:0}}>404 — Page not found</h2>
        <p style={{color:"var(--muted)"}}>The page you’re looking for doesn’t exist.</p>
        <Link className="btn" to="/">Go Home</Link>
      </div>
    </div>
  );
}
