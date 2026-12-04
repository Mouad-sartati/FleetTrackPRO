
import { NavLink, Outlet } from "react-router-dom";
import { logout } from "../service/logout.service";
import "./layout.css";

export default function AdminLayout() {
  return (
    <div className="app-layout">
      <aside className="app-sidebar">

        <div className="sidebar-brand">
          <h2>FleetTrackPRO</h2>
          <p>Administration Panel</p>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/dashboard/admin" end>
            Dashboard
          </NavLink>

          <NavLink to="/dashboard/users">
            Utilisateurs
          </NavLink>

          <NavLink to="/dashboard/camions">
            Camions
          </NavLink>
          <NavLink to="/dashboard/remorques">
            Remorque
          </NavLink>
        </nav>

        <button
          type="button"
          className="sidebar-logout"
          onClick={logout}
        >
          Logout
        </button>

      </aside>

      <main className="app-main">
        <header className="app-header">
          <h3>Administration Panel</h3>
          <span>Administrator</span>
        </header>

        <div className="app-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
