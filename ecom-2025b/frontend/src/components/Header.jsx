import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header(){
  const { isAuthenticated, user, logout } = useAuth();
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="brand">E-Shop</Link>
          <NavLink to="/products" className={({isActive})=>`link ${isActive?'active':''}`}>Products</NavLink>
          <NavLink to="/help" className={({isActive})=>`link ${isActive?'active':''}`}>Help</NavLink>
          <div className="spacer" />
          {isAuthenticated ? (
            <>
              <NavLink to="/account" className={({isActive})=>`link ${isActive?'active':''}`}>My Account</NavLink>
              <button className="btn ghost" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({isActive})=>`link ${isActive?'active':''}`}>Login</NavLink>
              <NavLink to="/register/customer" className="btn">Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
