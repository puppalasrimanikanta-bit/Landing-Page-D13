import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo-black.png";


function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <img src={logo} alt="Smart Logix AI" className="logo" />
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/Academics">Academics</Link>
        </li>

        <li>
          <Link to="/Admissionspage">Admissions</Link>
        </li>

        <li>
          <Link to="/event">Event </Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;