import { Link } from "react-router-dom";
import "../style/style.css";


function Navbar({ cart }) {
  return (
    <nav className="navbar">
      <h1>Twirl & Relove</h1>

      <ul className="nav-links">
        <li><Link to="/Home">Home</Link></li>
        <li><Link to="/About">About</Link></li>
        <li><Link to="/Products">Products</Link></li>
        <li><Link to="/Blog">Blog</Link></li>
        <li><Link to="/Contact">Contact</Link></li>
      </ul>

      <Link to="/cart" className="cart-icon">
        <i className="fa-solid fa-cart-shopping"></i>
        <span>{cart.length}</span>
      </Link>
    </nav>
  );
}

export default Navbar;