import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { selectFiltered } from "../store/productsSlice";
import ProductCard from "../components/ProductCard";

export default function Products(){
  const [q, setQ] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const products = useSelector(useMemo(()=>selectFiltered(q, min, max), [q,min,max]));

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <div className="card" style={{marginBottom:14, display:"grid", gap:10}}>
        <h2 style={{margin:0}}>Products</h2>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          <input placeholder="Search name…" value={q} onChange={e=>setQ(e.target.value)}
                 style={{padding:10,borderRadius:10,border:"1px solid #2a3140",background:"#0c0f14",color:"white"}} />
          <input placeholder="Min $" value={min} onChange={e=>setMin(e.target.value)}
                 style={{width:120,padding:10,borderRadius:10,border:"1px solid #2a3140",background:"#0c0f14",color:"white"}} />
          <input placeholder="Max $" value={max} onChange={e=>setMax(e.target.value)}
                 style={{width:120,padding:10,borderRadius:10,border:"1px solid #2a3140",background:"#0c0f14",color:"white"}} />
        </div>
      </div>

      <div className="grid cols-3">
        {products.map(p => <ProductCard key={p.id} p={p} />)}
        {!products.length && <div style={{color:"var(--muted)"}}>No items match your filters.</div>}
      </div>
    </div>
  );
}
