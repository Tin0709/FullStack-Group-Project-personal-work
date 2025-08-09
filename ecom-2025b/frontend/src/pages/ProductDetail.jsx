import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getById } from "../store/productsSlice";
import { addToCart } from "../store/cartSlice";

export default function ProductDetail(){
  const { id } = useParams();
  const product = useSelector(getById(id));
  const d = useDispatch();

  if(!product) return (
    <div className="container" style={{padding:"28px 0"}}>
      <div className="card">Product not found.</div>
    </div>
  );

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <div className="card" style={{display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:18}}>
        <div style={{height:260,background:"#0c0f14",borderRadius:12}} />
        <div>
          <h2 style={{marginTop:0}}>{product.name}</h2>
          <div style={{color:"var(--muted)"}}>{product.description}</div>
          <h3>${product.price.toFixed(2)}</h3>
          <button className="btn" onClick={()=>d(addToCart(product.id))}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
