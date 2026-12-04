
import { Link } from "react-router-dom";
import "../../style/admin-pages.css";

export default function DashboardAdmin() {
  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <h1>Dashboard mouad</h1>
          <p>Welcome to FleetTrackPRO administration</p>
        </div>
      </div>

      <div className="admin-sections-grid">
        <Link to="/dashboard/users" className="admin-section-card">
          <div className="section-icon">👥</div>
          <h2>Utilisateurs</h2>
          <p>Manage system users and their accounts.</p>
          <span>Manage users →</span>
        </Link>

        <Link to="/dashboard/camions" className="admin-section-card">
          <div className="section-icon">🚛</div>
          <h2>Camions</h2>
          <p>View and manage your fleet of trucks.</p>
          <span>Manage trucks →</span>
        </Link>
      </div>
    </div>
  );
}
