import { Link } from "react-router-dom";
export default function Footer(){
  return (
    <footer className="footer">
      <div className="container row">
        <div>© {new Date().getFullYear()} E-Shop</div>
        <nav style={{display:"flex",gap:12}}>
          <Link to="/about">About</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/help">Help</Link>
        </nav>
      </div>
    </footer>
  );
}
