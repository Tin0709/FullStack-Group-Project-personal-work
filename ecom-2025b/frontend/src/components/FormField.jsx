export default function FormField({ label, error, children }){
  return (
    <label style={{display:"block", marginBottom:12}}>
      <div style={{marginBottom:6, fontWeight:600}}>{label}</div>
      {children}
      {error && <div style={{color:"var(--bad)", fontSize:13, marginTop:6}}>{error}</div>}
    </label>
  );
}

export function TextInput(props){
  return (
    <input
      {...props}
      style={{
        width:"100%", padding:10, borderRadius:10,
        border:"1px solid #2a3140", background:"#0c0f14", color:"white"
      }}
    />
  );
}

export function Select(props){
  return (
    <select
      {...props}
      style={{
        width:"100%", padding:10, borderRadius:10,
        border:"1px solid #2a3140", background:"#0c0f14", color:"white"
      }}
    />
  );
}
