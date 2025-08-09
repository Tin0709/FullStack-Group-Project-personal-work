import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

export default function ProductCard({ p }){
  const d = useDispatch();
  return (
    <div className="card" style={{display:"grid",gap:8}}>
      <div style={{height:140,background:"#0c0f14",borderRadius:12}} />
      <b>{p.name}</b>
      <div style={{color:"var(--muted)"}}>${p.price.toFixed(2)}</div>
      <div style={{display:"flex",gap:8}}>
        <Link className="btn ghost" to={`/products/${p.id}`}>Details</Link>
        <button className="btn" onClick={()=>d(addToCart(p.id))}>Add to cart</button>
      </div>
    </div>
  );
}
