import { Link } from "react-router-dom";
import "./Sidebar.css";

import {
  FaAddressBook,
  FaUserPlus,
  FaUsers,
  FaCog,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>Gestion Contact</h2>

      <Link to="/contacts" className="menu-item">
        <FaAddressBook />
        <span>Tous les contacts</span>
      </Link>

      <Link to="/add-contact" className="menu-item">
        <FaUserPlus />
        <span>Ajouter contact</span>
      </Link>

      <Link to="/groups" className="menu-item">
        <FaUsers />
        <span>Groupes</span>
      </Link>

      <Link to="/settings" className="menu-item">
        <FaCog />
        <span>Paramètres</span>
      </Link>

    </div>
  );
}

export default Sidebar;