import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField, { TextInput } from "../components/FormField.jsx";
import { isValidUsername, isValidPassword, minLen } from "../utils/validators.js";

export default function RegisterCustomer(){
  const nav = useNavigate();
  const [f, setF] = useState({ username:"", password:"", confirm:"", name:"", address:"" });
  const [errs, setErrs] = useState({});

  function validate(){
    const e = {};
    if(!isValidUsername(f.username)) e.username = "8–15 letters/numbers only.";
    if(!isValidPassword(f.password)) e.password = "8–20, include upper, lower, and a number.";
    if(f.password !== f.confirm) e.confirm = "Passwords do not match.";
    if(!minLen(f.name,5)) e.name = "Name must be ≥ 5 chars.";
    if(!minLen(f.address,5)) e.address = "Address must be ≥ 5 chars.";
    setErrs(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(e){
    e.preventDefault();
    if(!validate()) return;
    // later: POST to /api/auth/register (role=customer)
    nav("/login", { replace:true });
  }

  const update = (k)=>(e)=>setF(s=>({...s, [k]:e.target.value}));

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <form className="card" onSubmit={onSubmit} style={{maxWidth:520,margin:"0 auto"}}>
        <h2 style={{marginTop:0}}>Register — Customer</h2>

        <FormField label="Username" error={errs.username}>
          <TextInput value={f.username} onChange={update("username")} placeholder="8–15 letters/numbers"/>
        </FormField>

        <FormField label="Password" error={errs.password}>
          <TextInput type="password" value={f.password} onChange={update("password")} placeholder="8–20 (Aa1…)" />
        </FormField>

        <FormField label="Confirm Password" error={errs.confirm}>
          <TextInput type="password" value={f.confirm} onChange={update("confirm")} />
        </FormField>

        <FormField label="Full Name" error={errs.name}>
          <TextInput value={f.name} onChange={update("name")} />
        </FormField>

        <FormField label="Address" error={errs.address}>
          <TextInput value={f.address} onChange={update("address")} />
        </FormField>

        <button className="btn" type="submit">Create Account</button>
      </form>
    </div>
  );
}
