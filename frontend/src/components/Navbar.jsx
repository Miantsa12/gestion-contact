import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  return (

    <nav className="navbar">

      <Link
        className="nav-link"
        to="/"
      >
        Ajouter Contact
      </Link>

      <Link
        className="nav-link"
        to="/contacts"
      >
        Liste Contacts
      </Link>

    </nav>

  );
}

export default Navbar;