
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAllCamions } from "../../service/CamionService";
import type { Camion } from "../../types/Camion";

import CamionList from "../../components/dashboard/CamionList";
import "../../style/admin-pages.css";

export default function CamionsPage() {
  const [camions, setCamions] = useState<Camion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function fetchCamions() {
      try {
        const result = await getAllCamions();

        if (active) {
          setCamions(result.data);
        }
      } catch (err) {
        console.error(err);

        if (active) {
          setError("Unable to load camions.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchCamions();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <h1>Gestion des camions</h1>
          <p>Manage your transport fleet.</p>
        </div>

        <button
          className="admin-primary-btn"
          onClick={() => navigate("/dashboard/camion/create")}
        >
          + Create Camion
        </button>
      </div>

      {loading && <p>Loading camions...</p>}

      {!loading && error && (
        <p className="admin-error">{error}</p>
      )}

      {!loading && !error && (
        <CamionList camions={camions} />
      )}
    </div>
  );
}
