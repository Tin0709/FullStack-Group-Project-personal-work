import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext.jsx";
import { removeProduct, selectByVendor } from "../store/productsSlice";
import { getVendorId } from "../utils/currentVendorId";

export default function VendorProducts(){
  const { user } = useAuth();
  const vendorId = getVendorId(user);
  const products = useSelector(selectByVendor(vendorId));
  const d = useDispatch();

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <h2 style={{margin:0}}>My Products</h2>
        <a href="/vendor/products/new" className="btn">Add Product</a>
      </div>

      {!products.length && (
        <div className="card" style={{color:"var(--muted)"}}>You haven’t added any products yet.</div>
      )}

      <div className="grid cols-3">
        {products.map(p=>(
          <div key={p.id} className="card" style={{display:"grid",gap:8}}>
            <div style={{height:120,background:"#0c0f14",borderRadius:12}} />
            <b>{p.name}</b>
            <div style={{color:"var(--muted)"}}>${p.price.toFixed(2)}</div>
            <div style={{display:"flex",gap:8}}>
              {/* edit could be added later */}
              <button className="btn ghost" onClick={()=>d(removeProduct(p.id))}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
