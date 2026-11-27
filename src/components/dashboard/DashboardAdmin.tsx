
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import CamionList from "./CamionList";

import { getAllCamions } from "../../service/CamionService";
import type { camions } from "../../types/Camion";

import "../../style/dashboard.css";

export function DashboardAdmin() {
  const [camions, setCamions] = useState<camions[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function fetchCamions() {
      try {
        const data = await getAllCamions();

        if (active) {
          setCamions(data.data);
        }
      } catch (error) {
        console.error("Failed to load camions:", error);
      }
    }

    fetchCamions();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>
      </header>

      <CamionList camions={camions} />

      <button
        onClick={() => navigate("/dashboard/camion/create")}
      >
        + Create Camion
      </button>
    </div>
  );
}
