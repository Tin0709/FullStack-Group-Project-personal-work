import { useAuth } from "../context/AuthContext.jsx";
export default function MyAccount(){
  const { user } = useAuth();
  return (
    <div className="container" style={{padding:"28px 0"}}>
      <div className="card">
        <h2 style={{marginTop:0}}>My Account</h2>
        <pre style={{background:"#0c0f14",padding:12,borderRadius:10,overflow:"auto"}}>
{JSON.stringify(user,null,2)}
        </pre>
      </div>
    </div>
  );
}
