import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUserMd,
  FaClipboardList,
  FaRobot
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
        <h2>AI CRM</h2>
        <p>Pharma Assistant</p>
      </div>

      <nav>

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/hcp"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <FaUserMd />
          <span>HCP</span>
        </NavLink>

        <NavLink
          to="/log-interaction"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <FaClipboardList />
          <span>Log Interaction</span>
        </NavLink>

        <NavLink
          to="/ai-insights"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <FaRobot />
          <span>AI Insights</span>
        </NavLink>

      </nav>

    </aside>
  );
}

export default Sidebar;