
import { NavLink, Outlet } from "react-router-dom";
import { logout } from "../service/logout.service";
import "./layout.css";

export default function DriverLayout() {
  return (
    <div className="app-layout">

      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <h2>FleetTrackPRO</h2>
          <p>Driver Space</p>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/dashboard/chauffeur" end>
            Dashboard
          </NavLink>

          <NavLink to="/dashboard/chauffeur/trajets">
            Mes trajets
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
          <div>
            <h3>Driver Dashboard</h3>
            <p>Manage your assigned missions</p>
          </div>

          <span className="user-role">Chauffeur</span>
        </header>

        <div className="app-content">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
