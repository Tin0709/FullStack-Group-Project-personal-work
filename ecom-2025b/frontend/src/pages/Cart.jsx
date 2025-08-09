import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, setQty, clearCart } from "../store/cartSlice";
import { selectProducts } from "../store/productsSlice";
import { createOrder } from "../store/ordersSlice";
import { HUBS } from "../utils/hubs";
import { useAuth } from "../context/AuthContext.jsx";

export default function Cart(){
  const d = useDispatch();
  const { user } = useAuth();
  const items = useSelector(s=>s.cart.items);
  const products = useSelector(selectProducts);

  const enriched = items
    .map(i => ({ ...i, product: products.find(p=>p.id===i.id) }))
    .filter(x=>x.product);
  const total = enriched.reduce((sum, i)=> sum + i.product.price * i.qty, 0);

  const placeOrder = () => {
    if(!enriched.length) return;
    const randomHub = HUBS[Math.floor(Math.random()*HUBS.length)]._id;
    const payloadItems = enriched.map(x=>({ id:x.product.id, qty:x.qty }));
    d(createOrder({
      customer: user?.username || "guest",
      items: payloadItems,
      total,
      hub: randomHub
    }));
    d(clearCart());
    alert("Order placed!");
  };

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <div className="card" style={{display:"grid",gap:12}}>
        <h2 style={{margin:0}}>Cart</h2>

        {!enriched.length && <div style={{color:"var(--muted)"}}>Your cart is empty.</div>}

        {enriched.map(({id, qty, product})=>(
          <div key={id} style={{display:"grid",gridTemplateColumns:"1fr auto auto auto",gap:10,alignItems:"center"}}>
            <div>
              <b>{product.name}</b>
              <div style={{color:"var(--muted)"}}>${product.price.toFixed(2)}</div>
            </div>
            <input
              type="number" min="1" value={qty}
              onChange={e=>d(setQty({id, qty: Number(e.target.value)}))}
              style={{width:80,padding:8,borderRadius:10,border:"1px solid #2a3140",background:"#0c0f14",color:"white"}}
            />
            <div>${(product.price*qty).toFixed(2)}</div>
            <button className="btn ghost" onClick={()=>d(removeFromCart(id))}>Remove</button>
          </div>
        ))}

        {enriched.length>0 && (
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
            <b>Total: ${total.toFixed(2)}</b>
            <div style={{display:"flex",gap:10}}>
              <button className="btn ghost" onClick={()=>d(clearCart())}>Clear</button>
              <button className="btn" onClick={placeOrder}>Order</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
