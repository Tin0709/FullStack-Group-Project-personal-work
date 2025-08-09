import { Link } from "react-router-dom";
export default function Home(){
  return (
    <div className="container" style={{padding:"28px 0 16px"}}>
      <section className="card" style={{display:"grid",gap:10}}>
        <h1 style={{margin:0}}>Welcome to E-Shop</h1>
        <p style={{color:"var(--muted)"}}>
          Multi-role demo: customers browse products and order, vendors manage items, shippers handle deliveries.
        </p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          <Link className="btn" to="/products">Browse Products</Link>
          <Link className="btn ghost" to="/register/customer">Create an Account</Link>
        </div>
      </section>
    </div>
  );
}
