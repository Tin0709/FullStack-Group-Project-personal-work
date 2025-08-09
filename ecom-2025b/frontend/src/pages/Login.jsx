import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useLocation, useNavigate, Link } from "react-router-dom";
import FormField, { TextInput, Select } from "../components/FormField.jsx";
import { isValidUsername } from "../utils/validators.js";
import { HUBS } from "../utils/hubs.js";

export default function Login(){
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("customer");
  const [hub, setHub]   = useState(HUBS[0]._id);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/account";

  function onSubmit(e){
    e.preventDefault();
    if(!isValidUsername(username)) {
      setError("Username must be 8–15 letters/numbers.");
      return;
    }
    setError("");

    const user = role === "shipper" ? { username, role, hub } : { username, role };
    login(user);

    // role-based landing
    if(role === "vendor") nav("/vendor/products", { replace:true });
    else if(role === "shipper") nav("/shipper/orders", { replace:true });
    else nav(from, { replace:true });
  }

  return (
    <div className="container" style={{padding:"28px 0"}}>
      <form className="card" onSubmit={onSubmit} style={{maxWidth:420,margin:"0 auto"}}>
        <h2 style={{marginTop:0}}>Login</h2>

        <FormField label="Username" error={error}>
          <TextInput value={username} onChange={e=>setUsername(e.target.value)} placeholder="e.g. TinNguyen1" />
        </FormField>

        <FormField label="Role">
          <Select value={role} onChange={e=>setRole(e.target.value)}>
            <option value="customer">Customer</option>
            <option value="vendor">Vendor</option>
            <option value="shipper">Shipper</option>
          </Select>
        </FormField>

        {role === "shipper" && (
          <FormField label="Distribution Hub">
            <Select value={hub} onChange={e=>setHub(e.target.value)}>
              {HUBS.map(h=> <option key={h._id} value={h._id}>{h.name}</option>)}
            </Select>
          </FormField>
        )}

        <button className="btn" type="submit">Login</button>
        <p style={{color:"var(--muted)",marginTop:14}}>
          No account? <Link to="/register/customer">Register</Link>
        </p>
      </form>
    </div>
  );
}
