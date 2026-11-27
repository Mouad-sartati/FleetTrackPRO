
import { useEffect, useState } from "react";

import { gitMyMission } from "../../service/mission.service";
import { updateTrajetStatus } from "../../service/trajet.service";

import "../../style/DashboardChauffeur.css";

interface Trajet {
  _id: string;
  depart: string;
  arrivee: string;
  dateDepartPrevue: string;
  marchandise: string;
  statut: "a_faire" | "en_cours" | "termine";
}

interface Mission {
  _id: string;
  trajetId?: Trajet;
  camionId?: {
    matricule: number;
    modele: string;
  };
  remorqueId?: {
    matricule: number;
    type: string;
  };
  dateAssignation: string;
}

export default function MyTripsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchMissions() {
      try {
        const result = await gitMyMission();
        const data = result.data ?? result;

        if (active) {
          setMissions(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error(err);

        if (active) {
          setError("Unable to load your missions");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchMissions();

    return () => {
      active = false;
    };
  }, []);

  async function handleStatusChange(
    trajetId: string,
    statut: Trajet["statut"],
  ) {
    try {
      setUpdating(trajetId);

      await updateTrajetStatus(trajetId, statut);

      setMissions((prev) =>
        prev.map((mission) => {
          if (mission.trajetId?._id !== trajetId) {
            return mission;
          }

          return {
            ...mission,
            trajetId: {
              ...mission.trajetId!,
              statut,
            },
          };
        }),
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update trajet status");
    } finally {
      setUpdating(null);
    }
  }

  if (loading) {
    return <p>Loading missions...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="chauffeur-dashboard">

      <header className="trips-header">
        <div>
          <h1>Mes trajets</h1>
          <p>Follow your assigned missions.</p>
        </div>

        <span className="trips-count">
          {missions.length} Missions
        </span>
      </header>

      {missions.length === 0 ? (
        <div className="empty-missions">
          <h3>No missions assigned</h3>
          <p>You currently have no assigned trips.</p>
        </div>
      ) : (
        <div className="missions-list">
          {missions.map((mission) => {
            const trajet = mission.trajetId;
            const status = trajet?.statut ?? "a_faire";

            return (
              <div className="mission-card" key={mission._id}>

                <h3>
                  {trajet?.depart ?? "N/A"}
                  {" → "}
                  {trajet?.arrivee ?? "N/A"}
                </h3>

                <p>
                  <strong>Truck:</strong>{" "}
                  {mission.camionId?.matricule ?? "Not assigned"}
                </p>

                <p>
                  <strong>Trailer:</strong>{" "}
                  {mission.remorqueId?.matricule ?? "Not assigned"}
                </p>

                <p>
                  <strong>Cargo:</strong>{" "}
                  {trajet?.marchandise ?? "N/A"}
                </p>

                <p>
                  <strong>Departure:</strong>{" "}
                  {trajet?.dateDepartPrevue
                    ? new Date(
                        trajet.dateDepartPrevue,
                      ).toLocaleString()
                    : "N/A"}
                </p>

                <div className="mission-status">
                  <label htmlFor={`status-${mission._id}`}>
                    Mission Status
                  </label>

                  {!trajet ? (
                    <span>Trajet unavailable</span>
                  ) : status === "termine" ? (
                    <span>Terminé</span>
                  ) : (
                    <select
                      id={`status-${mission._id}`}
                      value={status}
                      disabled={updating === trajet._id}
                      onChange={(e) =>
                        handleStatusChange(
                          trajet._id,
                          e.target.value as Trajet["statut"],
                        )
                      }
                    >
                      <option value="a_faire">À faire</option>

                      {status === "a_faire" && (
                        <option value="en_cours">En cours</option>
                      )}

                      {status === "en_cours" && (
                        <option value="termine">Terminé</option>
                      )}
                    </select>
                  )}

                  {updating === trajet?._id && (
                    <span>Updating...</span>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
