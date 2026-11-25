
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

export default function DashboardChauffeur() {
    const [missions, setMissions] = useState<Mission[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updating, setUpdating] = useState<string | null>(null);

    useEffect(() => {
        async function MyMission() {
            try {
                const result = await gitMyMission();

                console.log("My Missions:", result);

                setMissions(result.data ?? result);
            } catch (err) {
                console.error(err);
                setError("Unable to load your missions");
            } finally {
                setLoading(false);
            }
        }

        MyMission();
    }, []);

    async function handleStatusChange(
        trajetId: string,
        statut: Trajet["statut"]
    ) {
        try {
            setUpdating(trajetId);

            await updateTrajetStatus(trajetId, statut);

            setMissions((prev) =>
                prev.map((mission) =>
                    mission.trajetId?._id === trajetId
                        ? {
                              ...mission,
                              trajetId: {
                                  ...mission.trajetId,
                                  statut,
                              },
                          }
                        : mission
                )
            );
        } catch (err) {
            console.error(err);
            alert("Failed to update trajet status");
        } finally {
            setUpdating(null);
        }
    }

    if (loading) return <p>Loading missions...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div className="chauffeur-dashboard">
            <h1>Hello Chauffeur 👋</h1>

            <h2>My Missions ({missions.length})</h2>

            {missions.length === 0 ? (
                <p>No missions assigned to you.</p>
            ) : (
                <div className="missions-list">
                    {missions.map((mission) => (
                        <div className="mission-card" key={mission._id}>
                            <h3>
                                {mission.trajetId?.depart} →{" "}
                                {mission.trajetId?.arrivee}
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
                                {mission.trajetId?.marchandise ?? "N/A"}
                            </p>

                            <p>
                                <strong>Departure:</strong>{" "}
                                {mission.trajetId?.dateDepartPrevue
                                    ? new Date(
                                          mission.trajetId.dateDepartPrevue
                                      ).toLocaleString()
                                    : "N/A"}
                            </p>

                            <div className="mission-status">
                                <label htmlFor={`status-${mission._id}`}>
                                    Mission Status
                                </label>

                                <select
                                    id={`status-${mission._id}`}
                                    value={
                                        mission.trajetId?.statut ?? "a_faire"
                                    }
                                    disabled={
                                        !mission.trajetId ||
                                        updating === mission.trajetId._id
                                    }
                                    onChange={(e) =>
                                        handleStatusChange(
                                            mission.trajetId!._id,
                                            e.target.value as Trajet["statut"]
                                        )
                                    }
                                >
                                    <option value="a_faire">À faire</option>
                                    <option value="en_cours">En cours</option>
                                    <option value="termine">Terminé</option>
                                </select>

                                {updating === mission.trajetId?._id && (
                                    <span>Updating...</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
