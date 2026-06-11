import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import "./layout.css";

function Layout() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="content">
        <Outlet />
      </div>

    </div>
  );
}

export default Layout;