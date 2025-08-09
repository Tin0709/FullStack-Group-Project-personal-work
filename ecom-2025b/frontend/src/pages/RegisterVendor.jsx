import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField, { TextInput } from "../components/FormField.jsx";
import { isValidUsername, isValidPassword, minLen } from "../utils/validators.js";

export default function RegisterVendor(){
  const nav = useNavigate();
  const [f, setF] = useState({ username:"", password:"", confirm:"", businessName:"", businessAddress:"" });
  const [errs, setErrs] = useState({});

  function validate(){
    const e = {};
    if(!isValidUsername(f.username)) e.username = "8–15 letters/numbers only.";
    if(!isValidPassword(f.password)) e.password = "8–20, include upper, lower, number.";
    if(f.password !== f.confirm) e.confirm = "Passwords do not match.";
    if(!minLen(f.businessName,5)) e.businessName = "≥ 5 chars.";
    if(!minLen(f.businessAddress,5)) e.businessAddress = "≥ 5 chars.";
    setErrs(e);
    return Object.keys(e).length === 0;
  }

  const onSubmit = (e)=>{ e.preventDefault(); if(!validate()) return; nav("/login",{replace:true}); };
  const update = (k)=>(e)=>setF(s=>({...s, [k]:e.target.value}));

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <form className="card" onSubmit={onSubmit} style={{maxWidth:520,margin:"0 auto"}}>
        <h2 style={{marginTop:0}}>Register — Vendor</h2>

        <FormField label="Username" error={errs.username}><TextInput value={f.username} onChange={update("username")} /></FormField>
        <FormField label="Password" error={errs.password}><TextInput type="password" value={f.password} onChange={update("password")} /></FormField>
        <FormField label="Confirm Password" error={errs.confirm}><TextInput type="password" value={f.confirm} onChange={update("confirm")} /></FormField>
        <FormField label="Business Name" error={errs.businessName}><TextInput value={f.businessName} onChange={update("businessName")} /></FormField>
        <FormField label="Business Address" error={errs.businessAddress}><TextInput value={f.businessAddress} onChange={update("businessAddress")} /></FormField>

        <button className="btn" type="submit">Create Vendor</button>
      </form>
    </div>
  );
}
