
import { useState } from "react";
import { useNavigate } from "react-router-dom";


import { useDispatch } from "react-redux";
import FormField, { TextInput } from "../components/FormField.jsx";
import { addProduct } from "../store/productsSlice";
import { isValidProductName, isPositivePrice, maxLen } from "../utils/validators";
import { useAuth } from "../context/AuthContext.jsx";
import { getVendorId } from "../utils/currentVendorId";

export default function VendorAddProduct(){
  const nav = useNavigate();
  const d = useDispatch();
  const { user } = useAuth();
  const vendor = getVendorId(user);

  const [f, setF] = useState({ name:"", price:"", description:"" });
  const [errs, setErrs] = useState({});

  function validate(){
    const e = {};
    if(!isValidProductName(f.name)) e.name = "Name must be 10–20 characters.";
    if(!isPositivePrice(f.price)) e.price = "Price must be a positive number.";
    if(!maxLen(f.description, 500)) e.description = "Max 500 characters.";
    setErrs(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(e){
    e.preventDefault();
    if(!validate()) return;
    d(addProduct({ vendor, name:f.name.trim(), price:f.price, description:f.description.trim() }));
    nav("/vendor/products", { replace: true });
  }

  const update = (k)=>(e)=>setF(s=>({...s, [k]: e.target.value}));

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <form className="card" onSubmit={onSubmit} style={{maxWidth:560,margin:"0 auto",display:"grid",gap:8}}>
        <h2 style={{marginTop:0}}>Add Product</h2>

        <FormField label="Product Name" error={errs.name}>
          <TextInput value={f.name} onChange={update("name")} placeholder="10–20 chars" />
        </FormField>

        <FormField label="Price (USD)" error={errs.price}>
          <TextInput type="number" step="0.01" value={f.price} onChange={update("price")} placeholder="e.g. 19.99" />
        </FormField>

        <FormField label="Description (optional, ≤ 500)" error={errs.description}>
          <textarea
            value={f.description}
            onChange={update("description")}
            rows={5}
            style={{width:"100%",padding:10,borderRadius:10,border:"1px solid #2a3140",background:"#0c0f14",color:"white"}}
          />
        </FormField>

        {/* image upload is optional in spec; we’ll wire real upload after backend */}
        <button className="btn" type="submit">Create</button>
      </form>
    </div>
  );
}
