import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField, { TextInput, Select } from "../components/FormField.jsx";
import { isValidUsername, isValidPassword } from "../utils/validators.js";

const MOCK_HUBS = [
  { _id:"hcm", name:"Ho Chi Minh" },
  { _id:"dn", name:"Da Nang" },
  { _id:"hn", name:"Hanoi" },
];

export default function RegisterShipper(){
  const nav = useNavigate();
  const [hubs, setHubs] = useState([]);
  const [f, setF] = useState({ username:"", password:"", confirm:"", hubId:"" });
  const [errs, setErrs] = useState({});

  useEffect(()=>{ setHubs(MOCK_HUBS); setF(s=>({...s, hubId: MOCK_HUBS[0]._id})); }, []);

  function validate(){
    const e = {};
    if(!isValidUsername(f.username)) e.username = "8–15 letters/numbers only.";
    if(!isValidPassword(f.password)) e.password = "8–20, include upper, lower, number.";
    if(f.password !== f.confirm) e.confirm = "Passwords do not match.";
    if(!f.hubId) e.hubId = "Select a hub.";
    setErrs(e);
    return Object.keys(e).length === 0;
  }

  const onSubmit = (e)=>{ e.preventDefault(); if(!validate()) return; nav("/login", { replace:true }); };
  const update = (k)=>(e)=>setF(s=>({...s, [k]:e.target.value}));

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <form className="card" onSubmit={onSubmit} style={{maxWidth:520,margin:"0 auto"}}>
        <h2 style={{marginTop:0}}>Register — Shipper</h2>

        <FormField label="Username" error={errs.username}><TextInput value={f.username} onChange={update("username")} /></FormField>
        <FormField label="Password" error={errs.password}><TextInput type="password" value={f.password} onChange={update("password")} /></FormField>
        <FormField label="Confirm Password" error={errs.confirm}><TextInput type="password" value={f.confirm} onChange={update("confirm")} /></FormField>
        <FormField label="Distribution Hub" error={errs.hubId}>
          <Select value={f.hubId} onChange={update("hubId")}>
            {hubs.map(h=> <option key={h._id} value={h._id}>{h.name}</option>)}
          </Select>
        </FormField>

        <button className="btn" type="submit">Create Shipper</button>
      </form>
    </div>
  );
}
