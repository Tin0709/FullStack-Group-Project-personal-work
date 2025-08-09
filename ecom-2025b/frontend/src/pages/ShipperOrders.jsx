import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext.jsx";
import { selectActiveByHub, updateOrderStatus } from "../store/ordersSlice";
import { hubName } from "../utils/hubs";

export default function ShipperOrders(){
  const { user } = useAuth();
  const hubId = user?.hub; // set during login
  const orders = useSelector(selectActiveByHub(hubId));
  const d = useDispatch();

  if(!hubId) {
    return <div className="container" style={{padding:"28px 0"}}><div className="card">No hub selected. Log out and log in as a shipper again.</div></div>;
  }

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <h2 style={{margin:0}}>Active Orders — {hubName(hubId)}</h2>
      </div>

      {!orders.length && <div className="card" style={{color:"var(--muted)"}}>No active orders for this hub.</div>}

      <div className="grid cols-3">
        {orders.map(o=>(
          <div key={o.id} className="card" style={{display:"grid",gap:8}}>
            <b>Order #{o.id.slice(0,6).toUpperCase()}</b>
            <div style={{color:"var(--muted)"}}>Customer: {o.customer}</div>
            <div>Items: {o.items.map(i=>`${i.id}×${i.qty}`).join(", ")}</div>
            <div>Total: ${o.total.toFixed(2)}</div>
            <div style={{display:"flex",gap:8}}>
              <button className="btn" onClick={()=>d(updateOrderStatus({id:o.id, status:"delivered"}))}>Mark delivered</button>
              <button className="btn ghost" onClick={()=>d(updateOrderStatus({id:o.id, status:"canceled"}))}>Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
