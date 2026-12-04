
import { Link } from "react-router-dom";
import "../../style/ChauffeurHome.css";

export default function DashboardChauffeur() {
  return (
    <div className="chauffeur-home">

      <header className="chauffeur-welcome">
        <h1>Hello Chauffeur 👋</h1>
        <p>
          Welcome to your personal workspace.
          Manage and follow your assigned trips.
        </p>
      </header>

      <section className="chauffeur-sections">
        <Link
          to="/dashboard/chauffeur/trajets"
          className="chauffeur-card"
        >
          <div className="chauffeur-card-icon">
            🚛
          </div>

          <h2>Mes trajets</h2>

          <p>
            View your assigned missions,
            trip information and current status.
          </p>

          <span>View my trips →</span>
        </Link>
      </section>

    </div>
  );
}
